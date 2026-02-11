/**
 * TypeScript types for the AI chatbot interface
 */

export type MessageRole = "user" | "assistant" | "system";

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
}

export interface ChatRequest {
  message: string;
  conversationHistory?: Message[];
  context?: Record<string, unknown>;
}

export interface ChatResponse {
  message: string;
  isComplete: boolean;
  error?: {
    code: string;
    message: string;
  };
}

export interface StreamChunk {
  type: "content" | "done" | "error";
  content?: string;
  error?: {
    code: string;
    message: string;
  };
}

export interface SuggestedQuestion {
  id: string;
  text: string;
  category: "experience" | "skills" | "projects" | "general";
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
  suggestedQuestions: SuggestedQuestion[];
}

export interface GuardrailResult {
  allowed: boolean;
  reason?: string;
  category?: "out-of-scope" | "inappropriate" | "personal";
  suggestedAlternative?: string;
}

export interface RateLimitInfo {
  remaining: number;
  resetAt: Date;
  limit: number;
}
