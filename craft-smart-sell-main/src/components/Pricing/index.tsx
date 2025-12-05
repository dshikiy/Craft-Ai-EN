import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

const pricingPlans = [
  {
    name: "Basic",
    price: "0₸",
    features: [
      "Up to 5 products",
      "AI-generated descriptions",
      "Basic marketing content",
      "Email support",
    ],
    popular: false,
  },
  {
    name: "Professional",
    price: "15 000₸ / mo",
    features: [
      "Up to 50 products",
      "AI descriptions + pricing recommendations",
      "Advanced marketing content",
      "Priority support",
      "Views & likes analytics",
    ],
    popular: true,
  },
  {
    name: "Premium",
    price: "30 000₸ / mo",
    features: [
      "Unlimited products",
      "AI descriptions + marketing + SEO",
      "Automatic publishing",
      "Personal account manager",
      "Advanced analytics",
      "Social media integrations",
    ],
    popular: false,
  },
];

const Pricing = () => {
  return (
    <section className="pt-32 pb-20 px-4 bg-background">
      <div className="container mx-auto text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 mb-4">
          <Sparkles className="h-4 w-4" />
          <span className="text-sm font-medium">Choose your plan</span>
        </div>
        <h1 className="text-5xl font-bold mb-4">CraftAI Pricing</h1>
        <p className="text-muted-foreground text-lg">
          Automate sales and product management with AI. Choose the plan that fits your needs.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {pricingPlans.map((plan, idx) => (
          <div
            key={idx}
            className={`border rounded-2xl p-8 flex flex-col items-center text-center shadow-md ${
              plan.popular ? "border-accent bg-accent/10" : "border-border bg-background"
            }`}
          >
                {plan.popular && (
              <div className="mb-4 px-3 py-1 bg-accent text-background rounded-full text-sm font-medium">
                Popular
              </div>
            )}
            <h2 className="text-2xl font-bold mb-4">{plan.name}</h2>
            <p className="text-3xl font-extrabold mb-6">{plan.price}</p>
            <ul className="mb-6 space-y-2 text-sm text-muted-foreground">
              {plan.features.map((feature, i) => (
                <li key={i}>• {feature}</li>
              ))}
            </ul>
            <Button
              variant={plan.popular ? "hero" : "outline"}
              size="lg"
              className="w-full"
            >
              Choose
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
