import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-10" />
      
      <div className="container mx-auto relative">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">Start selling today</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
            Ready to take your business 
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> to the next level?</span>
          </h2>
          
          <p className="text-xl text-muted-foreground">
            Join hundreds of artisans who have already automated their sales with CraftAI
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link to="/auth">
              <Button variant="hero" size="lg" className="w-full sm:w-auto">
                Try for free
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Learn more
              </Button>
            </Link>
          </div>
          
          <p className="text-sm text-muted-foreground">
            No credit card required • Setup in 2 minutes • Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTA;
