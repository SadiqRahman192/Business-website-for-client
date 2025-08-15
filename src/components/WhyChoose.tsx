import React from 'react';
import Counter from './Counter'; // Import the Counter component

const WhyChoose: React.FC = () => {
  return (
    <div className="bg-white py-10 md:py-20 flex items-center justify-center">
      <div className="max-w-screen-xl mx-auto w-full px-5 flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* Left Section: Text Content */}
        <div className="flex-1 text-center lg:text-left mb-8 lg:mb-0">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight">
            Why Choose Xpanzia for Amazon PPC?
          </h2>
          <p className="text-base md:text-lg text-gray-700 mb-6 md:mb-8 leading-relaxed">
            Our unique approach to <span className="font-bold">Amazon PPC</span> ensures that your products stand out in a crowded marketplace. Through data-driven campaigns, we optimize ad spend, increase visibility, and enhance conversion rates, making sure your brand gets the attention it deserves.
          </p>
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-8 md:gap-16 mt-6 md:mt-10">
            <div className="text-center">
              <p className="text-red-600 text-4xl md:text-5xl font-bold">
                <Counter target={308} duration={2000} suffix="%" />
              </p>
              <p className="text-gray-600 text-base md:text-lg">Growth in two months!</p>
            </div>
            <div className="text-center">
              <p className="text-red-600 text-4xl md:text-5xl font-bold">
                <Counter target={1.7} duration={2000} suffix="x" />
              </p>
              <p className="text-gray-600 text-base md:text-lg">User base growth</p>
            </div>
          </div>
        </div>

        {/* Right Section: Image */}
        <div className="flex-1 flex justify-center lg:justify-end">
          {/* Placeholder for the image. You would replace this with an actual image tag */}
          <img src="whyChooseimage.png" alt="Amazon PPC Illustration" className="max-w-full h-auto" />
        </div>
      </div>
    </div>
  );
};

export default WhyChoose;
