import React from 'react';
import Counter from './Counter'; // Import the Counter component

const Welcome: React.FC = () => {
  return (
    <div className="bg-white py-10 md:py-20 flex items-center justify-center">
      <div className="max-w-screen-xl mx-auto w-full px-5 flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* Left Section: Image */}
        <div className="flex-1 flex justify-center lg:justify-start mb-8 lg:mb-0">
          {/* Placeholder for the image. You would replace this with an actual image tag */}
          <img src="/mainimage.png" alt="Welcome Illustration" className="max-w-full h-auto" />
        </div>

        {/* Right Section: Text Content */}
        <div className="flex-1 text-center lg:text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 md:mb-6 leading-tight">
            Welcome to Xpanzia - Your eCommerce Partner in Digital Growth!
          </h2>
          <p className="text-base md:text-lg text-gray-700 mb-6 md:mb-8 leading-relaxed">
            At Xpanzia, we specialize in driving success through tailored <span className="font-bold">eCommerce solutions</span> and cutting-edge <span className="font-bold">digital marketing</span> strategies. Whether you're looking to boost your online store, engage with your audience through <span className="font-bold">social media marketing</span>, or maximize ROI through <span className="font-bold">Facebook and Google ads</span>, we have the expertise to elevate your brand.
          </p>
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-8 md:gap-16 mt-6 md:mt-10">
            <div className="text-center">
              <p className="text-red-600 text-4xl md:text-5xl font-bold">
                <Counter target={300} duration={2000} suffix="+" />
              </p>
              <p className="text-gray-600 text-base md:text-lg">Successful Accounts</p>
            </div>
            <div className="text-center">
              <p className="text-red-600 text-4xl md:text-5xl font-bold">
                <Counter target={5} duration={2000} suffix="+" />
              </p>
              <p className="text-gray-600 text-base md:text-lg">Years of Experience</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
