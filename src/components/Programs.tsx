import { GraduationCap, Stethoscope, Utensils, Home } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import educationImage from "@/assets/education-support.jpg";
import healthImage from "@/assets/health-support.jpg";

const programs = [
  {
    icon: GraduationCap,
    title: "Education Support",
    description: "Providing scholarships, school supplies, and quality education to orphaned and underprivileged children.",
    image: educationImage,
  },
  {
    icon: Stethoscope,
    title: "Healthcare Access",
    description: "Organizing medical camps, health checkups, and essential medicine distribution in rural communities.",
    image: healthImage,
  },
  {
    icon: Utensils,
    title: "Food Security",
    description: "Ensuring nutritious meals for children and elderly through community kitchens and food distribution programs.",
    image: null,
  },
  {
    icon: Home,
    title: "Shelter & Care",
    description: "Providing safe housing and loving care for orphaned children and homeless elderly individuals.",
    image: null,
  },
];

const Programs = () => {
  return (
    <section id="programs" className="section-padding bg-background">
      <div className="container-tight">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-up">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Our Programs
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mt-3 mb-6">
            How We <span className="text-gradient">Make a Difference</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Through our comprehensive programs, we address the fundamental needs 
            of the communities we serve, creating sustainable change.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {programs.map((program, index) => (
            <Card 
              key={program.title} 
              className="group overflow-hidden card-elevated border-border/50 animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {program.image && (
                <div className="h-48 overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <CardHeader className={!program.image ? "pt-8" : ""}>
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <program.icon className="w-7 h-7 text-primary" />
                </div>
                <CardTitle className="text-xl font-display font-bold text-foreground">
                  {program.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground text-base leading-relaxed">
                  {program.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
