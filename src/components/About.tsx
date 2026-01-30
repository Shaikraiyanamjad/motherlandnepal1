import { Heart, Users, Home, HandHeart } from "lucide-react";
import communityImage from "@/assets/community-help.jpg";

const stats = [
  { icon: Users, value: "500+", label: "Children Supported" },
  { icon: Home, value: "15+", label: "Communities Reached" },
  { icon: Heart, value: "1000+", label: "Lives Touched" },
  { icon: HandHeart, value: "100+", label: "Volunteers" },
];

const About = () => {
  return (
    <section id="about" className="section-padding bg-muted">
      <div className="container-tight">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative animate-fade-up">
            <div className="relative rounded-2xl overflow-hidden card-elevated">
              <img
                src={communityImage}
                alt="Community support"
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-full -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-accent/10 rounded-full -z-10" />
          </div>

          {/* Content */}
          <div className="animate-fade-up delay-200">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              About Us
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mt-3 mb-6">
              Serving Those Who <span className="text-gradient">Need It Most</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Motherland Nepal was founded with a simple yet powerful mission: to 
              uplift and support the most vulnerable members of our community. We 
              believe every child deserves education, every elder deserves dignity, 
              and every family deserves hope.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our organization works tirelessly in rural Nepal to provide education, 
              healthcare, food security, and shelter to orphaned children, elderly 
              individuals, and impoverished families. With your support, we can 
              continue to expand our reach and deepen our impact.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div 
                  key={stat.label} 
                  className="flex items-center gap-4 animate-scale-in"
                  style={{ animationDelay: `${(index + 1) * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
