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

      <div data-theme="light">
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
