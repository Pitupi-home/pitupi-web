import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Hero } from '../components/sections/Hero';
import { ValueProposition } from '../components/sections/ValueProposition';
import { HowItWorks } from '../components/sections/HowItWorks';
import { Features } from '../components/sections/Features';
import { FAQ } from '../components/sections/FAQ';
import { PreFooterCTA } from '../components/sections/PreFooterCTA';

export function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      // Small timeout to ensure elements are rendered
      setTimeout(() => {
        const id = location.hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location]);

  return (
    <main className="bg-white">
      <Hero />
      <div className="relative w-full z-0">
        <ValueProposition />
        <HowItWorks />
      </div>
      <Features />
      <FAQ />
      <PreFooterCTA />
    </main>
  );
}
