/**
 * SkillsTab Component
 * Displays technical skills organized by category with a responsive grid layout
 */

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { skillsData } from "@/lib/portfolio-data";

export function SkillsTab() {
  return (
    <div className="space-y-8">
      {/* Section Title */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-light-lavender font-heading">
          Technical Expertise
        </h2>
      </div>

      {/* Skills Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        {skillsData.categories.map((category) => (
          <Card
            key={category.category}
            className="border-white/10 bg-black/30 backdrop-blur-sm hover:shadow-lg transition-shadow duration-300"
          >
            <CardHeader>
              <CardTitle className="text-xl text-light-lavender font-heading">
                {category.category}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center rounded-full bg-black/40 border border-white/20 px-3 py-1.5 text-sm font-medium text-light-lavender/90 hover:bg-black/50 transition-colors duration-200 font-body"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default SkillsTab;
