import React from 'react';
import Title from './Title';
import { assets, exclusiveOffers } from '../assets/assets';

const ExclusiveOffers = () => {
  return (
    <div className="flex flex-col items-center px-6 md:px-16 lg:px-24 xl:px-32 pt-20 pb-30">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-center justify-between w-full mb-8">
        <Title
          align="left"
          title="Exclusive Offers"
          subTiltle="Take advantage of our limited-item offers and special packages to enhance your stay and create unforgettable memories."
        />
        <button className="flex items-center gap-2 text-grey-600 font-medium hover:underline group">
          View All Offers
          <img
            src={assets.arrowIcon}
            alt="arrow-icon"
            className="w-4 h-4 group-hover:translate-x-1 transition-all"
          />
        </button>
      </div>

      {/* Offers List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
        {exclusiveOffers.map((item) => (
          <div
            key={item._id}
            className="group relative flex flex-col items-start justify-between gap-2 pt-12 px-4 rounded-xl text-white bg-no-repeat bg-cover bg-center"
            style={{ backgroundImage: `url(${item.image})` }}
          >
            {/* Overlay for better readability */}
            <div className="absolute inset-0 bg-black/30 rounded-xl"></div>

            {/* Price Badge */}
            <p className="px-3 py-1 absolute top-4 left-4 text-xs bg-white text-gray-800 font-medium rounded-full z-10">
              {item.priceOff}% OFF
            </p>

            {/* Offer Details */}
            <div className="relative z-10">
              <p className="text-2xl font-medium font-playfair">{item.title}</p>
              <p className="text-sm mt-1">{item.description}</p>
              <p className="text-xs text-white/70 mt-3">Expires: {item.expiryDate}</p>
            </div>

            {/* View Offer Button */}
            <button className="mt-4 flex items-center gap-2 text-white font-medium hover:underline group relative z-10">
              View Offer
              <img
                src={assets.arrowIcon}
                alt="arrow-icon"
                className="w-3 h-3 inline-block ml-1 group-hover:translate-x-1 transition-all invert brightness-0"
              />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExclusiveOffers;
