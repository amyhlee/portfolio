"use client";

import { type FormEvent, type KeyboardEvent, useState } from "react";
import { Button } from "@/components/ui/button";

interface ChatInputProps {
  onSubmit: (message: string) => void | Promise<void>;
  isLoading?: boolean;
  placeholder?: string;
}

const MAX_MESSAGE_LENGTH = 500;

export function ChatInput({
  onSubmit,
  isLoading = false,
  placeholder = "Ask a question...",
}: ChatInputProps) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Validate message
    const trimmedMessage = message.trim();

    if (!trimmedMessage) {
      setError("Please enter a message");
      return;
    }

    if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
      setError(`Message must be ${MAX_MESSAGE_LENGTH} characters or less`);
      return;
    }

    // Clear error and input
    setError(null);
    const messageToSend = trimmedMessage;
    setMessage("");

    // Call onSubmit
    try {
      await onSubmit(messageToSend);
    } catch {
      setError("Failed to send message");
      // Restore message on error
      setMessage(messageToSend);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    // Submit on Enter (without Shift)
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as unknown as FormEvent);
    }
  };

  const characterCount = message.length;
  const isNearLimit = characterCount > MAX_MESSAGE_LENGTH * 0.8;
  const isOverLimit = characterCount > MAX_MESSAGE_LENGTH;

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <div className="relative">
        <textarea
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            setError(null);
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={isLoading}
          rows={4}
          className={`w-full px-4 py-3 text-lg border rounded-lg resize-none bg-transparent text-foreground placeholder:text-muted-foreground dark:placeholder:text-white/50 focus:outline-none focus:ring-2 transition-colors ${
            isOverLimit
              ? "border-destructive focus:ring-destructive"
              : "border-input dark:border-white/25 focus:ring-ring dark:focus:ring-white/60"
          } ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
          aria-label="Chat message input"
          aria-invalid={!!error || isOverLimit}
          aria-describedby={
            error ? "input-error" : isNearLimit ? "char-count" : undefined
          }
        />

        {/* Character counter */}
        {isNearLimit && (
          <div
            id="char-count"
            className={`absolute bottom-2 right-2 text-base ${
              isOverLimit
                ? "text-destructive font-semibold"
                : "text-muted-foreground"
            }`}
            aria-live="polite"
          >
            {characterCount}/{MAX_MESSAGE_LENGTH}
          </div>
        )}
      </div>

      {/* Error message */}
      {error && (
        <div
          id="input-error"
          className="text-lg text-destructive"
          role="alert"
          aria-live="assertive"
        >
          {error}
        </div>
      )}

      {/* Submit button and hint */}
      <div className="flex items-center justify-end sm:justify-between">
        <p className="hidden text-sm text-foreground sm:block">
          Press{" "}
          <kbd className="px-1.5 py-0.5 bg-muted border border-border dark:border-white/25 rounded text-sm">
            Enter
          </kbd>{" "}
          to send,{" "}
          <kbd className="px-1.5 py-0.5 bg-muted border border-border dark:border-white/25 rounded text-sm">
            Shift+Enter
          </kbd>{" "}
          for new line
        </p>

        <Button
          type="submit"
          size="lg"
          className="h-12 bg-mint px-6 text-lg text-ink hover:bg-mint/90"
          disabled={isLoading || !message.trim() || isOverLimit}
          aria-label={isLoading ? "Sending message..." : "Send message"}
        >
          {isLoading ? "Sending..." : "Send"}
        </Button>
      </div>
    </form>
  );
}
