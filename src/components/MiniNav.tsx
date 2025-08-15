import React from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';

const MiniNav: React.FC = () => {
  return (
    <div className="bg-black text-white py-2 flex justify-center items-center text-sm">
      <div className="max-w-screen-xl mx-auto w-full px-5 flex flex-col sm:flex-row justify-between items-center">
        <div className="flex sm:flex-row items-center mb-2 sm:mb-0">
          <span className="mr-0 sm:mr-4 mb-1 sm:mb-0 text-xs sm:text-sm">
            <i className="fas fa-phone-alt text-red-500 mr-1"></i>
            +92308169905
          </span>
          <span className="text-xs sm:text-sm">
            <i className="fas fa-envelope text-red-500 mr-1"></i>
            Info@xpanzia.com
          </span>
        </div>
        <div className="flex items-center mt-2 sm:mt-0 hidden md:block">
          <a href="#" className="text-white no-underline ml-2">
            <i className="fab fa-facebook-f bg-red-500 rounded-full p-1 w-5 h-5 flex justify-center items-center"></i>
          </a>
          <a href="#" className="text-white no-underline ml-2">
            <i className="fab fa-instagram bg-red-500 rounded-full p-1 w-5 h-5 flex justify-center items-center"></i>
          </a>
          <a href="#" className="text-white no-underline ml-2">
            <i className="fab fa-linkedin-in bg-red-500 rounded-full p-1 w-5 h-5 flex justify-center items-center"></i>
          </a>
        </div>
      </div>
    </div>
  );
};

export default MiniNav;
