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
        <h2 className="text-3xl font-bold tracking-tight">
          Technical Expertise
        </h2>
      </div>

      {/* Skills Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        {skillsData.categories.map((category) => (
          <Card
            key={category.category}
            className="border-blue-200 bg-gradient-to-br from-blue-50 to-white hover:shadow-lg transition-shadow duration-300"
          >
            <CardHeader>
              <CardTitle className="text-xl text-blue-900">
                {category.category}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1.5 text-sm font-medium text-blue-800 hover:bg-blue-200 transition-colors duration-200"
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
