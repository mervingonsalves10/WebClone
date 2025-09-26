import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface TestimonialCardProps {
  id: string;
  name: string;
  location: string;
  rating: number;
  testimonial: string;
  tourName: string;
  tourDate: string;
  avatar?: string;
}

export default function TestimonialCard({
  id,
  name,
  location,
  rating,
  testimonial,
  tourName,
  tourDate,
  avatar
}: TestimonialCardProps) {
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating 
            ? "fill-yellow-400 text-yellow-400" 
            : "text-gray-300"
        }`}
      />
    ));
  };

  // Generate avatar initials if no avatar provided
  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();

  return (
    <Card className="h-full min-w-[280px] md:min-w-0 snap-center" data-testid={`testimonial-${id}`}>
      <CardContent className="p-6">
        {/* Header with avatar and rating */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            {/* Avatar */}
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
              {avatar ? (
                <img 
                  src={avatar} 
                  alt={name}
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <span className="text-white font-semibold text-sm">{initials}</span>
              )}
            </div>
            
            {/* Name and location */}
            <div>
              <h4 className="font-semibold text-foreground" data-testid={`testimonial-name-${id}`}>
                {name}
              </h4>
              <p className="text-sm text-muted-foreground" data-testid={`testimonial-location-${id}`}>
                {location}
              </p>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center">
            {renderStars(rating)}
          </div>
        </div>

        {/* Testimonial */}
        <blockquote className="text-muted-foreground mb-4 leading-relaxed" data-testid={`testimonial-text-${id}`}>
          "{testimonial}"
        </blockquote>

        {/* Tour details */}
        <div className="border-t pt-4">
          <p className="font-medium text-foreground text-sm" data-testid={`testimonial-tour-${id}`}>
            {tourName}
          </p>
          <p className="text-sm text-muted-foreground" data-testid={`testimonial-date-${id}`}>
            {tourDate}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}