import { Workflow, Clock, TrendingUp, Shield, Zap, Boxes } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const benefits = [
  {
    icon: Workflow,
    title: "Complete Automation",
    description: "We connect all your apps and tools into one seamless system using n8n workflows.",
  },
  {
    icon: Clock,
    title: "Time Savings",
    description: "Automate repetitive tasks so you can focus on what matters most for your business.",
  },
  {
    icon: TrendingUp,
    title: "Scalability",
    description: "We design solutions that grow with your business without needing to rebuild the entire system.",
  },
  {
    icon: Shield,
    title: "Reliability",
    description: "Your processes run 24/7 without errors and without human intervention.",
  },
  {
    icon: Zap,
    title: "Fast Implementation",
    description: "From consultation to working automation in weeks, not months.",
  },
  {
    icon: Boxes,
    title: "Integrate Anything",
    description: "We support hundreds of apps - from CRM to email marketing to accounting systems.",
  },
];

export const Benefits = () => {
  return (
    <section className="py-24 px-4 bg-background">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            Why Automate With Us?
          </h2>
          <p className="text-xl text-muted-foreground">
            We specialize in n8n workflows and help businesses eliminate manual work
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card 
                key={index} 
                className="group hover:shadow-glow transition-all duration-300 border-border/50 hover:border-primary/50"
              >
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-hero flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
