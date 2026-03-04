'use client';

import { Instagram, Twitter, Facebook, ExternalLink } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function Footer() {
  return (
    <footer className="bg-black text-foreground/80 py-20 px-4 border-t border-primary/10">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-16">
        
        {/* Brand/Logo Section */}
        <div className="flex flex-col items-center space-y-4">
          <Badge className="bg-primary/20 text-primary border-none text-[10px] uppercase font-bold px-4 py-1">
            EST. 2026
          </Badge>
          <h1 className="text-4xl font-bold tracking-[0.2em] uppercase text-foreground">
            ASHE <span className="text-primary font-black">&</span> BEAN
          </h1>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full text-center md:text-left">
          
          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-primary">Contact</h4>
            <div className="space-y-1 text-sm font-light">
              <p>contact@ashe-bean.com</p>
              <p>+1 (555) 234-5678</p>
              <p>123 Coffee Lane, Brewville, NY 10001</p>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-primary">Hours</h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm font-light max-w-[200px] mx-auto md:mx-0">
              <span className="text-muted-foreground">Mon - Fri</span>
              <span>7am - 8pm</span>
              <span className="text-muted-foreground">Saturday</span>
              <span>8am - 9pm</span>
              <span className="text-muted-foreground">Sunday</span>
              <span>9am - 6pm</span>
            </div>
          </div>

          {/* Socials */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-primary">Follow Us</h4>
            <div className="flex justify-center md:justify-start gap-6">
              <Instagram className="w-5 h-5 hover:text-primary transition-colors cursor-pointer" />
              <Twitter className="w-5 h-5 hover:text-primary transition-colors cursor-pointer" />
              <Facebook className="w-5 h-5 hover:text-primary transition-colors cursor-pointer" />
            </div>
            <div className="pt-4 flex items-center justify-center md:justify-start gap-2 text-[10px] uppercase tracking-widest text-muted-foreground">
              Newsletter <ExternalLink className="w-3 h-3" />
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="w-full flex justify-center pt-10 border-t border-primary/5">
          <p className="text-[10px] uppercase tracking-[0.3em] font-light text-muted-foreground">
            © 2026 ASHE & BEAN COFFEE ROASTERS. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
}
