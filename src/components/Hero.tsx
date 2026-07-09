import { motion } from 'motion/react';
import { Star, ArrowRight, Sparkles } from 'lucide-react';
import { BRAND_FACTS } from '../data';
import StaggeredText from './StaggeredText';
import MagneticButton from './MagneticButton';
import SlowRevealImage from './SlowRevealImage';

interface HeroProps {
  onReserveClick: () => void;
  onMenuClick: () => void;
}

export default function Hero({ onReserveClick, onMenuClick }: HeroProps) {
  return (
    <section className="relative overflow-hidden py-16 lg:py-24 bg-cream">
      {/* Decorative Background Accents */}
      <div className="absolute top-0 right-0 w-[40%] h-[80%] bg-cream-dark/40 rounded-bl-[120px] -z-10" />
      <div className="absolute bottom-10 left-10 w-48 h-48 border border-rose/10 rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Column: Typography & Narrative (5 cols) */}
        <div className="lg:col-span-6 space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-paper border border-rose/10 px-4 py-2 rounded-full shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-rose animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-widest text-cocoa">
              Artisanal French Patisserie
            </span>
          </motion.div>

          <div className="space-y-4">
            <h1 className="font-serif text-5xl sm:text-6xl xl:text-7xl font-light text-cocoa leading-[1.1] tracking-tight flex flex-col items-start">
              <StaggeredText text="Where Sugar is" el="span" className="text-cocoa font-light" staggerDelay={0.03} />
              <StaggeredText text="Stirred with Love" el="span" className="italic font-normal text-rose" staggerDelay={0.03} />
            </h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-sans text-base sm:text-lg text-cocoa-light leading-relaxed max-w-xl font-light"
            >
              Step into our rustic, Parisian-chic haven in Belagavi. From the rich warmth of specialty coffees in handcrafted ceramic cups to the decadent layers of our signature chocolate mousse cakes, every recipe is a love letter to sweet artistry.
            </motion.p>
          </div>

          {/* Real Trust Badges */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center space-x-6 py-2 border-y border-rose/10 max-w-lg"
          >
            <div>
              <div className="flex items-center">
                <Star className="w-4 h-4 fill-gold text-gold" />
                <Star className="w-4 h-4 fill-gold text-gold" />
                <Star className="w-4 h-4 fill-gold text-gold" />
                <Star className="w-4 h-4 fill-gold text-gold" />
                <Star className="w-4 h-4 fill-gold/40 text-gold" />
                <span className="text-sm font-bold text-cocoa ml-1.5">{BRAND_FACTS.rating}★</span>
              </div>
              <p className="text-[11px] text-cocoa-light/70 tracking-wider uppercase mt-1">
                687 Verified Google Reviews
              </p>
            </div>
            
            <div className="w-px h-10 bg-rose/25" />
            
            <div>
              <p className="font-serif text-lg font-bold text-cocoa">3 Outlets</p>
              <p className="text-[11px] text-cocoa-light/70 tracking-wider uppercase mt-1">
                Belagavi, Pune & Kolhapur
              </p>
            </div>
          </motion.div>

          {/* CTA Group */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 max-w-md pt-2"
          >
            <MagneticButton onClick={onReserveClick}>
              <span className="bg-cocoa hover:bg-rose text-cream hover:text-cocoa font-medium text-xs uppercase tracking-widest px-8 py-4 rounded-none transition-all duration-300 border border-cocoa hover:border-rose flex items-center justify-center space-x-2 shadow-md cursor-pointer block">
                <span>Book A Table</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </MagneticButton>
            <MagneticButton onClick={onMenuClick}>
              <span className="bg-transparent hover:bg-paper text-cocoa hover:text-rose font-medium text-xs uppercase tracking-widest px-8 py-4 rounded-none transition-all duration-300 border border-cocoa-light/20 hover:border-rose flex items-center justify-center cursor-pointer block">
                Explore Display Case
              </span>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right Column: Dynamic Artful Asymmetric Collage (6 cols) */}
        <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
          {/* Main Hero Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-full max-w-[450px] aspect-[4/5] bg-cream-dark shadow-xl overflow-hidden border-8 border-paper"
          >
            <SlowRevealImage 
              src="https://images.pexels.com/photos/17365318/pexels-photo-17365318.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&dpr=1" /* DEMO STOCK IMAGE — swap for real owner photography before launch */ 
              alt="Premium Pastry Art at Wild Sugar Patisserie"
              className="w-full h-full"
              imgClassName="hover:scale-105 transition-transform duration-1000"
              width={800}
              height={1000}
              filename="hero-signature-cake.webp"
              fetchPriority="high"
            />
            {/* Overlapping Glassmorphic Quote */}
            <div className="absolute bottom-6 left-6 right-6 bg-paper/95 backdrop-blur-sm p-4 border-l-4 border-rose shadow-md z-20">
              <p className="font-serif italic text-sm text-cocoa leading-relaxed">
                &ldquo;Consistent quality, attentive staff, cozy rustic Parisian ambiance.&rdquo;
              </p>
              <p className="text-[10px] font-semibold text-rose uppercase tracking-wider mt-2">
                — Google Review consensus
              </p>
            </div>
          </motion.div>

          {/* Floating Second Image (Pushed down and overlapping) */}
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="absolute -bottom-10 -left-6 lg:-left-12 w-[180px] sm:w-[220px] aspect-[1/1] bg-paper shadow-2xl overflow-hidden border-4 border-paper hidden sm:block z-20"
          >
            <SlowRevealImage 
              src="https://images.pexels.com/photos/5864226/pexels-photo-5864226.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&dpr=1" /* DEMO STOCK IMAGE */ 
              alt="Signature artisan coffee cup"
              className="w-full h-full"
              imgClassName="hover:rotate-1 transition-transform duration-700"
              width={400}
              height={400}
              filename="hero-ceramic-coffee.webp"
              fetchPriority="high"
            />
            <div className="absolute top-2 right-2 bg-rose/90 px-2 py-0.5 text-[9px] text-cream font-medium tracking-widest uppercase z-30">
              Specialty Coffee
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
