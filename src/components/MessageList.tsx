"use client";

import { useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import type { Message } from "@/types/chat";

interface MessageListProps {
  messages: Message[];
  isLoading?: boolean;
}

export function MessageList({ messages, isLoading = false }: MessageListProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    if (!messages.length) return;
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (messages.length === 0) return null;

  return (
    <div className="h-[440px] overflow-y-auto rounded-lg border border-border dark:border-white/25 bg-muted/40 p-4 space-y-4">
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}

      {isLoading && (
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-12 h-12 rounded-full bg-foreground flex items-center justify-center text-background text-lg font-medium">
            AI
          </div>
          <Card className="flex-1 p-3 bg-card">
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.3s]" />
                <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
              </div>
              <span className="text-lg text-foreground">Thinking...</span>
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
    <article
      className={`flex items-start gap-3 ${isUser ? "flex-row-reverse" : ""}`}
      aria-label={`${message.role} message`}
    >
      {/* Avatar */}
      <div
        className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-lg font-medium ${
          isUser ? "bg-muted text-foreground" : "bg-foreground text-background"
        }`}
        aria-hidden="true"
      >
        {isUser ? "You" : "AI"}
      </div>

      {/* Message Content */}
      <Card
        className={`flex-1 p-3 ${isUser ? "bg-muted" : "bg-card"}`}
        data-slot="message"
      >
        <p className="text-lg whitespace-pre-wrap">{message.content}</p>

        {/* Timestamp */}
        <time
          className="text-base text-foreground/70 mt-2 block"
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
            <div className="w-1 h-1 bg-foreground rounded-full animate-pulse" />
            <span className="text-base text-foreground">Receiving...</span>
          </div>
        )}
      </Card>
    </article>
  );
}
