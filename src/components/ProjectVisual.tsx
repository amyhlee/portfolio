import {
  BookOpen,
  Bot,
  Compass,
  CreditCard,
  Layers,
  type LucideIcon,
  Search,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const icons: Record<string, LucideIcon> = {
  "ai-agent-workflow": Bot,
  "safari-ai-extension": Compass,
  "mcp-docs-platform": BookOpen,
  "design-systems": Layers,
  "subscription-platform": CreditCard,
  "performance-seo-accessibility": Search,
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
      <span className="rounded-xl bg-ink p-3 ring-1 ring-white/15">
        <Icon className="size-6" strokeWidth={1.5} />
      </span>
    </div>
  );
}
