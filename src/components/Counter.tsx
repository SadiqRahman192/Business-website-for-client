import React, { useState, useEffect, useRef } from 'react';

interface CounterProps {
  target: number;
  duration: number; // in milliseconds
  suffix?: string;
}

const Counter: React.FC<CounterProps> = ({ target, duration, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Stop observing once visible
        }
      },
      { threshold: 0.5 } // Trigger when 50% of the component is visible
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start: number | null = null;
    const animate = (currentTime: number) => {
      if (!start) start = currentTime;
      const progress = (currentTime - start) / duration;
      const currentCount = Math.min(progress * target, target);
      setCount(Math.floor(currentCount));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(target); // Ensure final value is exactly the target
      }
    };

    requestAnimationFrame(animate);
  }, [target, duration, isVisible]);

  return <span ref={ref}>{count}{suffix}</span>;
};

export default Counter;
