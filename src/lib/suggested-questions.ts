/**
 * Suggested questions to guide users
 *
 * These questions help users understand what the chatbot can answer
 * and provide good starting points for conversation.
 */

import type { SuggestedQuestion } from "@/types/chat";

export const suggestedQuestions: SuggestedQuestion[] = [
  {
    id: "exp-1",
    text: "What experience do you have with React?",
    category: "skills",
  },
  {
    id: "exp-2",
    text: "Tell me about your work at GetWell",
    category: "experience",
  },
  {
    id: "proj-1",
    text: "What was your most challenging project?",
    category: "projects",
  },
  {
    id: "skills-1",
    text: "What backend technologies have you worked with?",
    category: "skills",
  },
  {
    id: "exp-3",
    text: "Have you worked with healthcare systems?",
    category: "experience",
  },
  {
    id: "skills-2",
    text: "Do you have experience with TypeScript?",
    category: "skills",
  },
  {
    id: "proj-2",
    text: "Tell me about a project where you used AWS",
    category: "projects",
  },
  {
    id: "general-1",
    text: "What's your approach to AI-assisted development?",
    category: "general",
  },
];

/**
 * Get a random subset of suggested questions
 */
export function getRandomSuggestedQuestions(count: number = 4): SuggestedQuestion[] {
  const shuffled = [...suggestedQuestions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

/**
 * Get suggested questions by category
 */
export function getSuggestedQuestionsByCategory(
  category: SuggestedQuestion["category"]
): SuggestedQuestion[] {
  return suggestedQuestions.filter((q) => q.category === category);
}
