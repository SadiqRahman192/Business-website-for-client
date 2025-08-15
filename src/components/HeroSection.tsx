import React from 'react';
import { useNavigate } from 'react-router-dom';

const HeroSection: React.FC = () => {
    const navigate = useNavigate();
  
    const handleContactClick = () => {
      navigate('/contact');
    };
  return (
    <div
      className="min-h-[600px] flex items-center justify-center py-10 text-white relative overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('/heroSecImage.jpg')`,
      }}
    >
      <div className="max-w-screen-xl mx-auto w-full px-5 flex flex-col lg:flex-row justify-between items-center gap-10 flex-wrap">
        {/* Left Section: Text and Buttons */}
        <div className="flex-1 min-w-[300px] max-w-[600px] text-center lg:text-left">
          <h1 className="text-4xl md:text-5xl font-bold mb-5 leading-tight">
            Xpanzia: Your Digital Growth Catalyst in the USA
          </h1>
          <p className="text-base md:text-lg mb-8 leading-relaxed">
            Elevate your online presence with expert e-commerce, graphic design, web design, social media marketing, and digital marketing services.
          </p>
          <div className="flex flex-col gap-4 items-center sm:items-start"> {/* Removed sm:flex-row and lg:justify-start from this div */}
            <button onClick={handleContactClick} className="bg-red-500 text-white px-6 py-3 md:px-8 md:py-4 border-none rounded-md text-base md:text-lg font-bold cursor-pointer hover:bg-red-600 transition duration-300 w-full sm:w-auto">
              Let's Grow Your Business Together
            </button>
            <div className="flex justify-center sm:justify-start gap-4 mt-4"> {/* Added mt-4 to create space */}
              <button className="bg-red-500 text-white px-4 py-2 md:px-5 md:py-3 border-none rounded-md text-sm md:text-base cursor-pointer hover:bg-red-600 transition duration-300" onClick={() => window.open('https://www.upwork.com', '_blank')}>
                Upwork
              </button>
              <button className="bg-red-500 text-white px-4 py-2 md:px-5 md:py-3 border-none rounded-md text-sm md:text-base cursor-pointer hover:bg-red-600 transition duration-300" onClick={() => window.open('https://www.fiverr.com', '_blank')}>
                Fiverr
              </button>
            </div>
          </div>
        </div>

        {/* Right Section: Form */}
        <div className="bg-white rounded-lg p-8 md:p-10 shadow-lg flex-1 min-w-[300px] max-w-[450px] text-black w-full">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 md:mb-8 text-center lg:text-left">
            Unlock Your Growth Potential
          </h2>
          <form>
            <input
              type="text"
              placeholder="Name"
              className="w-full p-3 md:p-4 mb-4 md:mb-5 border-none rounded-md bg-gray-100 text-sm md:text-base"
            />
            <input
              type="email"
              placeholder="Email address"
              className="w-full p-3 md:p-4 mb-4 md:mb-5 border-none rounded-md bg-gray-100 text-sm md:text-base"
            />
            <input
              type="text"
              placeholder="Social Links"
              className="w-full p-3 md:p-4 mb-6 md:mb-8 border-none rounded-md bg-gray-100 text-sm md:text-base"
            />
            <button type="submit" className="bg-red-500 text-white p-3 md:p-4 border-none rounded-md text-lg md:text-xl font-bold cursor-pointer w-full hover:bg-red-600 transition duration-300">
              Get Free Consultation
            </button>
          </form>
          <p className="text-xs md:text-sm text-gray-600 mt-4 md:mt-5 text-center">
            We'll never share your details with third parties. We won't spam you
          </p>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
