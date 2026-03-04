'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    
    tl.fromTo(titleRef.current, 
      { opacity: 0, y: 50 }, 
      { opacity: 1, y: 0, duration: 1.5, delay: 0.5 }
    ).fromTo(subtextRef.current, 
      { opacity: 0, y: 20 }, 
      { opacity: 1, y: 0, duration: 1 }, 
      '-=1'
    );
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/50 z-0" />
      
      <div className="relative z-10 space-y-6">
        <h1 
          ref={titleRef}
          className="text-6xl md:text-8xl font-bold tracking-tighter text-foreground"
        >
          From Bean <span className="text-primary">to Brew</span>
        </h1>
        <p 
          ref={subtextRef}
          className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto font-light tracking-wide"
        >
          Experience the journey of handcrafted coffee.
        </p>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-1 h-12 rounded-full bg-primary/30 flex items-start justify-center p-1">
          <div className="w-1 h-3 bg-primary rounded-full" />
        </div>
      </div>
    </section>
  );
}
