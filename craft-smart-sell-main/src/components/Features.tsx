import { Camera, DollarSign, Share2, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import aiDescriptionImg from "@/assets/feature-ai-description.png";
import pricingImg from "@/assets/feature-pricing.png";
import marketingImg from "@/assets/feature-marketing.png";

const Features = () => {
  const features = [
    {
      icon: Camera,
      image: aiDescriptionImg,
      title: "AI Photo Analysis",
      description: "Upload a photo of your item and AI will automatically detect the category and generate an appealing description"
    },
    {
      icon: DollarSign,
      image: pricingImg,
      title: "Smart Pricing",
      description: "AI analyzes market data and suggests an optimal price to maximize sales"
    },
    {
      icon: Share2,
      image: marketingImg,
      title: "Marketing Content",
      description: "Automatic generation of social media texts tailored to trends and your target audience"
    },
    {
      icon: TrendingUp,
      image: null,
      title: "Sales Analytics",
      description: "Track views, likes, and sales. Receive AI recommendations to improve performance"
    }
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold">
            Everything you need for
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> successful sales</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Powerful AI tools to help you save time and boost sales
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-border/50"
            >
              <CardContent className="p-6 space-y-4">
                {feature.image ? (
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center overflow-hidden">
                    <img 
                      src={feature.image} 
                      alt={feature.title}
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                ) : (
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                    <feature.icon className="h-8 w-8 text-primary group-hover:scale-110 transition-transform" />
                  </div>
                )}
                
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
