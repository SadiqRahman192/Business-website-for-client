import React from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { useNavigate } from 'react-router-dom';

const Footer: React.FC = () => {
  const navigate = useNavigate();
  const handlelinkToContactUs = () => {
    navigate('/contact');
  };

  const handleLogoClick = () => {
    navigate('/');
  };
  
  return (
    <>
      {/* Top Call to Action Section */}
      <div className="bg-red-600 py-10 md:py-16 flex flex-col md:flex-row items-center justify-center text-white text-center md:text-left px-5">
        <div className="max-w-screen-xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8">
          <h2 className="text-3xl md:text-4xl font-bold leading-tight">
            Ready to get started? It's fast, free<br className="hidden md:block" />and very easy!
          </h2>
          <button onClick={handlelinkToContactUs} className="bg-black text-white font-bold px-6 py-3 md:px-8 md:py-4 rounded-md hover:bg-gray-800 transition duration-300 text-base md:text-lg">
            Get Free Consultation
          </button>
        </div>
      </div>

      {/* Main Footer Content */}
      <footer className="bg-white py-10 md:py-16 text-gray-700">
        <div className="max-w-screen-xl mx-auto w-full px-5 flex flex-wrap justify-between gap-8 md:gap-10">
          {/* Logo Section */}
          <div className="flex items-center cursor-pointer" onClick={handleLogoClick}>
            <img src="/Xpanzia_logo.png" alt="Xpanzia Logo" className="h-16 mr-4" />
          </div>

          {/* Quick Links */}
          <div className="w-full sm:w-1/2 md:w-auto text-center sm:text-left">
            <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4 md:mb-6">Quick Links</h3>
            <ul className="space-y-2 md:space-y-3 text-sm md:text-base">
              <li><a href="#home" className="hover:text-red-600">Home</a></li>
              <li><a href="#about-us" className="hover:text-red-600">About us</a></li>
              <li><a href="#our-services" className="hover:text-red-600">Our Services</a></li>
              <li><a onClick={handlelinkToContactUs} className="hover:text-red-600">Contact us</a></li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="w-full sm:w-1/2 md:w-auto text-center sm:text-left">
            <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4 md:mb-6">Contact Information</h3>
            <ul className="space-y-2 md:space-y-3 text-sm md:text-base">
              <li className="flex items-start justify-center sm:justify-start">
                <i className="fas fa-map-marker-alt text-red-600 text-base md:text-xl mr-2 md:mr-3 mt-1"></i>
                <span>12-Shamsabad Near Eid Ghah<br />Chowk Multan</span>
              </li>
              <li className="flex items-center justify-center sm:justify-start">
                <i className="fas fa-envelope text-red-600 text-base md:text-xl mr-2 md:mr-3"></i>
                <span>Info@xpanzia.com</span>
              </li>
              <li className="flex items-center justify-center sm:justify-start">
                <i className="fas fa-phone-alt text-red-600 text-base md:text-xl mr-2 md:mr-3"></i>
                <span>+92308169905</span>
              </li>
              <li className="flex items-center justify-center sm:justify-start">
                <i className="fas fa-phone-alt text-red-600 text-base md:text-xl mr-2 md:mr-3"></i>
                <span>+14698989062</span>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div className="w-full md:w-auto text-center sm:text-left">
            <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-4 md:mb-6">Follow us</h3>
            <div className="flex justify-center sm:justify-start space-x-3">
              <a href="/#home" className="text-white bg-red-600 rounded-full p-2 w-8 h-8 md:w-10 md:h-10 flex items-center justify-center hover:bg-red-700 text-sm md:text-lg">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="/#about-us" className="text-white bg-red-600 rounded-full p-2 w-8 h-8 md:w-10 md:h-10 flex items-center justify-center hover:bg-red-700 text-sm md:text-lg">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="/#our-services" className="text-white bg-red-600 rounded-full p-2 w-8 h-8 md:w-10 md:h-10 flex items-center justify-center hover:bg-red-700 text-sm md:text-lg">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Copyright Section */}
      <div className="bg-gray-100 py-3 md:py-4 text-center text-gray-600 text-xs md:text-sm border-t border-gray-200">
        <p>© Copyright 2025 Xpanzia. All Rights Reserved.</p>
      </div>

      {/* WhatsApp Chat Button */}
      <a href="https://wa.me/923700430008" target="_blank" rel="noopener noreferrer" className="fixed bottom-4 right-4 md:bottom-8 md:right-8 bg-green-500 text-white rounded-full p-3 md:p-4 shadow-lg hover:bg-green-600 transition duration-300 flex items-center justify-center z-50 text-base md:text-3xl">
        <i className="fab fa-whatsapp"></i>
        <span className="ml-2 md:ml-3 hidden md:block text-sm md:text-base">Need Help? Chat with us</span>
      </a>
    </>
  );
};

export default Footer;
