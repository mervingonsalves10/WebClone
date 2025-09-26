import TourCard from '../TourCard';
import rajasthanImage from '@assets/stock_images/rajasthan_india_dese_fca98c42.jpg';

export default function TourCardExample() {
  return (
    <div className="max-w-sm">
      <TourCard 
        id="rajasthan"
        image={rajasthanImage}
        location="Rajasthan, India"
        title="Royal Rajasthan Heritage Tour"
        duration="7N/8D"
        groupSize="10-15 people"
        nextDeparture="March 15, 2024"
        price="₹49,999"
        originalPrice="₹59,999"
        rating={4.8}
        reviews={127}
      />
    </div>
  );
}