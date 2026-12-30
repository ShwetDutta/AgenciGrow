import React, { useEffect, useLayoutEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import SelectedWork from './components/SelectedWork';
import Capabilities from './components/Capabilities';
import Approach from './components/Approach';
import About from './components/About';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CalendlyModal from './components/CalendlyModal';
import Preloader from './components/Preloader';

const App: React.FC = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  // Reveal #root only after React has committed and replaced prerendered HTML
  useLayoutEffect(() => {
    document.documentElement.classList.remove('js-boot');
  }, []);

  useEffect(() => {
    const handleOpenModal = () => setIsBookingOpen(true);
    window.addEventListener('open-booking-modal', handleOpenModal);
    return () => window.removeEventListener('open-booking-modal', handleOpenModal);
  }, []);

  return (
    <div className="min-h-screen w-full bg-canvas text-ivory flex flex-col relative">
      <Preloader />

      {/* Subtle architectural film grain carried across the entire site */}
      <div className="grain-overlay" aria-hidden="true" />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:bg-ivory focus:text-canvas focus:px-4 focus:py-2.5 focus:rounded-[2px] focus:text-xs"
      >
        Skip to content
      </a>

      <Navbar onOpenBooking={() => setIsBookingOpen(true)} />

      <main id="main-content" className="flex-1 w-full">
        <Hero onOpenBooking={() => setIsBookingOpen(true)} />
        <Philosophy />
        <SelectedWork />
        <Capabilities />
        <Approach />
        <About />
        <FAQ />
        <Contact onOpenBooking={() => setIsBookingOpen(true)} />
      </main>

      <Footer />

      <CalendlyModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
      />
    </div>
  );
};

export default App;
