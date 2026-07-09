import { motion } from 'motion/react';
import { MessageSquare, Calendar, Phone, Clock, Star } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import DisplayCase from './components/DisplayCase';
import Ambiance from './components/Ambiance';
import Reviews from './components/Reviews';
import ReservationForm from './components/ReservationForm';
import Footer from './components/Footer';
import { BRAND_FACTS } from './data';

export default function App() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-cream font-sans flex flex-col justify-between selection:bg-rose/30 selection:text-cocoa">
      


      {/* Header Navigation */}
      <Header 
        onReserveClick={() => scrollToSection('reserve-table')}
        onMenuClick={() => scrollToSection('display-case')}
        onContactClick={() => scrollToSection('reserve-table')}
      />

      {/* Main Content Modules */}
      <main className="flex-1">
        
        {/* Hero Section */}
        <Hero 
          onReserveClick={() => scrollToSection('reserve-table')}
          onMenuClick={() => scrollToSection('display-case')}
        />

        {/* Display Case / Signature Menu Section */}
        <DisplayCase />

        {/* Ambiance & Story Section */}
        <Ambiance />

        {/* Testimonials Review Section */}
        <Reviews />

        {/* High-Conversion Reservation Form */}
        <ReservationForm />

      </main>

      {/* Footer */}
      <Footer />

      {/* Premium Sticky Mobile CTA Bar */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="fixed bottom-0 left-0 right-0 z-40 bg-paper/95 backdrop-blur-md border-t border-rose/10 py-3.5 px-6 md:hidden flex items-center justify-between gap-4 shadow-xl"
      >
        <a 
          href="https://wa.me/916362337299?text=Hi%20Wild%20Sugar%20Patisserie!%20I'd%20like%20to%20place%20an%20order%20for%20some%20artisan%20treats%20from%20your%20menu." 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex-1 bg-[#25D366] text-white py-3 px-4 font-bold text-[11px] tracking-wider uppercase text-center flex items-center justify-center space-x-2"
        >
          <MessageSquare className="w-4 h-4" />
          <span>WhatsApp Order</span>
        </a>
        <button 
          onClick={() => scrollToSection('reserve-table')}
          className="flex-1 bg-cocoa text-cream py-3 px-4 font-bold text-[11px] tracking-wider uppercase text-center flex items-center justify-center space-x-2 cursor-pointer"
        >
          <Calendar className="w-4 h-4" />
          <span>Reserve Table</span>
        </button>
      </motion.div>

    </div>
  );
}

