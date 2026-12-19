import { DotField } from "@/components/DotField";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { WorkSection } from "@/components/sections/WorkSection";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />

      <div data-theme="light" className="relative isolate">
        <DotField className="absolute inset-x-0 top-0 -z-10 h-[80vh] text-dot-dark [mask-image:linear-gradient(to_bottom,transparent,black_25%,transparent)]" />
        <AboutSection />
        <WorkSection />
      </div>

      <div data-theme="dark">
        <SkillsSection />
        <ExperienceSection />
        <ContactSection />
        <Footer />
      </div>
    </main>
  );
}
