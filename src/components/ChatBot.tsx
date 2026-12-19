"use client";

import { Download, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import { ChatInput } from "@/components/ChatInput";
import { MessageList } from "@/components/MessageList";
import { Button } from "@/components/ui/button";
import { getRandomSuggestedQuestions } from "@/lib/suggested-questions";
import { cn } from "@/lib/utils";
import type { ChatResponse, ChatState, Message } from "@/types/chat";

interface ChatBotProps {
  className?: string;
}

/**
 * AI Chatbot component for answering questions about Amy's professional background
 *
 * This component provides an interactive Q&A interface powered by AI, with strict
 * guardrails to only answer questions based on Amy's documented experience.
 */
export function ChatBot({ className }: ChatBotProps) {
  const [state, setState] = useState<ChatState>({
    messages: [],
    isLoading: false,
    error: null,
    suggestedQuestions: [],
  });

  // Load suggested questions on mount
  useEffect(() => {
    setState((prev) => ({
      ...prev,
      suggestedQuestions: getRandomSuggestedQuestions(4),
    }));
  }, []);

  const handleSendMessage = async (message: string) => {
    // Add user message to chat
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: message,
      timestamp: new Date(),
    };

    setState((prev) => ({
      ...prev,
      messages: [...prev.messages, userMessage],
      isLoading: true,
      error: null,
    }));

    try {
      // Call chat API
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
          conversationHistory: state.messages,
        }),
      });

      const data: ChatResponse = await response.json();

      if (!response.ok || data.error) {
        throw new Error(data.error?.message || "Failed to get response");
      }

      // Add assistant message to chat
      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.message,
        timestamp: new Date(),
      };

      setState((prev) => ({
        ...prev,
        messages: [...prev.messages, assistantMessage],
        isLoading: false,
      }));
    } catch (error) {
      console.error("Chat error:", error);
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error:
          error instanceof Error ? error.message : "Failed to send message",
      }));
    }
  };

  const handleExportTranscript = () => {
    if (state.messages.length === 0) return;

    // Format conversation as text
    const transcript = state.messages
      .map((msg) => {
        const time = msg.timestamp.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });
        const role = msg.role === "user" ? "You" : "Amy's AI Assistant";
        return `[${time}] ${role}:\n${msg.content}\n`;
      })
      .join("\n");

    const fullTranscript = `Conversation with Amy Lee's AI Assistant\n${"=".repeat(50)}\n\n${transcript}\n\nExported on: ${new Date().toLocaleString()}`;

    // Create and download file
    const blob = new Blob([fullTranscript], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `amy-lee-chat-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleEmailTranscript = async () => {
    if (state.messages.length === 0) return;

    const email = prompt(
      "Enter your email address to receive the conversation summary:",
    );
    if (!email) return;

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address");
      return;
    }

    try {
      setState((prev) => ({ ...prev, isLoading: true }));

      const response = await fetch("/api/email-transcript", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          messages: state.messages,
        }),
      });

      const data = await response.json();

      setState((prev) => ({ ...prev, isLoading: false }));

      if (!response.ok) {
        throw new Error(data.error || "Failed to send email");
      }

      alert(
        `✅ Email sent successfully to ${email}!\n\nCheck your inbox for the conversation summary.`,
      );
    } catch (error) {
      setState((prev) => ({ ...prev, isLoading: false }));
      console.error("Email error:", error);
      alert(
        `❌ Failed to send email.\n\nError: ${error instanceof Error ? error.message : "Unknown error"}\n\nPlease try the Export button instead.`,
      );
    }
  };

  return (
    <div className={cn("flex flex-col gap-4 text-foreground", className)}>
      {/* Message List */}
      <MessageList messages={state.messages} isLoading={state.isLoading} />

      {/* Chat Input */}
      <ChatInput
        onSubmit={handleSendMessage}
        isLoading={state.isLoading}
        placeholder="Ask about Amy's experience, skills, or projects..."
      />

      {/* Export & Email Buttons */}
      {state.messages.length > 0 && (
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportTranscript}
            className="text-xs gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            Export
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleEmailTranscript}
            className="text-xs gap-1.5"
          >
            <Mail className="w-3.5 h-3.5" />
            Email
          </Button>
        </div>
      )}

      {/* Error Display */}
      {state.error && (
        <div
          className="p-3 bg-destructive/10 border border-destructive/40 rounded-lg text-destructive text-sm"
          role="alert"
          aria-live="assertive"
        >
          {state.error}
        </div>
      )}

      {/* Suggested Questions */}
      {state.suggestedQuestions.length > 0 && state.messages.length === 0 && (
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">Try asking</p>
          <div className="flex flex-wrap gap-2">
            {state.suggestedQuestions.map((question) => (
              <button
                type="button"
                key={question.id}
                onClick={() => handleSendMessage(question.text)}
                className="rounded-full border border-border dark:border-white/25 px-3 py-1.5 text-left text-sm text-foreground/90 transition-colors hover:border-lavender hover:bg-lavender/10"
              >
                {question.text}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
