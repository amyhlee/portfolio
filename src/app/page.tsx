"use client";

import Hero from "@/components/Hero";
import { AboutTab } from "@/components/TabContent/AboutTab";
import ProjectsTab from "@/components/TabContent/ProjectsTab";
import { SkillsTab } from "@/components/TabContent/SkillsTab";
import ContactTab from "@/components/TabContent/ContactTab";
import Footer from "@/components/Footer";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Main Content with Tabs */}
      <section className="container mx-auto px-4 py-16 max-w-7xl">
        <Tabs defaultValue="about" className="w-full">
          {/* Tab Navigation */}
          <div className="flex justify-center mb-12">
            <TabsList variant="line" className="h-auto gap-4">
              <TabsTrigger
                value="about"
                className="text-lg font-medium px-6 py-3 data-[state=active]:text-lavender"
              >
                About
              </TabsTrigger>
              <TabsTrigger
                value="projects"
                className="text-lg font-medium px-6 py-3 data-[state=active]:text-lavender"
              >
                Projects
              </TabsTrigger>
              <TabsTrigger
                value="skills"
                className="text-lg font-medium px-6 py-3 data-[state=active]:text-lavender"
              >
                Skills
              </TabsTrigger>
              <TabsTrigger
                value="contact"
                className="text-lg font-medium px-6 py-3 data-[state=active]:text-lavender"
              >
                Contact
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Tab Content with Fade-in Animations */}
          <TabsContent
            value="about"
            className="animate-in fade-in-50 duration-500"
          >
            <AboutTab />
          </TabsContent>

          <TabsContent
            value="projects"
            className="animate-in fade-in-50 duration-500"
          >
            <ProjectsTab />
          </TabsContent>

          <TabsContent
            value="skills"
            className="animate-in fade-in-50 duration-500"
          >
            <SkillsTab />
          </TabsContent>

          <TabsContent
            value="contact"
            className="animate-in fade-in-50 duration-500"
          >
            <ContactTab />
          </TabsContent>
        </Tabs>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
