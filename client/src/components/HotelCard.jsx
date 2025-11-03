import React from 'react';
import { Link } from 'react-router-dom';
import { assets } from "../assets/assets";

const HotelCard = ({ room, index }) => {
  return (
    <Link
      to={'/rooms/' + room._id}
      onClick={() => scrollTo(0, 0)}
      key={room._id}
      className="relative w-full max-w-[320px] shadow-md rounded-lg overflow-hidden bg-white hover:shadow-lg transition-all duration-300"
    >
      {/* 🖼️ Image avec border-radius */}
      <div className="relative">
        <img
          src={room.images[0]}
          alt={room.hotel.name}
          className="w-full h-56 object-cover rounded-t-lg"
        />

        {/* 🏷️ Badge “Best Seller” bien positionné */}
        {index % 2 === 0 && (
          <p className="absolute top-3 left-3 text-xs bg-white/90 text-gray-800 font-medium rounded-full px-3 py-1 shadow-sm backdrop-blur-sm">
            Best Seller
          </p>
        )}
      </div>

      {/* 💬 Infos hôtel */}
      <div className="p-4">
        <div className="flex items-center justify-between">
          <p className="font-playfair text-lg font-semibold text-gray-800">
            {room.hotel.name}
          </p>
          <div className="flex items-center gap-1 text-sm">
            <img src={assets.starIconFilled} alt="star-icon" className="w-4 h-4" />
            <span>4.5</span>
          </div>
        </div>

        <div className="flex items-center gap-1 text-sm mt-1">
          <img src={assets.locationIcon} alt="location-icon" className="w-4 h-4 opacity-80" />
          <span className="text-gray-600">{room.hotel.address}</span>
        </div>

        <div className="flex items-center justify-between mt-4">
          <p className="text-gray-700">
            <span className="font-semibold">${room.pricePerNight}</span> /night
          </p>
          <button className="px-4 py-2 text-sm font-medium border border-gray-300 rounded-md hover:bg-gray-100 transition-all cursor-pointer">
            Book Now
          </button>
        </div>
      </div>
    </Link>
  );
};

export default HotelCard;
