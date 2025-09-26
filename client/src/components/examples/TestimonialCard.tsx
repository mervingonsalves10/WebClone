import TestimonialCard from '../TestimonialCard';

export default function TestimonialCardExample() {
  return (
    <div className="max-w-sm">
      <TestimonialCard 
        id="priya"
        name="Priya Sharma"
        location="Mumbai, India"
        rating={5}
        testimonial="Absolutely amazing experience! The Royal Rajasthan tour exceeded all our expectations. The heritage hotels, camel safari, and local guides made it unforgettable."
        tourName="Royal Rajasthan Heritage Tour"
        tourDate="February 2024"
      />
    </div>
  );
}