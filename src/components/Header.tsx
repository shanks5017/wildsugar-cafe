import { useState } from 'react';
import { Star, Menu, X, Clock } from 'lucide-react';
import { BRAND_FACTS } from '../data';
import MagneticButton from './MagneticButton';

interface HeaderProps {
  onReserveClick: () => void;
  onMenuClick: () => void;
  onContactClick: () => void;
}

export default function Header({ onReserveClick, onMenuClick, onContactClick }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur-md border-b border-rose/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand Logo & Tagline */}
        <div className="flex flex-col">
          <a href="#" className="font-serif text-2xl font-bold text-cocoa tracking-tight leading-none">
            WILD SUGAR
          </a>
          <span className="font-serif italic text-xs text-rose mt-1 tracking-wider">
            {BRAND_FACTS.tagline}
          </span>
        </div>

        {/* Navigation - Centered */}
        <nav className="hidden md:flex items-center space-x-8">
          <button 
            onClick={onMenuClick}
            className="text-sm font-medium text-cocoa-light hover:text-rose transition-colors cursor-pointer"
          >
            The Display Case
          </button>
          <a 
            href="#ambiance" 
            className="text-sm font-medium text-cocoa-light hover:text-rose transition-colors"
          >
            Our Ambiance
          </a>
          <button 
            onClick={onContactClick}
            className="text-sm font-medium text-cocoa-light hover:text-rose transition-colors cursor-pointer"
          >
            Locations & Hours
          </button>
        </nav>

        {/* Right Action Bar */}
        <div className="hidden md:flex items-center space-x-6">
          {/* Rating */}
          <div className="flex items-center bg-paper border border-rose/10 px-3 py-1.5 rounded-full shadow-sm">
            <Star className="w-4 h-4 fill-gold text-gold mr-1" />
            <span className="text-xs font-bold text-cocoa">{BRAND_FACTS.rating}★</span>
            <span className="text-[10px] text-cocoa-light/60 ml-1">({BRAND_FACTS.reviewCount} Reviews)</span>
          </div>

          <MagneticButton onClick={onReserveClick}>
            <span className="bg-cocoa hover:bg-rose text-cream hover:text-cocoa font-medium text-xs tracking-wider uppercase px-5 py-3 rounded-none transition-all duration-300 border border-cocoa hover:border-rose shadow-md cursor-pointer block">
              Reserve Table
            </span>
          </MagneticButton>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-cocoa hover:text-rose transition-colors cursor-pointer"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-cream border-b border-rose/10 px-6 py-6 space-y-4 absolute left-0 right-0 top-20 shadow-lg animate-in fade-in slide-in-from-top-5 duration-200">
          <div className="flex items-center justify-between pb-4 border-b border-rose/10">
            <div className="flex items-center text-xs text-cocoa-light">
              <Clock className="w-3.5 h-3.5 mr-1.5 text-rose" />
              {BRAND_FACTS.hours}
            </div>
            <div className="flex items-center text-xs font-bold text-cocoa bg-paper px-2.5 py-1 rounded-full border border-rose/10">
              <Star className="w-3.5 h-3.5 fill-gold text-gold mr-1" />
              {BRAND_FACTS.rating} (687)
            </div>
          </div>
          
          <div className="flex flex-col space-y-4">
            <button
              onClick={() => {
                onMenuClick();
                setIsOpen(false);
              }}
              className="text-left font-serif text-lg text-cocoa hover:text-rose transition-colors"
            >
              The Display Case (Menu)
            </button>
            <a
              href="#ambiance"
              onClick={() => setIsOpen(false)}
              className="font-serif text-lg text-cocoa hover:text-rose transition-colors"
            >
              Our Ambiance
            </a>
            <button
              onClick={() => {
                onContactClick();
                setIsOpen(false);
              }}
              className="text-left font-serif text-lg text-cocoa hover:text-rose transition-colors"
            >
              Locations & Contact
            </button>
          </div>

          <button
            onClick={() => {
              onReserveClick();
              setIsOpen(false);
            }}
            className="w-full bg-cocoa text-cream text-center font-medium text-xs tracking-wider uppercase py-4 rounded-none transition-all duration-300"
          >
            Reserve Table
          </button>
        </div>
      )}
    </header>
  );
}
