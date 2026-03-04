'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 240;

export default function ScrollAnimationSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      const frameIndex = i.toString().padStart(3, '0');
      img.src = `/coffeeimages/ezgif-frame-${frameIndex}.jpg`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          setImages(loadedImages);
          setIsLoading(false);
        }
      };
      loadedImages.push(img);
    }
  }, []);

  // GSAP Animation
  useEffect(() => {
    if (isLoading || images.length === 0 || !canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      renderFrame(0);
    };

    const renderFrame = (index: number) => {
      const img = images[Math.floor(index)];
      if (!img) return;

      const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
      const x = (canvas.width - img.width * scale) / 2;
      const y = (canvas.height - img.height * scale) / 2;

      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(img, x, y, img.width * scale, img.height * scale);
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    const playhead = { frame: 0 };

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '+=400%', // Scroll distance
        scrub: 1,
        pin: true,
        // markers: true, // For debugging
      }
    });

    tl.to(playhead, {
      frame: FRAME_COUNT - 1,
      snap: 'frame',
      ease: 'none',
      onUpdate: () => renderFrame(playhead.frame),
    });

    // Text animations based on scroll progress
    const texts = [
      { start: 0.1, end: 0.25, content: 'Selection' },
      { start: 0.35, end: 0.5, content: 'Grinding' },
      { start: 0.6, end: 0.75, content: 'Extraction' },
      { start: 0.85, end: 1, content: 'Enjoy' },
    ];

    texts.forEach((text, i) => {
      tl.fromTo(`.step-text-${i}`, 
        { opacity: 0, y: 20 }, 
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.2,
          scrollTrigger: {
            trigger: containerRef.current,
            start: `${text.start * 100}% top`,
            end: `${text.end * 100}% top`,
            scrub: true,
          }
        }
      ).to(`.step-text-${i}`, {
        opacity: 0,
        y: -10,
        duration: 0.2,
        scrollTrigger: {
          trigger: containerRef.current,
          start: `${text.end * 100}% top`,
          end: `${(text.end + 0.1) * 100}% top`,
          scrub: true,
        }
      });
    });

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [isLoading, images]);

  return (
    <div ref={containerRef} className="relative w-full h-screen bg-background overflow-hidden">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center z-50 bg-background">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      )}
      
      <canvas 
        ref={canvasRef} 
        className="block w-full h-full object-cover grayscale-[0.2] contrast-[1.1] brightness-[0.9]" 
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none">
        <div className="relative text-center w-full max-w-4xl px-4">
          <h2 className="step-text-0 opacity-0 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl md:text-7xl font-bold tracking-widest uppercase">
            Pure Selection
          </h2>
          <h2 className="step-text-1 opacity-0 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl md:text-7xl font-bold tracking-widest uppercase">
            Masterful Grind
          </h2>
          <h2 className="step-text-2 opacity-0 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl md:text-7xl font-bold tracking-widest uppercase">
            Golden Extraction
          </h2>
          <h2 className="step-text-3 opacity-0 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl md:text-7xl font-bold tracking-widest uppercase">
            The Perfect Cup
          </h2>
        </div>
      </div>

      <div className="absolute left-10 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col gap-8 opacity-40">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-4 group">
            <div className="w-px h-10 bg-primary/30" />
            <span className="text-xs uppercase tracking-[0.3em] vertical-text">Step 0{i + 1}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
