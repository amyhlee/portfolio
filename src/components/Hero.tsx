import { ArrowDown, Download, Mail } from "lucide-react";
import { Fragment } from "react";
import { DotField } from "@/components/DotField";
import { HeroChat } from "@/components/HeroChat";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { heroData } from "@/lib/portfolio-data";

export default function Hero() {
  return (
    <>
      <Navigation />
      <header
        data-theme="dark"
        className="relative isolate overflow-hidden text-white"
      >
        <DotField
          frameId="hero-chat"
          className="absolute inset-0 -z-10 h-full w-full text-dot-dark dark:text-dot [mask-image:linear-gradient(to_bottom,black_calc(100%-6rem),transparent)]"
        />

        <div className="mx-auto max-w-4xl px-6 pt-32 pb-12 text-center sm:pt-36">
          <p className="flex items-center justify-center gap-3 font-mono text-base font-semibold uppercase tracking-[0.2em] text-white">
            <span aria-hidden="true" className="size-[9px] shrink-0 bg-mint" />
            {heroData.label}
          </p>
          <h1 className="mt-6 text-balance font-heading text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
            {heroData.headline.split(" ").map((word) => (
              <Fragment key={word}>
                <span className="whitespace-nowrap">{word}</span>{" "}
              </Fragment>
            ))}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/80">
            {heroData.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              asChild
              size="lg"
              className="bg-mint text-ink hover:bg-mint/90"
            >
              <a href="#work">
                <ArrowDown aria-hidden="true" />
                View work
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              <a href={heroData.resumeUrl} download>
                <Download aria-hidden="true" />
                Download resume
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="text-white hover:bg-white/10 hover:text-white"
            >
              <a href={`mailto:${heroData.email}`}>
                <Mail aria-hidden="true" />
                {heroData.email}
              </a>
            </Button>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
          <HeroChat />
        </div>
      </header>
    </>
  );
}
