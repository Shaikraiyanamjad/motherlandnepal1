import { useState } from "react";
import { Heart, Gift, Users, GraduationCap, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const donationTiers = [
  {
    amount: 25,
    title: "Basic Supporter",
    description: "Provides school supplies for one child for a month",
    icon: Gift,
    popular: false,
  },
  {
    amount: 50,
    title: "Education Champion",
    description: "Sponsors one child's education for a month",
    icon: GraduationCap,
    popular: true,
  },
  {
    amount: 100,
    title: "Community Builder",
    description: "Supports a family with food and healthcare for a month",
    icon: Users,
    popular: false,
  },
];

const benefits = [
  "100% of donations go directly to programs",
  "Receive regular impact updates",
  "Tax-deductible contribution",
  "Direct support to communities in Nepal",
];

const Donate = () => {
  const [selectedAmount, setSelectedAmount] = useState(50);
  const [customAmount, setCustomAmount] = useState("");

  const handleCustomAmount = (value: string) => {
    const numValue = parseInt(value);
    setCustomAmount(value);
    if (numValue > 0) {
      setSelectedAmount(numValue);
    }
  };

  return (
    <section id="donate" className="section-padding bg-secondary">
      <div className="container-tight">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Side - Info */}
          <div className="text-secondary-foreground animate-fade-up">
            <span className="inline-block px-4 py-2 bg-accent/20 rounded-full text-accent font-medium text-sm mb-6">
              Make a Difference Today
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold leading-tight mb-6">
              Your Donation{" "}
              <span className="text-accent">Changes Lives</span>
            </h2>
            <p className="text-secondary-foreground/80 text-lg leading-relaxed mb-8">
              Every contribution, no matter the size, brings hope and opportunity 
              to those who need it most. Join us in our mission to create a 
              brighter future for Nepal's most vulnerable communities.
            </p>

            {/* Benefits */}
            <ul className="space-y-4 mb-8">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-accent" />
                  </div>
                  <span className="text-secondary-foreground/90">{benefit}</span>
                </li>
              ))}
            </ul>

            {/* Urgent Appeal */}
            <div className="p-6 bg-primary/20 rounded-2xl border border-primary/30">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/30 flex items-center justify-center flex-shrink-0 animate-pulse-glow">
                  <Heart className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Urgent: Winter Relief Fund</h4>
                  <p className="text-secondary-foreground/80 text-sm">
                    Help us provide warm clothing and heating supplies to 200+ families 
                    before winter arrives in the mountain regions.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Donation Form */}
          <div className="animate-fade-up delay-200">
            <Card className="bg-card border-none shadow-2xl">
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-2xl font-display font-bold text-foreground">
                  Choose Your Impact
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  Select a donation amount below
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 pt-2">
                {/* Donation Tiers */}
                <div className="space-y-3 mb-6">
                  {donationTiers.map((tier) => (
                    <button
                      key={tier.amount}
                      onClick={() => {
                        setSelectedAmount(tier.amount);
                        setCustomAmount("");
                      }}
                      className={`w-full p-4 rounded-xl border-2 transition-all text-left relative ${
                        selectedAmount === tier.amount && !customAmount
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      {tier.popular && (
                        <span className="absolute -top-3 right-4 px-3 py-1 bg-accent text-accent-foreground text-xs font-bold rounded-full">
                          Most Popular
                        </span>
                      )}
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          selectedAmount === tier.amount && !customAmount
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground"
                        }`}>
                          <tier.icon className="w-6 h-6" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-baseline gap-2">
                            <span className="text-2xl font-bold text-foreground">${tier.amount}</span>
                            <span className="text-sm text-muted-foreground">/ month</span>
                          </div>
                          <div className="text-sm text-muted-foreground">{tier.description}</div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Custom Amount */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    Or enter a custom amount
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">$</span>
                    <input
                      type="number"
                      value={customAmount}
                      onChange={(e) => handleCustomAmount(e.target.value)}
                      placeholder="Enter amount"
                      className="w-full pl-8 pr-4 py-3 rounded-xl border-2 border-border bg-background text-foreground focus:border-primary focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Donate Button */}
                <Button variant="donate" size="xl" className="w-full mb-4">
                  <Heart className="w-5 h-5 mr-2" />
                  Donate ${customAmount || selectedAmount} Now
                </Button>

                {/* Security Note */}
                <p className="text-center text-xs text-muted-foreground">
                  🔒 Secure payment powered by trusted payment providers
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Donate;
