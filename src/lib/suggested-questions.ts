import type { SuggestedQuestion } from "@/types/chat";

export const suggestedQuestions: SuggestedQuestion[] = [
  {
    id: "exp-1",
    text: "What are you working on at GNOMI?",
    category: "experience",
  },
  {
    id: "proj-1",
    text: "Tell me about the Payload CMS migration at Refinery29",
    category: "projects",
  },
  {
    id: "proj-2",
    text: "How did you improve search on Axios local homepages?",
    category: "projects",
  },
  {
    id: "proj-3",
    text: "What did you build with Stripe?",
    category: "projects",
  },
  {
    id: "exp-2",
    text: "Have you worked with healthcare systems?",
    category: "experience",
  },
  {
    id: "skills-1",
    text: "What's your experience with React and TypeScript?",
    category: "skills",
  },
  {
    id: "skills-2",
    text: "What backend technologies have you used?",
    category: "skills",
  },
  {
    id: "general-1",
    text: "What's your approach to AI-assisted development?",
    category: "general",
  },
];

export function getRandomSuggestedQuestions(
  count: number = 4,
): SuggestedQuestion[] {
  const shuffled = [...suggestedQuestions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function getSuggestedQuestionsByCategory(
  category: SuggestedQuestion["category"],
): SuggestedQuestion[] {
  return suggestedQuestions.filter((q) => q.category === category);
}
