/**
 * Rate limiting implementation using in-memory storage
 *
 * Tracks requests per IP address to prevent abuse
 */

import type { RateLimitInfo } from "@/types/chat";
import { config } from "./config";

interface RateLimitEntry {
  count: number;
  resetAt: number; // timestamp in ms
}

// In-memory store for rate limit tracking
// In production, use Redis or similar distributed cache
const rateLimitStore = new Map<string, RateLimitEntry>();

/**
 * Clean up expired entries periodically
 */
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of rateLimitStore.entries()) {
    if (entry.resetAt < now) {
      rateLimitStore.delete(key);
    }
  }
}, 60000); // Clean up every minute

/**
 * Check if request should be rate limited
 *
 * @param identifier - Usually IP address
 * @returns Rate limit info and whether request is allowed
 */
export function checkRateLimit(identifier: string): {
  allowed: boolean;
  info: RateLimitInfo;
} {
  const now = Date.now();
  const windowMs = config.rateLimit.windowMs;
  const limit = config.rateLimit.requestsPerMinute;

  // Get or create entry
  let entry = rateLimitStore.get(identifier);

  if (!entry || entry.resetAt < now) {
    // Create new entry or reset expired one
    entry = {
      count: 0,
      resetAt: now + windowMs,
    };
    rateLimitStore.set(identifier, entry);
  }

  // Increment count
  entry.count++;

  const allowed = entry.count <= limit;
  const remaining = Math.max(0, limit - entry.count);

  return {
    allowed,
    info: {
      remaining,
      resetAt: new Date(entry.resetAt),
      limit,
    },
  };
}

/**
 * Get rate limit info for identifier without incrementing
 */
export function getRateLimitInfo(identifier: string): RateLimitInfo {
  const now = Date.now();
  const entry = rateLimitStore.get(identifier);

  if (!entry || entry.resetAt < now) {
    return {
      remaining: config.rateLimit.requestsPerMinute,
      resetAt: new Date(now + config.rateLimit.windowMs),
      limit: config.rateLimit.requestsPerMinute,
    };
  }

  return {
    remaining: Math.max(0, config.rateLimit.requestsPerMinute - entry.count),
    resetAt: new Date(entry.resetAt),
    limit: config.rateLimit.requestsPerMinute,
  };
}

/**
 * Reset rate limit for identifier (useful for testing)
 */
export function resetRateLimit(identifier: string): void {
  rateLimitStore.delete(identifier);
}

/**
 * Get client identifier from request (IP address)
 */
export function getClientIdentifier(request: Request): string {
  // Try to get real IP from headers (when behind proxy)
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }

  const realIp = request.headers.get("x-real-ip");
  if (realIp) {
    return realIp;
  }

  // Fallback to a generic identifier
  // In production, this should be improved
  return "unknown";
}
