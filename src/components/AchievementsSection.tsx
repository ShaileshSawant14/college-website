import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Users, Building2, Award } from "lucide-react";

const achievements = [
  {
    icon: Trophy,
    title: "40 Years",
    subtitle: "Of Excellence in Technical Education",
    color: "text-accent",
  },
  {
    icon: Users,
    title: "554+",
    subtitle: "Student Placements (2023-24)",
    color: "text-primary",
  },
  {
    icon: Building2,
    title: "₹64 LPA",
    subtitle: "Highest Package Placement",
    color: "text-accent",
  },
  {
    icon: Award,
    title: "NAAC 'A'",
    subtitle: "Grade Accreditation",
    color: "text-primary",
  },
];

const AchievementsSection = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-primary to-primary/90 text-primary-foreground">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Our Achievements
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card
                key={index}
                className="bg-primary-foreground/10 border-primary-foreground/20 hover:bg-primary-foreground/20 transition-all"
              >
                <CardContent className="p-6 text-center">
                  <Icon className={`w-12 h-12 mx-auto mb-4 ${item.color}`} />
                  <h3 className="text-3xl font-bold mb-2">{item.title}</h3>
                  <p className="text-sm opacity-90">{item.subtitle}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
