import { MapPin, Phone, Clock, MessageSquare, Compass, Info } from 'lucide-react';
import { BRAND_FACTS, SISTER_BRANCHES } from '../data';
import MagneticButton from './MagneticButton';

export default function Footer() {
  return (
    <footer className="bg-cocoa text-cream py-20 border-t border-rose/10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Top grid of contact & columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start pb-16 border-b border-rose/10">
          
          {/* Column 1: Brand & Narrative (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-2">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-cream">
                WILD SUGAR
              </h2>
              <p className="font-serif italic text-rose text-sm tracking-widest">
                {BRAND_FACTS.tagline}
              </p>
            </div>
            
            <p className="text-xs text-cream-dark/70 leading-relaxed font-light">
              Crafting cozy, rustic, Parisian-chic culinary getaways since inception. Indulge in artisan pastries, gourmet burgers, and rich single-origin coffees served with elegant, warm attentive service in Belagavi.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {BRAND_FACTS.services.map((service) => (
                <span 
                  key={service} 
                  className="bg-rose/10 border border-rose/20 text-[10px] uppercase tracking-wider px-3 py-1 text-rose font-medium"
                >
                  {service}
                </span>
              ))}
            </div>
          </div>

          {/* Column 2: Belagavi Main Store Details (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <h3 className="font-serif text-xl font-normal text-rose">Belagavi — Tilakwadi</h3>
            
            <div className="space-y-4 text-xs font-light text-cream-dark/85">
              <div className="flex items-start">
                <MapPin className="w-4 h-4 text-rose mr-3 shrink-0 mt-0.5" />
                <span>{BRAND_FACTS.belagaviAddress}</span>
              </div>
              
              <div className="flex items-center">
                <Phone className="w-4 h-4 text-rose mr-3 shrink-0" />
                <span>{BRAND_FACTS.phone}</span>
              </div>

              <div className="flex items-center">
                <Clock className="w-4 h-4 text-rose mr-3 shrink-0" />
                <span>{BRAND_FACTS.hours}</span>
              </div>
            </div>

            <div className="pt-2">
              <MagneticButton 
                href="https://wa.me/916362337299?text=Hi%20Wild%20Sugar%20Patisserie!%20I'd%20like%20to%20place%20an%20order%20for%20some%20artisan%20treats%20from%20your%20menu." 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <span className="inline-flex items-center bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs uppercase tracking-widest px-6 py-3.5 transition-all duration-300 block">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  <span>WhatsApp to Order</span>
                </span>
              </MagneticButton>
            </div>
          </div>

          {/* Column 3: Styled Interactive Map Embed (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-serif text-xl font-normal text-rose">Find Our Café</h3>
            <div className="w-full h-48 bg-cream-dark/10 border border-rose/10 relative overflow-hidden group">
              {/* Map Placeholder or Embed Link */}
              <iframe 
                title="Google Maps Location for Wild Sugar Tilakwadi Belagavi"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3838.411627068593!2d74.50280807577543!3d15.83501754516315!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbf66a0bc988631%3A0xe6bf446b5ec280ee!2sWild%20Sugar%20Patisserie%20%26%20Cafe!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-0 grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500" 
                allowFullScreen={false} 
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-2 right-2 bg-cocoa/90 border border-rose/20 px-2.5 py-1 text-[9px] uppercase font-bold tracking-wider text-rose">
                Interactive Map
              </div>
            </div>
            <p className="text-[10px] text-cream-dark/50 leading-relaxed font-light">
              Behind Croma, next to Reliance Petrol Pump on Khanapur Main Road. Ample parking space available.
            </p>
          </div>

        </div>

        {/* Bottom copyright and legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-cream-dark/40 font-light">
          <p>© {new Date().getFullYear()} Wild Sugar Patisserie & Cafe. Stirred with love in Belagavi.</p>
          <div className="flex space-x-6">
            <a href="#display-case" className="hover:text-rose transition-colors">Menu</a>
            <a href="#reserve-table" className="hover:text-rose transition-colors">Reservations</a>
            <a href="https://instagram.com/wildsugar.cafe" target="_blank" rel="noopener noreferrer" className="hover:text-rose transition-colors">@wildsugar.cafe</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
