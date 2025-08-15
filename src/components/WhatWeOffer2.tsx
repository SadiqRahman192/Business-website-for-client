import React from 'react';

const WhatWeOffer2: React.FC = () => {
  return (
    <div className="bg-white py-10 md:py-20 flex items-center justify-center">
      <div className="max-w-screen-xl mx-auto w-full px-5 flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* Left Section: Image */}
        <div className="flex-1 flex justify-center lg:justify-start mb-8 lg:mb-0">
          {/* Placeholder for the image. You would replace this with an actual image tag */}
          <img src="/offerImage.png" alt="What We Offer Illustration" className="max-w-full h-auto" />
        </div>

        {/* Right Section: Text Content */}
        <div className="flex-1 text-center lg:text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight">
            What We Offer at Xpanzia
          </h2>
          <p className="text-base md:text-lg text-gray-700 mb-6 md:mb-8 leading-relaxed">
            At Xpanzia, we provide a comprehensive range of <span className="font-bold">eCommerce</span> and <span className="font-bold">digital marketing services</span> tailored to your business needs:
          </p>
          <ul className="list-disc list-inside text-gray-700 text-base md:text-lg space-y-3 mb-6 md:mb-8">
            <li>
              <span className="font-bold">eCommerce Development & Optimization:</span> From building online stores to improving site performance, we ensure a seamless shopping experience for your customers.
            </li>
            <li>
              <span className="font-bold">Social Media Marketing:</span> Grow your brand's presence on platforms like Facebook, Instagram, and Twitter through creative and engaging campaigns that connect with your audience.
            </li>
            <li>
              <span className="font-bold">Facebook & Google Ads:</span> Our targeted ad campaigns are designed to maximize your ROI by attracting the right customers to your business.
            </li>
            <li>
              <span className="font-bold">Graphic Design:</span> We create eye-catching designs that enhance your brand identity, from logos and social media graphics to website visuals.
            </li>
            <li>
              <span className="font-bold">Amazon PPC Management:</span> Our unique, data-driven Amazon PPC strategies increase your product's visibility and sales, optimizing ad spend and boosting revenue.
            </li>
            <li>
              <span className="font-bold">Digital Marketing Solutions:</span> Whether it's SEO, email marketing, or content creation, our strategies are designed to drive long-term growth for your business.
            </li>
          </ul>
          <p className="text-base md:text-lg text-gray-700 leading-relaxed">
            Let Xpanzia take your business to the next level with tailored solutions that deliver real results!
          </p>
        </div>
      </div>
    </div>
  );
};

export default WhatWeOffer2;
