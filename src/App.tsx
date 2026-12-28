import { useEffect } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PharmacyInfo } from './components/PharmacyInfo';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { WhyChooseUs } from './components/WhyChooseUs';
import { pharmacyConfig } from './data/pharmacyConfig';

export function App() {
  // Mirror central config theme colors onto CSS custom properties
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--brand-navy', pharmacyConfig.theme.navy);
    root.style.setProperty('--brand-navy-dark', pharmacyConfig.theme.navyDark);
    root.style.setProperty('--brand-teal', pharmacyConfig.theme.teal);
    root.style.setProperty('--brand-teal-hover', pharmacyConfig.theme.tealHover);
    root.style.setProperty('--brand-teal-tint', pharmacyConfig.theme.tealTint);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#334155]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#0B1F3A] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <Services />
        <About />
        <WhyChooseUs />
        <PharmacyInfo />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
