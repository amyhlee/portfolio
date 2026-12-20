import {
  ArrowRightLeft,
  AudioLines,
  BookOpen,
  Bot,
  Compass,
  CreditCard,
  HeartPulse,
  Layers,
  type LucideIcon,
  MessagesSquare,
  Network,
  Search,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  "ai-agent-workflow": Bot,
  "mcp-docs-platform": BookOpen,
  "api-layer-refactor": Network,
  "trinity-audio-tts": AudioLines,
  "safari-ai-extension": Compass,
  "design-token-library": Layers,
  "portfolio-assistant": MessagesSquare,
  "subscription-platform": CreditCard,
  "payload-migration": ArrowRightLeft,
  "axios-seo-search": Search,
  "getwell-patient-interfaces": HeartPulse,
};

interface ProjectVisualProps {
  projectId: string;
  className?: string;
}

export function ProjectVisual({ projectId, className }: ProjectVisualProps) {
  const Icon = icons[projectId] ?? Sparkles;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex items-center justify-center overflow-hidden rounded-2xl bg-ink bg-[radial-gradient(var(--dot)_1px,transparent_1px)] bg-[size:14px_14px] text-white",
        className,
      )}
    >
      <span className="rounded-2xl bg-ink p-5 ring-1 ring-white/15">
        <Icon className="size-10" strokeWidth={1.5} />
      </span>
    </div>
  );
}
