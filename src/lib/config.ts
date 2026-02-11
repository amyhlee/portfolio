/**
 * Environment configuration with type-safe access to environment variables
 */

interface Config {
  anthropicApiKey: string;
  rateLimit: {
    requestsPerMinute: number;
    windowMs: number;
  };
  nodeEnv: string;
}

function getRequiredEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

function getOptionalEnv(key: string, defaultValue: string): string {
  return process.env[key] || defaultValue;
}

// Helper to safely get API key with better error message
function getApiKey(): string {
  // Try OPENROUTER_API_KEY first (preferred), then fall back to ANTHROPIC_API_KEY
  const apiKey = process.env.OPENROUTER_API_KEY || process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    console.error(
      "⚠️  OPENROUTER_API_KEY is not set. Please add it to your .env.local file."
    );
    return ""; // Return empty string instead of throwing
  }
  return apiKey;
}

export const config: Config = {
  anthropicApiKey: getApiKey(), // Keep property name for backward compatibility
  rateLimit: {
    requestsPerMinute: Number.parseInt(
      getOptionalEnv("RATE_LIMIT_REQUESTS_PER_MINUTE", "10"),
      10
    ),
    windowMs: Number.parseInt(
      getOptionalEnv("RATE_LIMIT_WINDOW_MS", "60000"),
      10
    )
  },
  nodeEnv: getOptionalEnv("NODE_ENV", "development")
};

/**
 * Validate configuration on startup
 */
export function validateConfig(): void {
  // Accept both Anthropic (sk-ant-) and OpenRouter (sk-or-) API keys
  if (
    config.anthropicApiKey &&
    !config.anthropicApiKey.startsWith("sk-ant-") &&
    !config.anthropicApiKey.startsWith("sk-or-")
  ) {
    console.warn("API key format not recognized. Expected sk-ant-* or sk-or-*");
  }

  if (config.rateLimit.requestsPerMinute < 1) {
    throw new Error("RATE_LIMIT_REQUESTS_PER_MINUTE must be at least 1");
  }

  if (config.rateLimit.windowMs < 1000) {
    throw new Error("RATE_LIMIT_WINDOW_MS must be at least 1000ms");
  }
}

/**
 * Check if using OpenRouter
 */
export function isUsingOpenRouter(): boolean {
  return config.anthropicApiKey.startsWith("sk-or-");
}
