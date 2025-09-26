import { Star, Calendar, Users, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

interface TourCardProps {
  id: string;
  image: string;
  location: string;
  title: string;
  duration: string;
  groupSize: string;
  nextDeparture: string;
  price: string;
  originalPrice?: string;
  rating: number;
  reviews: number;
}

export default function TourCard({
  id,
  image,
  location,
  title,
  duration,
  groupSize,
  nextDeparture,
  price,
  originalPrice,
  rating,
  reviews
}: TourCardProps) {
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

  return (
    <Card className="overflow-hidden hover-elevate transition-all duration-300" data-testid={`tour-card-${id}`}>
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          data-testid={`tour-image-${id}`}
        />
        
        {/* Rating Badge */}
        <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
          <span className="text-white text-xs font-medium">
            {rating} ({reviews})
          </span>
        </div>
      </div>

      <CardContent className="p-6">
        {/* Location */}
        <div className="flex items-center text-muted-foreground text-sm mb-2">
          <MapPin className="h-4 w-4 mr-1" />
          <span data-testid={`tour-location-${id}`}>{location}</span>
        </div>

        {/* Title */}
        <h3 
          className="text-xl font-bold text-foreground mb-4 line-clamp-2"
          data-testid={`tour-title-${id}`}
        >
          {title}
        </h3>

        {/* Details */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-muted-foreground">
            <Calendar className="h-4 w-4 mr-2" />
            <span data-testid={`tour-duration-${id}`}>{duration}</span>
          </div>
          
          <div className="flex items-center text-sm text-muted-foreground">
            <Users className="h-4 w-4 mr-2" />
            <span data-testid={`tour-group-size-${id}`}>{groupSize}</span>
          </div>
        </div>

        {/* Next Departure */}
        <div className="mb-4">
          <p className="text-sm text-muted-foreground">Next departure: 
            <span className="font-medium text-foreground ml-1" data-testid={`tour-departure-${id}`}>
              {nextDeparture}
            </span>
          </p>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center">
            {renderStars(rating)}
          </div>
          <span className="text-sm text-muted-foreground">({reviews} reviews)</span>
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0 flex items-center justify-between">
        {/* Price */}
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Starting from</span>
          </div>
          <div className="flex items-center gap-2">
            <span 
              className="text-2xl font-bold text-[hsl(45_100%_60%)]"
              data-testid={`tour-price-${id}`}
            >
              {price}
            </span>
            {originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {originalPrice}
              </span>
            )}
          </div>
        </div>

        {/* CTA Button */}
        <Button 
          size="sm"
          className="bg-[hsl(220_85%_45%)] hover:bg-[hsl(220_85%_40%)]"
          data-testid={`button-view-details-${id}`}
        >
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
}