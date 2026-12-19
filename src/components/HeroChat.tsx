import { Bot } from "lucide-react";
import { ChatBot } from "@/components/ChatBot";

export function HeroChat() {
  return (
    <section
      aria-labelledby="hero-chat-title"
      className="dark rounded-3xl bg-panel p-5 text-foreground shadow-2xl ring-1 ring-white/10 sm:p-8"
    >
      <div className="mb-5">
        <h2
          id="hero-chat-title"
          className="flex items-center gap-3 font-heading text-2xl font-light text-light-lavender sm:text-3xl"
        >
          <Bot aria-hidden="true" className="size-7 shrink-0 sm:size-8" />
          Interview me
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Ask about my roles, projects, and skills. Answers come only from my
          documented work history.
        </p>
      </div>
      <ChatBot />
    </section>
  );
}
