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
        <h2 className="text-4xl font-bold text-light-lavender mb-2">
          My Mission
        </h2>
      </div>

      {/* Mission Statement and Bio Section */}
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardContent className="pt-6">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Mission Statement */}
            <div>
              <h3 className="text-2xl font-semibold text-sage-green mb-4">
                Mission
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {aboutData.mission}
              </p>
            </div>

            {/* Bio / Additional Info */}
            <div>
              <h3 className="text-2xl font-semibold text-sage-green mb-4">
                About Me
              </h3>
              <p className="text-gray-700 leading-relaxed">
                I'm passionate about creating technology that makes a real
                difference. My approach combines technical excellence with a
                deep understanding of user needs, ensuring every solution is
                both powerful and intuitive.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {aboutData.stats.map((stat, index) => (
          <Card
            key={index}
            className="bg-white/95 backdrop-blur-sm text-center hover:shadow-lg transition-shadow"
          >
            <CardContent className="pt-6">
              <div className="text-5xl font-bold text-lavender mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Specialties Section */}
      <div>
        <h3 className="text-3xl font-bold text-light-lavender mb-6">
          Specialties
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          {aboutData.specialties.map((specialty, index) => (
            <Card
              key={index}
              className="bg-white/95 backdrop-blur-sm hover:shadow-lg transition-shadow"
            >
              <CardHeader>
                <CardTitle className="text-sage-green text-xl">
                  {specialty.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">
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
