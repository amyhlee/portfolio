/**
 * Chat API endpoint for AI-powered Q&A about Amy's professional background
 *
 * POST /api/chat
 * - Accepts user questions
 * - Returns AI-generated responses based on resume knowledge
 * - Enforces guardrails and rate limiting
 */

import Anthropic, { type ClientOptions } from "@anthropic-ai/sdk";
import { type NextRequest, NextResponse } from "next/server";
import { config, isUsingOpenRouter } from "@/lib/config";
import {
  findPresetAnswer,
  getRefusalMessage,
  logOutOfScopeQuestion,
  postFilterResponse,
  preFilterQuestion,
} from "@/lib/guardrails";
import { generateSystemPrompt } from "@/lib/prompts";
import { checkRateLimit, getClientIdentifier } from "@/lib/rate-limiter";
import type { ChatRequest } from "@/types/chat";

// Initialize Anthropic client
let anthropic: Anthropic;

function getAnthropicClient(): Anthropic {
  if (!anthropic) {
    const clientConfig: ClientOptions = {
      apiKey: config.anthropicApiKey,
    };

    // Configure for OpenRouter if using OpenRouter API key
    if (isUsingOpenRouter()) {
      clientConfig.baseURL = "https://openrouter.ai/api/v1";
      clientConfig.defaultHeaders = {
        "HTTP-Referer": "https://amyhlee.com", // Your site URL
        "X-Title": "Amy Lee Portfolio Chatbot",
      };
    }

    anthropic = new Anthropic(clientConfig);
  }
  return anthropic;
}

export async function POST(request: NextRequest): Promise<Response> {
  try {
    // Check if API key is configured
    if (!config.anthropicApiKey) {
      return NextResponse.json(
        {
          message: "",
          isComplete: false,
          error: {
            code: "API_KEY_NOT_CONFIGURED",
            message:
              "The chat is temporarily unavailable. Please reach out by email instead.",
          },
        },
        { status: 500 },
      );
    }

    // Check rate limit
    const clientId = getClientIdentifier(request);
    const rateLimit = checkRateLimit(clientId);

    if (!rateLimit.allowed) {
      const retryAfter = Math.ceil(
        (rateLimit.info.resetAt.getTime() - Date.now()) / 1000,
      );

      return NextResponse.json(
        {
          message: "",
          isComplete: false,
          error: {
            code: "RATE_LIMIT_EXCEEDED",
            message: `Too many requests. Please try again in ${retryAfter} seconds.`,
          },
        },
        {
          status: 429,
          headers: {
            "Retry-After": retryAfter.toString(),
            "X-RateLimit-Limit": rateLimit.info.limit.toString(),
            "X-RateLimit-Remaining": "0",
            "X-RateLimit-Reset": rateLimit.info.resetAt.toISOString(),
          },
        },
      );
    }

    // Parse request body
    const body = (await request.json()) as ChatRequest;
    const { message, conversationHistory = [] } = body;

    // Validate input
    if (!message || typeof message !== "string") {
      return NextResponse.json(
        {
          message: "",
          isComplete: false,
          error: {
            code: "INVALID_INPUT",
            message: "Message is required and must be a string",
          },
        },
        { status: 400 },
      );
    }

    if (message.trim().length === 0) {
      return NextResponse.json(
        {
          message: "",
          isComplete: false,
          error: {
            code: "EMPTY_MESSAGE",
            message: "Message cannot be empty",
          },
        },
        { status: 400 },
      );
    }

    if (message.length > 500) {
      return NextResponse.json(
        {
          message: "",
          isComplete: false,
          error: {
            code: "MESSAGE_TOO_LONG",
            message: "Message must be 500 characters or less",
          },
        },
        { status: 400 },
      );
    }

    const presetAnswer = findPresetAnswer(message);
    if (presetAnswer) {
      return NextResponse.json({ message: presetAnswer, isComplete: true });
    }

    // Apply guardrails - pre-filter question
    const guardrailCheck = preFilterQuestion(message);
    if (!guardrailCheck.allowed) {
      logOutOfScopeQuestion(message, guardrailCheck.category || "unknown");

      const refusalMessage =
        guardrailCheck.suggestedAlternative ||
        getRefusalMessage(guardrailCheck.category);

      return NextResponse.json({
        message: refusalMessage,
        isComplete: true,
      });
    }

    // Generate system prompt with resume context
    const systemPrompt = generateSystemPrompt();

    // Build messages array for Anthropic
    const messages: Anthropic.MessageParam[] = [
      ...conversationHistory.slice(-5).map(
        (msg) =>
          ({
            role: msg.role === "user" ? "user" : "assistant",
            content: msg.content,
          }) as Anthropic.MessageParam,
      ),
      {
        role: "user",
        content: message.trim(),
      },
    ];

    // Check if using OpenRouter (needs different API format)
    if (isUsingOpenRouter()) {
      // OpenRouter uses OpenAI-compatible format
      const openRouterMessages = [
        {
          role: "system",
          content: systemPrompt,
        },
        ...messages.map((msg) => ({
          role: msg.role,
          content: msg.content,
        })),
      ];

      const openRouterResponse = await fetch(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${config.anthropicApiKey}`,
            "Content-Type": "application/json",
            "HTTP-Referer": "https://amyhlee.com",
            "X-Title": "Amy Lee Portfolio Chatbot",
          },
          body: JSON.stringify({
            model: "anthropic/claude-sonnet-4.5:beta",
            messages: openRouterMessages,
            max_tokens: 1024,
          }),
        },
      );

      if (!openRouterResponse.ok) {
        const errorText = await openRouterResponse.text();
        console.error("OpenRouter API error:", errorText);
        throw new Error(`OpenRouter API error: ${openRouterResponse.status}`);
      }

      const data = await openRouterResponse.json();
      const responseText = data.choices?.[0]?.message?.content || "";

      // Apply post-filter validation
      const postCheck = postFilterResponse(responseText);
      if (!postCheck.allowed) {
        console.warn("Response failed post-filter check");
      }

      return NextResponse.json({
        message: responseText,
        isComplete: true,
      });
    }

    // Direct Anthropic API (non-OpenRouter)
    const client = getAnthropicClient();
    const response = await client.messages.create({
      model: "claude-sonnet-4-5-20250929",
      max_tokens: 1024,
      system: systemPrompt,
      messages: messages,
    });

    // Extract response text
    const responseText = response.content
      .filter((block) => block.type === "text")
      .map((block) => (block.type === "text" ? block.text : ""))
      .join("");

    // Apply post-filter validation
    const postCheck = postFilterResponse(responseText);
    if (!postCheck.allowed) {
      console.warn("Response failed post-filter check");
    }

    return NextResponse.json({
      message: responseText,
      isComplete: true,
    });
  } catch (error) {
    console.error("Chat API error:", error);

    // Handle Anthropic API errors
    if (error instanceof Anthropic.APIError) {
      console.error("Anthropic API Error Details:", {
        status: error.status,
        message: error.message,
      });
      return NextResponse.json(
        {
          message: "",
          isComplete: false,
          error: {
            code: "API_ERROR",
            message: `API Error: ${error.message}`,
          },
        },
        { status: 500 },
      );
    }

    // Handle other errors
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error";
    console.error("Internal error details:", errorMessage);

    return NextResponse.json(
      {
        message: "",
        isComplete: false,
        error: {
          code: "INTERNAL_ERROR",
          message: `Error: ${errorMessage}`,
        },
      },
      { status: 500 },
    );
  }
}

// Optional: Add OPTIONS handler for CORS if needed
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
