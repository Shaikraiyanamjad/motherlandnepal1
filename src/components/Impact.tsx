import { Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    quote: "Motherland Nepal gave me the education I never thought possible. Today, I am the first in my village to graduate from college.",
    name: "Sita Gurung",
    role: "Former Scholarship Recipient",
  },
  {
    quote: "When I had no one, this organization became my family. They provided food, shelter, and most importantly, hope for the future.",
    name: "Ram Thapa",
    role: "Community Member",
  },
  {
    quote: "The healthcare camp saved my grandmother's life. We are forever grateful to the volunteers and donors who made it possible.",
    name: "Maya Sherpa",
    role: "Family Beneficiary",
  },
];

const Impact = () => {
  return (
    <section id="impact" className="section-padding bg-muted">
      <div className="container-tight">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-up">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Impact Stories
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mt-3 mb-6">
            Voices of <span className="text-gradient">Hope</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Real stories from the people whose lives have been transformed 
            through your generous support.
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={testimonial.name} 
              className="card-elevated border-border/50 bg-card animate-fade-up"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <CardContent className="p-8">
                <Quote className="w-10 h-10 text-primary/30 mb-4" />
                <p className="text-foreground text-lg leading-relaxed mb-6 italic">
                  "{testimonial.quote}"
                </p>
                <div className="border-t border-border pt-4">
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16 animate-fade-up delay-500">
          <p className="text-lg text-muted-foreground mb-6">
            Join hundreds of donors who are making these stories possible.
          </p>
          <a 
            href="#donate" 
            className="inline-flex items-center text-primary font-semibold hover:text-primary/80 transition-colors"
          >
            Become a donor today
            <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Impact;
