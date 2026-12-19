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
    <main id="top" className="min-h-screen">
      <Hero />

      <div className="relative isolate z-10 -mt-14 rounded-b-[2.5rem] bg-background pt-14 text-foreground sm:rounded-b-[3.5rem]">
        <DotField className="absolute inset-x-0 top-0 -z-10 h-[80vh] text-dot-dark [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <AboutSection />
        <WorkSection />
        <ExperienceSection />
      </div>

      <div className="dark -mt-14 bg-ink pt-14 text-foreground">
        <SkillsSection />
        <ContactSection />
        <Footer />
      </div>
    </main>
  );
}
