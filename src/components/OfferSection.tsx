import React from 'react';

const OfferSection: React.FC = () => {
  return (
    <div className="bg-gray-100 py-10 md:py-20 flex flex-col items-center justify-center">
      <div className="max-w-screen-xl mx-auto w-full px-5 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          What do we offer?
        </h2>
        <p className="text-base md:text-lg text-gray-700 mb-10 md:mb-16">
          Highlight the key benefits of each service and how they can help businesses thrive in the US market.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Card 1: eCommerce Solutions */}
          <div className="bg-white rounded-lg shadow-md p-6 md:p-8 flex flex-col items-center text-center">
            {/* Placeholder for icon */}
            <img src="/ser1.png" alt="eCommerce Solutions Icon" className="h-24 w-24 md:h-44 md:w-40 mb-4 md:mb-6" />
            <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">eCommerce Solutions</h3>
            <p className="text-sm md:text-base text-gray-600">
              End-to-end support for your online store, from setup to optimization.
            </p>
          </div>

          {/* Card 2: Social Media Marketing */}
          <div className="bg-white rounded-lg shadow-md p-6 md:p-8 flex flex-col items-center text-center">
            {/* Placeholder for icon */}
            <img src="/ser2.png" alt="Social Media Marketing Icon" className="h-24 w-24 md:h-44 md:w-40 mb-4 md:mb-6" />
            <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">Social Media Marketing</h3>
            <p className="text-sm md:text-base text-gray-600">
              Engage, inspire, and grow your audience across all social platforms.
            </p>
          </div>

          {/* Card 3: Facebook & Google Ads */}
          <div className="bg-white rounded-lg shadow-md p-6 md:p-8 flex flex-col items-center text-center">
            {/* Placeholder for icon */}
            <img src="/ser3.png" alt="Facebook & Google Ads Icon" className="h-24 w-24 md:h-44 md:w-40 mb-4 md:mb-6" />
            <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">Facebook & Google Ads</h3>
            <p className="text-sm md:text-base text-gray-600">
              Drive targeted traffic and boost conversions with precision ads.
            </p>
          </div>

          {/* Card 4: Graphic Design */}
          <div className="bg-white rounded-lg shadow-md p-6 md:p-8 flex flex-col items-center text-center">
            {/* Placeholder for icon */}
            <img src="/ser4.png" alt="Graphic Design Icon" className="h-24 w-24 md:h-44 md:w-40 mb-4 md:mb-6" />
            <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">Graphic Design</h3>
            <p className="text-sm md:text-base text-gray-600">
              Stand out with visually stunning and brand-aligned designs.
            </p>
          </div>

          {/* Card 5: Digital Marketing */}
          <div className="bg-white rounded-lg shadow-md p-6 md:p-8 flex flex-col items-center text-center">
            {/* Placeholder for icon */}
            <img src="/ser5.png" alt="Digital Marketing Icon" className="h-24 w-24 md:h-44 md:w-40 mb-4 md:mb-6" />
            <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">Digital Marketing</h3>
            <p className="text-sm md:text-base text-gray-600">
              Customized strategies to ensure long-term business growth.
            </p>
          </div>

          {/* Card 6: Web Design */}
          <div className="bg-white rounded-lg shadow-md p-6 md:p-8 flex flex-col items-center text-center">
            {/* Placeholder for icon */}
            <img src="/ser6.png" alt="Web Design Icon" className="h-24 w-24 md:h-44 md:w-40 mb-4 md:mb-6" />
            <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2">Web Design</h3>
            <p className="text-sm md:text-base text-gray-600">
              We build SEO-optimized, high-conversion websites on Shopify and WordPress.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfferSection;
