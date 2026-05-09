'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';

const BeforeAfter = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = (event) => {
    if (!isDragging) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = event.type.includes('touch') 
      ? event.touches[0].clientX - rect.left 
      : event.clientX - rect.left;
    
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  useEffect(() => {
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchend', handleMouseUp);
    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, []);

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-dark mb-4">The Transformation</h2>
          <p className="text-brand-muted max-w-2xl mx-auto">
            Experience the difference. Drag the slider to see how we transform outdated spaces into modern sanctuaries.
          </p>
        </div>

        <div 
          ref={containerRef}
          className="relative w-full max-w-4xl mx-auto aspect-video rounded-2xl overflow-hidden shadow-2xl cursor-col-resize select-none"
          onMouseMove={handleMove}
          onTouchMove={handleMove}
          onMouseDown={handleMouseDown}
          onTouchStart={handleMouseDown}
        >
          {/* After Image (Background) */}
          <div className="absolute inset-0">
            <Image
              src="/assets/52649106-8A08-485C-BBFB-C062C5C2FD0E.jpeg"
              alt="After renovation"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute bottom-4 right-4 bg-brand-green text-brand-dark px-4 py-1 rounded-full text-sm font-bold shadow-lg">
              AFTER
            </div>
          </div>

          {/* Before Image (Foreground with Clip Path) */}
          <div 
            className="absolute inset-0 z-10"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            <Image
              src="/assets/81DDB847-BFFC-4D1E-981B-5AC355D413FF.jpeg"
              alt="Before renovation"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute bottom-4 left-4 bg-brand-dark text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg">
              BEFORE
            </div>
          </div>

          {/* Slider Handle */}
          <div 
            className="absolute top-0 bottom-0 z-20 w-1 bg-white cursor-col-resize transition-shadow duration-300"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center border-4 border-brand-green hover:scale-110 transition-transform">
              <div className="flex gap-1">
                <div className="w-1 h-4 bg-brand-dark/20 rounded-full"></div>
                <div className="w-1 h-4 bg-brand-dark/20 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;
