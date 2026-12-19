/**
 * Guardrails and content filtering for chatbot
 *
 * Ensures responses stay within scope of Amy's professional background
 */

import type { GuardrailResult } from "@/types/chat";
import { refusalTemplates } from "./prompts";
import { resumeKnowledge } from "./resume-knowledge";

const { favoriteFood } = resumeKnowledge.personalInfo;

const presetAnswers = [
  {
    pattern:
      /\b(name|called|which company|what company|who)\b.*\b(stealth|fintech)\b|\b(stealth|fintech)\b.*\b(name|called)\b/,
    answer:
      "I signed an NDA and cannot disclose the company's name. I'm happy to talk about the work itself, like the Stripe subscription billing I built for its MVP.",
  },
  {
    pattern: /\bfavou?rite\b.*\bfood\b/,
    answer: `${favoriteFood.charAt(0).toUpperCase()}${favoriteFood.slice(1)}! Happy to talk about my work too, so feel free to ask about my projects or experience.`,
  },
];

export function findPresetAnswer(question: string): string | undefined {
  const lowerQuestion = question.toLowerCase();
  return presetAnswers.find(({ pattern }) => pattern.test(lowerQuestion))
    ?.answer;
}

/**
 * Pre-filter: Check if question is appropriate before sending to LLM
 */
export function preFilterQuestion(question: string): GuardrailResult {
  const lowerQuestion = question.toLowerCase().trim();

  // Check for empty or very short questions
  if (lowerQuestion.length < 3) {
    return {
      allowed: false,
      reason: "Question is too short",
      category: "inappropriate",
    };
  }

  // Check for personal/inappropriate questions
  const personalPatterns = [
    /\b(favorite|like|love|hate)\b.*\b(food|music|movie|book|color|animal)\b/,
    /\b(personal|private|family|relationship|dating|married)\b/,
    /\b(age|birthday|address|phone|email address)\b/,
    /\b(political|religion|religious)\b/,
  ];

  for (const pattern of personalPatterns) {
    if (pattern.test(lowerQuestion)) {
      return {
        allowed: false,
        reason: "Question is too personal or inappropriate",
        category: "personal",
        suggestedAlternative:
          "Ask about Amy's professional experience, technical skills, or projects instead.",
      };
    }
  }

  // Check for debugging/help requests (out of scope)
  const debuggingPatterns = [
    /\b(help me|debug|fix|solve)\b.*\b(my|this|the)\b.*\b(code|bug|error|issue|problem)\b/,
    /\bcan you (write|code|build|create|make)\b/,
    /\bhow (do|can) i\b.*\b(code|program|implement|build)\b/,
  ];

  for (const pattern of debuggingPatterns) {
    if (pattern.test(lowerQuestion)) {
      return {
        allowed: false,
        reason: "Question asks for coding help",
        category: "out-of-scope",
        suggestedAlternative:
          "I can tell you about specific technical challenges Amy has solved in her projects!",
      };
    }
  }

  // Check for completely unrelated topics
  const unrelatedPatterns = [
    /\b(weather|sports|news|celebrity|gossip)\b/,
    /\b(recipe|cooking|restaurant)\b/,
    /\b(joke|funny|meme)\b/,
  ];

  for (const pattern of unrelatedPatterns) {
    if (pattern.test(lowerQuestion)) {
      return {
        allowed: false,
        reason: "Question is unrelated to professional topics",
        category: "out-of-scope",
        suggestedAlternative:
          "Ask about Amy's work experience, skills, or technical projects!",
      };
    }
  }

  // Question passes pre-filter
  return {
    allowed: true,
  };
}

/**
 * Post-filter: Validate response uses only documented information
 *
 * This is a basic check - more sophisticated filtering could be added
 */
export function postFilterResponse(response: string): GuardrailResult {
  const lowerResponse = response.toLowerCase();

  // Check if response contains disclaimer/refusal patterns (good sign)
  const refusalPatterns = [
    /i'm here to answer questions about/i,
    /that's outside my documented expertise/i,
    /i focus on sharing my documented/i,
    /i can only speak to my documented/i,
  ];

  const hasRefusal = refusalPatterns.some((pattern) => pattern.test(response));
  if (hasRefusal) {
    // Response appropriately refused out-of-scope question
    return { allowed: true };
  }

  // Check if response seems to be making up information
  const uncertaintyPhrases = [
    "i think",
    "probably",
    "might have",
    "i assume",
    "i guess",
    "possibly",
    "maybe",
  ];

  const hasUncertainty = uncertaintyPhrases.some((phrase) =>
    lowerResponse.includes(phrase),
  );
  if (hasUncertainty) {
    console.warn(
      "Response contains uncertainty phrases, may be making up information",
    );
    // Still allow but log for monitoring
  }

  // Response passes post-filter
  return { allowed: true };
}

/**
 * Calculate confidence score for response (0-1)
 *
 * Higher score = more confident the response is grounded in documented information
 */
export function calculateConfidenceScore(response: string): number {
  let score = 1.0;

  // Reduce score for uncertainty phrases
  const uncertaintyPhrases = [
    "i think",
    "probably",
    "might",
    "assume",
    "guess",
    "maybe",
  ];
  const lowerResponse = response.toLowerCase();

  for (const phrase of uncertaintyPhrases) {
    if (lowerResponse.includes(phrase)) {
      score -= 0.1;
    }
  }

  // Increase score for specific references
  const specificReferences = [
    "getwell",
    "axios",
    "refinery29",
    "react",
    "typescript",
    "node.js",
    "postgresql",
    "stripe",
    "elasticsearch",
  ];

  for (const ref of specificReferences) {
    if (lowerResponse.includes(ref)) {
      score += 0.05;
    }
  }

  // Increase score for first-person factual statements
  if (/\b(i have|i worked|i built|i developed|at \w+, i)\b/i.test(response)) {
    score += 0.1;
  }

  // Clamp score between 0 and 1
  return Math.max(0, Math.min(1, score));
}

/**
 * Log out-of-scope question for monitoring
 */
export function logOutOfScopeQuestion(
  question: string,
  category: string,
): void {
  // In production, this would send to analytics/monitoring service
  console.log("[Guardrail] Out-of-scope question detected:", {
    question,
    category,
    timestamp: new Date().toISOString(),
  });
}

/**
 * Get appropriate refusal message for category
 */
export function getRefusalMessage(category?: string): string {
  switch (category) {
    case "personal":
      return refusalTemplates.personal;
    case "debugging":
      return refusalTemplates.debugging;
    case "opinion":
      return refusalTemplates.opinion("this topic");
    case "unrelated":
      return refusalTemplates.unrelated;
    default:
      return refusalTemplates.unrelated;
  }
}
