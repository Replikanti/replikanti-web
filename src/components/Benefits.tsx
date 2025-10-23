import { Workflow, Clock, TrendingUp, Shield, Zap, Boxes } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const benefits = [
  {
    icon: Workflow,
    title: "Komplexní automatizace",
    description: "Propojíme všechny vaše aplikace a nástroje do jednoho fungujícího systému pomocí n8n.",
  },
  {
    icon: Clock,
    title: "Úspora času",
    description: "Automatizujeme opakující se úkoly, ať se můžete soustředit na to, co je pro váš byznys důležité.",
  },
  {
    icon: TrendingUp,
    title: "Škálovatelnost",
    description: "Navrhujeme řešení, která rostou s vaším byznysem bez nutnosti měnit celý systém.",
  },
  {
    icon: Shield,
    title: "Spolehlivost",
    description: "Vaše procesy běží 24/7 bez chyb a bez lidského faktoru.",
  },
  {
    icon: Zap,
    title: "Rychlá implementace",
    description: "Od konzultace k fungující automatizaci během týdnů, ne měsíců.",
  },
  {
    icon: Boxes,
    title: "Integrace s cokoliv",
    description: "Podporujeme stovky aplikací - od CRM přes e-mailing až po účetnictví.",
  },
];

export const Benefits = () => {
  return (
    <section className="py-24 px-4 bg-background">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            Proč automatizovat s námi?
          </h2>
          <p className="text-xl text-muted-foreground">
            Specializujeme se na n8n workflow a pomáháme firmám eliminovat manuální práci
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
