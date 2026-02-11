"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MessageList } from "@/components/MessageList";
import { ChatInput } from "@/components/ChatInput";
import { getRandomSuggestedQuestions } from "@/lib/suggested-questions";
import type { Message, ChatState, ChatResponse } from "@/types/chat";

interface ChatBotProps {
  /**
   * Compact mode removes the Card wrapper for use in modals/overlays
   */
  compact?: boolean;
}

/**
 * AI Chatbot component for answering questions about Amy's professional background
 *
 * This component provides an interactive Q&A interface powered by AI, with strict
 * guardrails to only answer questions based on Amy's documented experience.
 */
export function ChatBot({ compact = false }: ChatBotProps) {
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
        error: error instanceof Error ? error.message : "Failed to send message",
      }));
    }
  };

  const content = (
    <div className="space-y-4 h-full flex flex-col">
        {/* Message List */}
        <MessageList messages={state.messages} isLoading={state.isLoading} />

        {/* Chat Input */}
        <ChatInput
          onSubmit={handleSendMessage}
          isLoading={state.isLoading}
          placeholder="Ask about Amy's experience, skills, or projects..."
        />

        {/* Error Display */}
        {state.error && (
          <div
            className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm"
            role="alert"
            aria-live="assertive"
          >
            {state.error}
          </div>
        )}

        {/* Suggested Questions */}
        {state.suggestedQuestions.length > 0 && state.messages.length === 0 && (
          <div className="space-y-3 p-3 bg-gradient-to-br from-lavender/5 to-light-lavender/5 rounded-lg border border-lavender/20 max-h-[180px] overflow-y-auto">
            <div className="flex items-center gap-2 sticky top-0 bg-gradient-to-br from-lavender/5 to-light-lavender/5 pb-2">
              <span className="text-lg">💡</span>
              <p className="text-sm font-semibold text-gray-800">Try asking:</p>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {state.suggestedQuestions.map((question) => (
                <button
                  type="button"
                  key={question.id}
                  onClick={() => handleSendMessage(question.text)}
                  className="group flex items-start gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg hover:border-lavender hover:shadow-sm hover:scale-[1.01] transition-all text-left"
                >
                  <Badge
                    variant="outline"
                    className="text-xs capitalize shrink-0 mt-0.5 bg-lavender/10 border-lavender/30 text-lavender"
                  >
                    {question.category}
                  </Badge>
                  <span className="text-sm text-gray-700 group-hover:text-lavender transition-colors">
                    {question.text}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
    </div>
  );

  // Compact mode: no Card wrapper
  if (compact) {
    return <div className="p-4 h-full">{content}</div>;
  }

  // Full mode: with Card wrapper
  return (
    <Card className="w-full max-w-2xl mx-auto" data-slot="chatbot">
      <CardHeader>
        <CardTitle>Ask About My Experience</CardTitle>
        <p className="text-sm text-gray-600">
          I'm an AI assistant that can answer questions about Amy's professional background,
          skills, and experience.
        </p>
      </CardHeader>
      <CardContent>{content}</CardContent>
    </Card>
  );
}
