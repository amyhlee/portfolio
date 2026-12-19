"use client";

import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { AboutTab } from "@/components/TabContent/AboutTab";
import ContactTab from "@/components/TabContent/ContactTab";
import ProjectsTab from "@/components/TabContent/ProjectsTab";
import { SkillsTab } from "@/components/TabContent/SkillsTab";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <Hero />

      {/* Main Content with Tabs */}
      <section
        id="work"
        className="container mx-auto px-4 py-16 max-w-7xl scroll-mt-20"
      >
        <Tabs defaultValue="about" className="w-full">
          {/* Tab Navigation */}
          <div className="flex justify-center mb-12">
            <TabsList variant="line" className="h-auto gap-4">
              <TabsTrigger
                value="about"
                className="text-lg font-medium font-body px-6 py-3 data-[state=active]:text-light-lavender"
              >
                About
              </TabsTrigger>
              <TabsTrigger
                value="projects"
                className="text-lg font-medium font-body px-6 py-3 data-[state=active]:text-light-lavender"
              >
                Projects
              </TabsTrigger>
              <TabsTrigger
                value="skills"
                className="text-lg font-medium font-body px-6 py-3 data-[state=active]:text-light-lavender"
              >
                Skills
              </TabsTrigger>
              <TabsTrigger
                value="contact"
                className="text-lg font-medium font-body px-6 py-3 data-[state=active]:text-light-lavender"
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
