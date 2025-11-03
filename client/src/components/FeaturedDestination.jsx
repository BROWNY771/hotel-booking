import React from 'react';
import HotelCard from './HotelCard';
import Title from './Title'; // ✅ ajout de l'import manquant
import { roomsDummyData } from "../assets/assets";
import { useNavigate } from 'react-router-dom';


const FeaturedDestination = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center px-6 md:px-16 lg:px-24 bg-slate-50 py-20">
      <Title
        title="Featured Destinations"
        subTiltle="Discover our handpicked selection of exceptional properties around the world, offering unparalleled luxury and unforgettable experiences."
      />
      <div className="flex flex-wrap items-center justify-center gap-6 mt-20">
        {roomsDummyData.slice(0, 4).map((room, index) => (
          <HotelCard key={room._id} room={room} index={index} />
        ))}
      </div>
      <button onClick ={() => { navigate('/rooms'); scrollTo(0,0); }}
      className='my-16 px-4 py-2 text-ms font-medium border border-gray-300 rounded bg-withe hovr:bg-gray-50transition-all cursor-pointer'>
        View All Destinations
      </button>
    </div>
  );
};

export default FeaturedDestination;
