import { Button } from "@/components/ui/button";
import TestimonialCard from "./TestimonialCard";

export default function TestimonialsSection() {
  // todo: remove mock functionality
  const testimonials = [
    {
      id: "priya",
      name: "Priya Sharma",
      location: "Mumbai, India",
      rating: 5,
      testimonial: "Absolutely amazing experience! The Royal Rajasthan tour exceeded all our expectations. The heritage hotels, camel safari, and local guides made it unforgettable.",
      tourName: "Royal Rajasthan Heritage Tour",
      tourDate: "February 2024"
    },
    {
      id: "rajesh",
      name: "Rajesh Kumar",
      location: "Delhi, India",
      rating: 5,
      testimonial: "Kerala backwaters were so peaceful and beautiful. The houseboat experience was magical, and the food was incredible. Highly recommend IndoGlobal Tours!",
      tourName: "Kerala Backwaters Escape",
      tourDate: "January 2024"
    },
    {
      id: "sarah",
      name: "Sarah Johnson",
      location: "New York, USA",
      rating: 4,
      testimonial: "The European tour was well organized with excellent accommodations. Our guide was knowledgeable and the itinerary was perfect. Great value for money!",
      tourName: "European Escape",
      tourDate: "December 2023"
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 
            className="text-4xl font-bold text-foreground mb-4"
            data-testid="testimonials-title"
          >
            What Our Travelers Say
          </h2>
          <p 
            className="text-xl text-muted-foreground"
            data-testid="testimonials-subtitle"
          >
            Real experiences from our satisfied customers
          </p>
        </div>

        {/* Testimonials Grid - Mobile Horizontal Scroll */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12 overflow-x-auto md:overflow-x-visible snap-x snap-mandatory md:snap-none pb-4 md:pb-0">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} {...testimonial} />
          ))}
        </div>

        {/* View All Reviews Button */}
        <div className="text-center">
          <Button 
            variant="outline" 
            className="px-6"
            data-testid="button-view-all-reviews"
          >
            View All Reviews
          </Button>
        </div>
      </div>
    </section>
  );
}