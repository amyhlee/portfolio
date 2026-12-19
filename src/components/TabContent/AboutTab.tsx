/**
 * AboutTab Component
 * Displays mission statement, professional stats, and specialties
 */

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { aboutData } from "@/lib/portfolio-data";

export function AboutTab() {
  return (
    <div className="space-y-8">
      {/* Section Title */}
      <div>
        <h2 className="text-4xl font-bold text-light-lavender mb-2 font-heading">
          My Mission
        </h2>
      </div>

      {/* Mission Statement and Bio Section */}
      <Card className="bg-black/30 backdrop-blur-sm border-white/10">
        <CardContent className="pt-6">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Mission Statement */}
            <div>
              <h3 className="text-2xl font-semibold text-light-lavender mb-4 font-heading">
                Mission
              </h3>
              <p className="text-light-lavender/90 leading-relaxed font-body">
                {aboutData.mission}
              </p>
            </div>

            {/* Bio / Additional Info */}
            <div>
              <h3 className="text-2xl font-semibold text-light-lavender mb-4 font-heading">
                About Me
              </h3>
              <p className="text-light-lavender/90 leading-relaxed font-body">
                I'm passionate about creating technology that makes a real
                difference. My approach combines technical excellence with a
                deep understanding of user needs, ensuring every solution is
                both powerful and intuitive. By embedding AI into my own
                development process, I stay at the cutting edge—building not
                just for users, but with the same tools and workflows that
                define the future of software engineering.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {aboutData.stats.map((stat) => (
          <Card
            key={stat.label}
            className="bg-black/30 backdrop-blur-sm border-white/10 text-center hover:shadow-lg transition-shadow"
          >
            <CardContent className="pt-6">
              <div className="text-5xl font-bold text-light-lavender mb-2 font-heading">
                {stat.value}
              </div>
              <div className="text-light-lavender/80 font-medium font-body">
                {stat.label}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Specialties Section */}
      <div>
        <h3 className="text-3xl font-bold text-light-lavender mb-6 font-heading">
          Specialties
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          {aboutData.specialties.map((specialty) => (
            <Card
              key={specialty.title}
              className="bg-black/30 backdrop-blur-sm border-white/10 hover:shadow-lg transition-shadow"
            >
              <CardHeader>
                <CardTitle className="text-light-lavender text-xl font-heading">
                  {specialty.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-light-lavender/90 leading-relaxed font-body">
                  {specialty.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
