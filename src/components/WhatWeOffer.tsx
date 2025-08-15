import React, { useRef, useState, useEffect } from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css'; // Assuming Font Awesome is used for arrows

const WhatWeOffer: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const totalCards = 6; // Based on the number of cards currently in the component

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const cardElement = scrollContainerRef.current.querySelector('.testimonial-card-wrapper') as HTMLElement;
      if (!cardElement) return;

      const cardWidth = cardElement.offsetWidth + (parseInt(getComputedStyle(cardElement).marginRight) || 0) + (parseInt(getComputedStyle(cardElement).marginLeft) || 0); // Get actual card width including padding/margin
      let newIndex = activeIndex;

      if (direction === 'left') {
        newIndex = Math.max(activeIndex - 1, 0);
      } else {
        newIndex = Math.min(activeIndex + 1, totalCards - 1);
      }
      
      scrollContainerRef.current.scrollTo({
        left: newIndex * cardWidth,
        behavior: 'smooth'
      });
      setActiveIndex(newIndex);
    }
  };

  const scrollToCard = (index: number) => {
    if (scrollContainerRef.current) {
      const cardElement = scrollContainerRef.current.querySelector('.testimonial-card-wrapper') as HTMLElement;
      if (!cardElement) return;
      const cardWidth = cardElement.offsetWidth + (parseInt(getComputedStyle(cardElement).marginRight) || 0) + (parseInt(getComputedStyle(cardElement).marginLeft) || 0);

      scrollContainerRef.current.scrollTo({
        left: index * cardWidth,
        behavior: 'smooth'
      });
      setActiveIndex(index);
    }
  };

  // Update activeIndex on manual scroll
  useEffect(() => {
    const handleScroll = () => {
      if (scrollContainerRef.current) {
        const scrollLeft = scrollContainerRef.current.scrollLeft;
        const cardElement = scrollContainerRef.current.querySelector('.testimonial-card-wrapper') as HTMLElement;
        if (!cardElement) return;
        const cardWidth = cardElement.offsetWidth + (parseInt(getComputedStyle(cardElement).marginRight) || 0) + (parseInt(getComputedStyle(cardElement).marginLeft) || 0);
        
        const newIndex = Math.round(scrollLeft / cardWidth);
        setActiveIndex(newIndex);
      }
    };

    const currentRef = scrollContainerRef.current;
    if (currentRef) {
      currentRef.addEventListener('scroll', handleScroll);
    }

    return () => {
      if (currentRef) {
        currentRef.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);


  return (
    <div className="bg-black py-20 flex flex-col items-center justify-center text-white">
      <div className="max-w-screen-xl mx-auto w-full px-5 text-center">
        <h2 className="text-4xl font-bold mb-4">
          What do we offer?
        </h2>
        <p className="text-gray-400 text-lg mb-16">
          Lorem ipsum is simply dummy text of the printing and typesetting industry.
        </p>

        <div className="relative flex items-center justify-center">
          {/* Left Arrow */}
          <button
            onClick={() => scroll('left')}
            className="absolute right-310 z-10 p-3 bg-opacity-50 rounded-full text-white text-2xl hover:bg-opacity-75 focus:outline-none hidden lg:block"
          >
            <i className="fas fa-chevron-left"></i>
          </button>

          {/* Testimonial Cards Container */}
          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 no-scrollbar items-stretch"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {/* Card 1 */}
            <div className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3 snap-center p-4 testimonial-card-wrapper">
              <div className="bg-white rounded-lg shadow-lg p-8 text-black text-left relative h-full flex flex-col">
                <span className="absolute top-4 right-4 text-red-500 text-5xl font-bold">”</span>
                <p className="font-bold text-lg mb-2">zenboumedia</p>
                <div className="flex text-black mb-4">
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                </div>
                <p className="text-gray-700 leading-relaxed flex-grow">
                  This was a great experience, the marketing plan was comprehensive and provided the full broad view that a founder needs. No online marketer or digital marketing expert would be able to match how comprehensive this plan is. This is a great detailed roadmap, you can tell that Josh has plenty of experience and knows what he's talking about.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3 snap-center p-4 testimonial-card-wrapper">
              <div className="bg-white rounded-lg shadow-lg p-8 text-black text-left relative h-full flex flex-col">
                <span className="absolute top-4 right-4 text-red-500 text-5xl font-bold">”</span>
                <p className="font-bold text-lg mb-2">photographyeb</p>
                <div className="flex text-black mb-4">
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                </div>
                <p className="text-gray-700 leading-relaxed flex-grow">
                  The delivery was incredibly thorough and will be a plan that my team and I will be able to work off of for years. Even just have data on projected conversion rates of different channels is huge for us. Fantastic work! Highly recommended.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3 snap-center p-4 testimonial-card-wrapper">
              <div className="bg-white rounded-lg shadow-lg p-8 text-black text-left relative h-full flex flex-col">
                <span className="absolute top-4 right-4 text-red-500 text-5xl font-bold">”</span>
                <p className="font-bold text-lg mb-2">zateojoy</p>
                <div className="flex text-black mb-4">
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                </div>
                <p className="text-gray-700 leading-relaxed flex-grow">
                  Xpanzia wrote my company a very in depth and comprehensive marketing plan. I didn't realize the money I was wasting until I read his plan. Its a long read and worth every minute to just sit down and read through how he outlines best practices and focus on where to use your marketing plan. In short, his plan was amazing and I highly recommend his plan when it comes to re-evaluating your marketing plan. I am eager to see how the plan works after its implemented.
                </p>
              </div>
            </div>

            {/* Additional Cards for sliding functionality */}
            <div className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3 snap-center p-4 testimonial-card-wrapper">
              <div className="bg-white rounded-lg shadow-lg p-8 text-black text-left relative h-full flex flex-col">
                <span className="absolute top-4 right-4 text-red-500 text-5xl font-bold">”</span>
                <p className="font-bold text-lg mb-2">Client A</p>
                <div className="flex text-black mb-4">
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star-half-alt"></i>
                </div>
                <p className="text-gray-700 leading-relaxed flex-grow">
                  "Outstanding results! Xpanzia truly understands digital marketing. Our online presence has never been stronger, and we've seen a significant increase in conversions since partnering with them."
                </p>
              </div>
            </div>

            <div className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3 snap-center p-4 testimonial-card-wrapper">
              <div className="bg-white rounded-lg shadow-lg p-8 text-black text-left relative h-full flex flex-col">
                <span className="absolute top-4 right-4 text-red-500 text-5xl font-bold">”</span>
                <p className="font-bold text-lg mb-2">Client B</p>
                <div className="flex text-black mb-4">
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="far fa-star"></i>
                </div>
                <p className="text-gray-700 leading-relaxed flex-grow">
                  "The team at Xpanzia is incredibly professional and knowledgeable. They transformed our e-commerce site, making it more user-friendly and visually appealing. Highly recommend their services!"
                </p>
              </div>
            </div>

            <div className="flex-shrink-0 w-full md:w-1/2 lg:w-1/3 snap-center p-4 testimonial-card-wrapper">
              <div className="bg-white rounded-lg shadow-lg p-8 text-black text-left relative h-full flex flex-col">
                <span className="absolute top-4 right-4 text-red-500 text-5xl font-bold">”</span>
                <p className="font-bold text-lg mb-2">Client C</p>
                <div className="flex text-black mb-4">
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                </div>
                <p className="text-gray-700 leading-relaxed flex-grow">
                  "From graphic design to social media campaigns, Xpanzia delivered beyond our expectations. Their creative solutions have significantly boosted our brand's visibility and engagement."
                </p>
              </div>
            </div>
          </div>

          {/* Right Arrow */}
          <button
            onClick={() => scroll('right')}
            className="absolute  left-310 z-10 p-3 bg-opacity-50 rounded-full text-white text-2xl hover:bg-opacity-75 focus:outline-none hidden lg:block"
          >
            <i className="fas fa-chevron-right"></i>
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center mt-8 space-x-3">
          {Array.from({ length: totalCards }).map((_, index) => (
            <span
              key={index}
              className={`block w-3 h-3 rounded-full cursor-pointer ${
                index === activeIndex ? 'bg-red-500' : 'bg-gray-600'
              }`}
              onClick={() => scrollToCard(index)}
            ></span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhatWeOffer;
