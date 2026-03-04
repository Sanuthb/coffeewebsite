'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const chars = textRef.current.querySelectorAll('.char');
    
    gsap.fromTo(chars, 
      { opacity: 0.1, y: 10 },
      { 
        opacity: 1, 
        y: 0, 
        stagger: 0.05,
        scrollTrigger: {
          trigger: textRef.current,
          start: 'top 80%',
          end: 'bottom 60%',
          scrub: true,
        }
      }
    );
  }, []);

  const text = "Every cup tells a story. We source the finest beans and craft every brew with precision and passion. From the high altitudes of Ethiopia to the volcanic soils of Colombia, our journey is defined by a relentless pursuit of the perfect roast.";

  return (
    <section className="min-h-screen py-32 px-4 flex items-center justify-center bg-[#0a0a0a]">
      <div className="max-w-4xl mx-auto text-center space-y-12">
        <h2 className="text-sm uppercase tracking-[0.5em] text-primary font-bold">Our Philosophy</h2>
        
        <div ref={textRef} className="text-3xl md:text-5xl font-light leading-snug tracking-tight text-foreground/90">
          {text.split(' ').map((word, i) => (
            <span key={i} className="inline-block mr-3 mb-2">
              {word.split('').map((char, j) => (
                <span key={j} className="char inline-block">{char}</span>
              ))}
            </span>
          ))}
        </div>

        <div className="pt-12">
          <div className="w-16 h-px bg-primary/40 mx-auto" />
        </div>
      </div>
    </section>
  );
}
