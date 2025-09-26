import { MapPin, Plane, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function WhyChooseSection() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 
            className="text-4xl font-bold text-foreground mb-4"
            data-testid="why-choose-title"
          >
            Why Choose IndoGlobal Tours?
          </h2>
          <p 
            className="text-xl text-muted-foreground"
            data-testid="why-choose-subtitle"
          >
            From planning to execution, we handle every detail of your journey
          </p>
        </div>

        {/* Two Column Layout with Boxes - Mobile Horizontal Scroll */}
        <div className="flex md:grid md:grid-cols-2 gap-8 overflow-x-auto md:overflow-x-visible snap-x snap-mandatory md:snap-none pb-4 md:pb-0">
          {/* Domestic Tours Box */}
          <div className="bg-card border border-card-border rounded-lg p-8 text-center shadow-sm hover-elevate min-w-[300px] md:min-w-0 snap-center" data-testid="domestic-tours-section">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <MapPin className="h-8 w-8 text-primary" />
            </div>
            
            <h3 className="text-2xl font-bold text-card-foreground mb-4">
              Domestic Tours
            </h3>
            
            <p className="text-muted-foreground mb-6">
              Explore the incredible diversity of India with our expertly crafted domestic tour packages.
            </p>

            <ul className="space-y-3 mb-8 text-left">
              <li className="flex items-center text-muted-foreground">
                <ArrowRight className="h-4 w-4 text-primary mr-3" />
                Heritage Tours
              </li>
              <li className="flex items-center text-muted-foreground">
                <ArrowRight className="h-4 w-4 text-primary mr-3" />
                Beach Holidays
              </li>
              <li className="flex items-center text-muted-foreground">
                <ArrowRight className="h-4 w-4 text-primary mr-3" />
                Mountain Adventures
              </li>
              <li className="flex items-center text-muted-foreground">
                <ArrowRight className="h-4 w-4 text-primary mr-3" />
                Cultural Experiences
              </li>
            </ul>

            <Button 
              variant="outline" 
              size="sm"
              className="group"
              data-testid="button-explore-domestic"
            >
              Explore More
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* International Tours Box */}
          <div className="bg-card border border-card-border rounded-lg p-8 text-center shadow-sm hover-elevate min-w-[300px] md:min-w-0 snap-center" data-testid="international-tours-section">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Plane className="h-8 w-8 text-[hsl(45_100%_60%)]" />
            </div>
            
            <h3 className="text-2xl font-bold text-card-foreground mb-4">
              International Tours
            </h3>
            
            <p className="text-muted-foreground mb-6">
              Discover amazing destinations around the world with our carefully planned international packages.
            </p>

            <ul className="space-y-3 mb-8 text-left">
              <li className="flex items-center text-muted-foreground">
                <ArrowRight className="h-4 w-4 text-[hsl(45_100%_60%)] mr-3" />
                European Adventures
              </li>
              <li className="flex items-center text-muted-foreground">
                <ArrowRight className="h-4 w-4 text-[hsl(45_100%_60%)] mr-3" />
                Tropical Getaways
              </li>
              <li className="flex items-center text-muted-foreground">
                <ArrowRight className="h-4 w-4 text-[hsl(45_100%_60%)] mr-3" />
                City Breaks
              </li>
              <li className="flex items-center text-muted-foreground">
                <ArrowRight className="h-4 w-4 text-[hsl(45_100%_60%)] mr-3" />
                Exotic Destinations
              </li>
            </ul>

            <Button 
              variant="outline" 
              size="sm"
              className="group"
              data-testid="button-explore-international"
            >
              Explore More
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}