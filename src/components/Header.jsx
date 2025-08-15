import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavLinkClick = (path) => {
    navigate(path);
    setIsMenuOpen(false); // Close menu on navigation
  };

  const handleContactClick = () => {
    navigate('/contact');
    setIsMenuOpen(false); // Close menu on navigation
  };

  const handleLogoClick = () => {
    navigate('/');
    setIsMenuOpen(false); // Close menu on navigation
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="bg-white shadow-md py-4 flex justify-center items-center border-b border-gray-200 relative z-30">
      <div className="max-w-screen-xl mx-auto w-full px-5 flex justify-between items-center">
        <div className="flex items-center cursor-pointer" onClick={handleLogoClick}>
          <img src="/Xpanzia_logo.png" alt="Xpanzia Logo" className="h-16 mr-4" />
        </div>

        {/* Hamburger menu icon for small screens */}
        <div className="lg:hidden">
          <button onClick={toggleMenu} className="text-gray-800 focus:outline-none">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>

        {/* Navigation for large screens and mobile menu */}
        <nav className={`lg:flex ${isMenuOpen ? 'block absolute top-full left-0 w-full bg-white shadow-lg py-4 z-20 px-5' : 'hidden'}`}>
          <ul className={`flex flex-col lg:flex-row space-y-4 lg:space-y-0 lg:space-x-8 items-center ${isMenuOpen ? 'w-full' : ''}`}>
            <li><a href="/#home" className="text-red-600 font-bold uppercase text-lg block py-2 lg:py-0" onClick={() => handleNavLinkClick('/#home')}>HOME</a></li>
            <li><a href="/#about-us" className="text-black font-bold uppercase text-lg hover:text-red-600 block py-2 lg:py-0" onClick={() => handleNavLinkClick('/#about-us')}>ABOUT US</a></li>
            <li className="relative group">
              <a href="/#our-services" className="text-black font-bold uppercase text-lg hover:text-red-600 flex items-center block py-2 lg:py-0" onClick={() => handleNavLinkClick('/#our-services')}>OUR SERVICES </a>
            </li>
            <li><button className="bg-red-600 text-white font-bold uppercase px-6 py-3 rounded-md hover:bg-red-700 transition duration-300 w-full lg:w-auto" onClick={handleContactClick}>CONTACT US</button></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
