import SmoothScroll from '@/components/smooth-scroll';
import HeroSection from '@/components/hero-section';
import ScrollAnimationSection from '@/components/scroll-animation-section';
import CoffeeMenu from '@/components/coffee-menu';
import AboutSection from '@/components/about-section';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <SmoothScroll>
      <main className="relative bg-background text-foreground transition-colors duration-500">
        <HeroSection />
        <ScrollAnimationSection />
        <div className="relative z-30">
          <CoffeeMenu />
          <AboutSection />
          <Footer />
        </div>
      </main>
    </SmoothScroll>
  );
}