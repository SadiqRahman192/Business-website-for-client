import React from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';
import Footer from './Footer';

const ContactUs: React.FC = () => {
  return (
    <>
      {/* Hero Section for Contact Us */}
      <div
        className="min-h-[200px] md:min-h-[300px] flex items-center justify-center py-10 text-white relative overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('/heroSecImage.jpg')`, // Reusing heroSecImage for now
        }}
      >
        <h1 className="text-4xl md:text-5xl font-bold">Contact us</h1>
      </div>

      {/* Get in Touch Section */}
      <div className="bg-white py-10 md:py-20 flex flex-col items-center justify-center">
        <div className="max-w-screen-xl mx-auto w-full px-5 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Get in Touch
          </h2>
          <p className="text-base md:text-lg text-gray-700 mb-10 md:mb-16">
            Let's Get in Touch We're here to help you bring your digital vision to life. Whether you have questions about our services or nt to discuss a project, we're just a message away.
          </p>

          <div className="flex flex-col lg:flex-row justify-center items-start gap-8 md:gap-10">
            {/* Contact Information */}
            <div className="bg-black text-white p-8 md:p-10 rounded-lg shadow-lg w-full lg:w-1/3 text-left">
              <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">Contact Information</h3>
              <ul className="space-y-4 md:space-y-6">
                <li className="flex items-start text-sm md:text-base">
                  <i className="fas fa-map-marker-alt text-red-600 text-lg md:text-xl mr-3 mt-1"></i>
                  <span>12-Shamsabad Near Eid Ghah<br />Chowk Multan</span>
                </li>
                <li className="flex items-center text-sm md:text-base">
                  <i className="fas fa-envelope text-red-600 text-lg md:text-xl mr-3"></i>
                  <span>Info@xpanzia.com</span>
                </li>
                <li className="flex items-center text-sm md:text-base">
                  <i className="fas fa-phone-alt text-red-600 text-lg md:text-xl mr-3"></i>
                  <span>+92308169905</span>
                </li>
                <li className="flex items-center text-sm md:text-base">
                  <i className="fas fa-phone-alt text-red-600 text-lg md:text-xl mr-3"></i>
                  <span>+14698989062</span>
                </li>
              </ul>
              <div className="flex space-x-3 mt-6 md:mt-8">
                <a href="#" className="text-white bg-red-600 rounded-full p-2 w-10 h-10 flex items-center justify-center hover:bg-red-700 text-base">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" className="text-white bg-red-600 rounded-full p-2 w-10 h-10 flex items-center justify-center hover:bg-red-700 text-base">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#" className="text-white bg-red-600 rounded-full p-2 w-10 h-10 flex items-center justify-center hover:bg-red-700 text-base">
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </div>
            </div>

            {/* Leave us a message! Form */}
            <div className="bg-white p-8 md:p-10 rounded-lg shadow-lg w-full lg:w-2/3 text-left border border-gray-200">
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">Leave us a message!</h3>
              <form className="space-y-4 md:space-y-6">
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full p-3 md:p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 text-sm md:text-base"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full p-3 md:p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 text-sm md:text-base"
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  className="w-full p-3 md:p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 text-sm md:text-base"
                />
                <textarea
                  placeholder="Message"
                  rows={6}
                  className="w-full p-3 md:p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 resize-y text-sm md:text-base"
                ></textarea>
                <button type="submit" className="bg-red-600 text-white font-bold px-6 py-3 md:px-8 md:py-4 rounded-md hover:bg-red-700 transition duration-300 w-full text-base md:text-lg">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ContactUs;
