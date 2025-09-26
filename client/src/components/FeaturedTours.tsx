import { Button } from "@/components/ui/button";
import TourCard from "./TourCard";
import rajasthanImage from "@assets/stock_images/rajasthan_india_dese_fca98c42.jpg";
import keralaImage from "@assets/stock_images/kerala_india_backwat_d5b3bd1e.jpg";
import goaImage from "@assets/stock_images/goa_india_beach_trop_bd8f2a4a.jpg";

export default function FeaturedTours() {
  // todo: remove mock functionality
  const tours = [
    {
      id: "rajasthan",
      image: rajasthanImage,
      location: "Rajasthan, India",
      title: "Royal Rajasthan Heritage Tour",
      duration: "7N/8D",
      groupSize: "10-15 people",
      nextDeparture: "March 15, 2024",
      price: "₹49,999",
      originalPrice: "₹59,999",
      rating: 4.8,
      reviews: 127
    },
    {
      id: "kerala",
      image: keralaImage,
      location: "Kerala, India",
      title: "Kerala Backwaters Escape",
      duration: "5N/6D",
      groupSize: "8-12 people",
      nextDeparture: "February 20, 2024",
      price: "₹29,999",
      rating: 4.9,
      reviews: 89
    },
    {
      id: "goa",
      image: goaImage,
      location: "Goa, India",
      title: "Goa Beach Retreat",
      duration: "4N/5D",
      groupSize: "6-10 people",
      nextDeparture: "March 1, 2024",
      price: "₹19,999",
      rating: 4.7,
      reviews: 156
    }
  ];

  return (
    <section className="py-16 bg-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 
            className="text-4xl font-bold text-foreground mb-4"
            data-testid="featured-tours-title"
          >
            Featured Tour Packages
          </h2>
          <p 
            className="text-xl text-muted-foreground"
            data-testid="featured-tours-subtitle"
          >
            Discover our most popular destinations and create memories that last a lifetime
          </p>
        </div>

        {/* Tour Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {tours.map((tour) => (
            <TourCard key={tour.id} {...tour} />
          ))}
        </div>

        {/* View All Tours Button */}
        <div className="text-center">
          <Button 
            size="lg"
            className="bg-[hsl(25_95%_55%)] hover:bg-[hsl(25_95%_50%)] text-white px-8"
            data-testid="button-view-all-tours"
          >
            View All Tours
          </Button>
        </div>
      </div>
    </section>
  );
}