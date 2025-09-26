import { Calendar, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/stock_images/famous_world_landmar_1c371a70.jpg";

export default function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
        data-testid="hero-background"
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <h1 
          className="text-5xl lg:text-6xl font-bold mb-6"
          data-testid="hero-title"
        >
          Dream. Explore. Discover.
        </h1>
        
        <p 
          className="text-xl lg:text-2xl mb-12 text-white/90"
          data-testid="hero-subtitle"
        >
          Your journey to extraordinary destinations begins with IndoGlobal Tours
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            className="bg-[hsl(25_95%_55%)] hover:bg-[hsl(25_95%_50%)] text-white font-semibold px-8 py-6 text-lg"
            data-testid="button-view-tours"
          >
            <Calendar className="mr-2 h-5 w-5" />
            View Upcoming Tours
          </Button>
          
          <Button 
            size="lg" 
            variant="outline" 
            className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20 font-semibold px-8 py-6 text-lg"
            data-testid="button-choose-destination"
          >
            <MapPin className="mr-2 h-5 w-5" />
            Choose Destination
          </Button>
          
          <Button 
            size="lg" 
            variant="outline" 
            className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20 font-semibold px-8 py-6 text-lg"
            data-testid="button-send-inquiry"
          >
            <Send className="mr-2 h-5 w-5" />
            Send Inquiry
          </Button>
        </div>
      </div>
    </section>
  );
}