"use client";

import { Card } from "@/components/ui/card";
import type { Message } from "@/types/chat";
import { useEffect, useRef } from "react";

interface MessageListProps {
  messages: Message[];
  isLoading?: boolean;
}

export function MessageList({ messages, isLoading = false }: MessageListProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className="min-h-[300px] max-h-[500px] flex items-center justify-center border rounded-lg p-4 bg-gray-50">
        <p className="text-gray-500 text-center">
          Ask me anything about Amy's experience, skills, or projects!
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-[300px] max-h-[500px] overflow-y-auto border rounded-lg p-4 bg-gray-50 space-y-4">
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}

      {isLoading && (
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-lavender flex items-center justify-center text-white text-sm font-medium">
            AI
          </div>
          <Card className="flex-1 p-3 bg-white">
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
              </div>
              <span className="text-sm text-gray-500">Thinking...</span>
            </div>
          </Card>
        </div>
      )}

      <div ref={messagesEndRef} />
    </div>
  );
}

interface MessageBubbleProps {
  message: Message;
}

function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex items-start gap-3 ${isUser ? "flex-row-reverse" : ""}`}
      role="article"
      aria-label={`${message.role} message`}
    >
      {/* Avatar */}
      <div
        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-medium ${
          isUser ? "bg-sage-green" : "bg-lavender"
        }`}
        aria-hidden="true"
      >
        {isUser ? "You" : "AI"}
      </div>

      {/* Message Content */}
      <Card
        className={`flex-1 p-3 ${
          isUser ? "bg-sage-green/10" : "bg-white"
        }`}
        data-slot="message"
      >
        <p className="text-sm whitespace-pre-wrap">{message.content}</p>

        {/* Timestamp */}
        <time
          className="text-xs text-gray-500 mt-2 block"
          dateTime={message.timestamp.toISOString()}
        >
          {message.timestamp.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </time>

        {/* Streaming indicator */}
        {message.isStreaming && (
          <div className="flex items-center gap-1 mt-2">
            <div className="w-1 h-1 bg-lavender rounded-full animate-pulse" />
            <span className="text-xs text-lavender">Receiving...</span>
          </div>
        )}
      </Card>
    </div>
  );
}
