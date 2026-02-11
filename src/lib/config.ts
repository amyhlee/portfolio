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

export const config: Config = {
  anthropicApiKey: getRequiredEnv("ANTHROPIC_API_KEY"),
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
  if (!config.anthropicApiKey.startsWith("sk-ant-")) {
    throw new Error("Invalid ANTHROPIC_API_KEY format");
  }

  if (config.rateLimit.requestsPerMinute < 1) {
    throw new Error("RATE_LIMIT_REQUESTS_PER_MINUTE must be at least 1");
  }

  if (config.rateLimit.windowMs < 1000) {
    throw new Error("RATE_LIMIT_WINDOW_MS must be at least 1000ms");
  }
}
