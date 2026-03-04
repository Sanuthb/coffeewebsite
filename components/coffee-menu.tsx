'use client';

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

const MENU_ITEMS = [
  {
    name: 'Espresso',
    price: '$4.50',
    description: 'Rich and intense, our signature dark roast.',
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=800&auto=format&fit=crop',
    tag: 'Classic',
  },
  {
    name: 'Cappuccino',
    price: '$5.50',
    description: 'Perfect balance of espresso, steamed milk, and foam.',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=800&auto=format&fit=crop',
    tag: 'Popular',
  },
  {
    name: 'Latte',
    price: '$6.00',
    description: 'Smooth and creamy, crafted with silky micro-foam.',
    image: 'https://images.unsplash.com/photo-1593914627602-47096e19acf0?q=80&w=800&auto=format&fit=crop',
    tag: 'Artisan',
  },
  {
    name: 'Cold Brew',
    price: '$6.50',
    description: 'Steeped for 18 hours for maximum smoothness.',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=800&auto=format&fit=crop',
    tag: 'Refreshing',
  },
];

export default function CoffeeMenu() {
  return (
    <section className="py-24 px-4 bg-background relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <Badge variant="outline" className="border-primary/50 text-primary px-4 py-1 rounded-full uppercase tracking-widest text-[10px]">
            Our Selection
          </Badge>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">Curated Brews</h2>
          <p className="text-muted-foreground max-w-xl mx-auto font-light">
            Sourced from the highest altitudes, roasted to perfection.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MENU_ITEMS.map((item, index) => (
            <Card 
              key={index} 
              className="bg-card/50 border-primary/10 hover:border-primary/40 transition-all duration-500 group overflow-hidden"
            >
              <CardHeader className="p-0">
                <div className="relative h-64 w-full overflow-hidden">
                  <Image 
                    src={item.image} 
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-primary/80 backdrop-blur-sm text-white border-none text-[10px] uppercase font-bold">
                      {item.tag}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6 space-y-2">
                <CardTitle className="text-xl tracking-tight translate-y-0 transition-transform">{item.name}</CardTitle>
                <p className="text-sm text-muted-foreground font-light leading-relaxed line-clamp-2 italic">
                  &quot;{item.description}&quot;
                </p>
              </CardContent>
              <CardFooter className="flex justify-between items-center border-t border-primary/5 pt-4 mt-2">
                <span className="text-lg font-bold text-primary">{item.price}</span>
                <button className="text-xs uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
                  Details
                </button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
