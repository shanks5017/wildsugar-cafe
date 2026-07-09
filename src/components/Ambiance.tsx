import { motion } from 'motion/react';
import { MapPin, Compass, Clock } from 'lucide-react';
import { SISTER_BRANCHES } from '../data';
import StaggeredText from './StaggeredText';
import SlowRevealImage from './SlowRevealImage';

export default function Ambiance() {
  return (
    <section id="ambiance" className="py-24 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="max-w-2xl space-y-4 mb-20">
          <div className="flex items-center space-x-2 text-rose">
            <Compass className="w-4 h-4" />
            <span className="text-xs uppercase tracking-widest font-semibold">The Parisian Ambiance</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-cocoa leading-tight flex flex-col items-start">
            <StaggeredText text="A Sanctuary of" el="span" className="text-cocoa font-light" staggerDelay={0.03} />
            <StaggeredText text="Rustic French Charm" el="span" className="italic font-normal text-rose" staggerDelay={0.03} />
          </h2>
          <p className="font-sans text-sm text-cocoa-light font-light leading-relaxed">
            Step through our doors and leave the bustle of Belagavi behind. Wild Sugar combines old-world French elegance with warm, attentive service to create an oasis where you can slow down and savor life’s finest creations.
          </p>
        </div>

        {/* 3-Column Editorial Asymmetrical Staggered Blocks */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 xl:gap-12 items-stretch mb-24">
          
          {/* Block 1: The Parisian Charm */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col space-y-6"
          >
            <div className="aspect-[4/5] bg-cream-dark overflow-hidden border border-rose/10 shadow-sm relative">
              <SlowRevealImage 
                src="https://images.pexels.com/photos/18832554/pexels-photo-18832554.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&dpr=1" /* DEMO STOCK IMAGE */ 
                alt="Cozy Parisian Cafe Ambiance"
                className="w-full h-full"
                imgClassName="hover:scale-105 transition-transform duration-700"
                width={600}
                height={750}
                filename="ambiance-interior.webp"
                loading="lazy"
              />
              <div className="absolute top-4 right-4 bg-paper/95 px-3 py-1 text-[10px] font-bold text-cocoa uppercase tracking-wider border border-rose/10 z-20">
                L’Atelier
              </div>
            </div>
            <div className="space-y-3">
              <h3 className="font-serif text-2xl font-normal text-cocoa">Rustic Meets Modern</h3>
              <p className="text-xs text-cocoa-light leading-relaxed font-light">
                Exposed brickwork, warm wood accents, and custom soft-glowing fixtures meet plush velvet seats. A space carefully designed to feel both comforting and timelessly elegant.
              </p>
            </div>
          </motion.div>

          {/* Block 2: Artisanal Vessels (Staggered Down) */}
          <motion.div 
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col space-y-6 lg:translate-y-12"
          >
            <div className="aspect-[4/5] bg-cream-dark overflow-hidden border border-rose/10 shadow-sm relative">
              <SlowRevealImage 
                src="https://images.pexels.com/photos/416583/pexels-photo-416583.jpeg?auto=compress&cs=tinysrgb&w=600&h=450&dpr=1" /* DEMO STOCK IMAGE */ 
                alt="Specialty Tea in Ceramic Pots"
                className="w-full h-full"
                imgClassName="hover:scale-105 transition-transform duration-700"
                width={600}
                height={750}
                filename="ambiance-ceramic-tea.webp"
                loading="lazy"
              />
              <div className="absolute top-4 right-4 bg-paper/95 px-3 py-1 text-[10px] font-bold text-cocoa uppercase tracking-wider border border-rose/10 z-20">
                La Céramique
              </div>
            </div>
            <div className="space-y-3">
              <h3 className="font-serif text-2xl font-normal text-cocoa">Gorgeous Ceramic Vessels</h3>
              <p className="text-xs text-cocoa-light leading-relaxed font-light">
                We believe the container is as vital as the brew. Our freshly-ground single-origin coffees and specialty hot teas are presented in gorgeous, custom-crafted ceramic cups that feel substantial and warm in your hands.
              </p>
            </div>
          </motion.div>

          {/* Block 3: Attentive Hospitality */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col space-y-6"
          >
            <div className="aspect-[4/5] bg-cream-dark overflow-hidden border border-rose/10 shadow-sm relative">
              <SlowRevealImage 
                src="https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=600&h=450&fit=crop&q=80" /* DEMO STOCK IMAGE */ 
                alt="Attentive Service at Wild Sugar"
                className="w-full h-full"
                imgClassName="hover:scale-105 transition-transform duration-700"
                width={600}
                height={750}
                filename="ambiance-staff-hospitality.webp"
                loading="lazy"
              />
              <div className="absolute top-4 right-4 bg-paper/95 px-3 py-1 text-[10px] font-bold text-cocoa uppercase tracking-wider border border-rose/10 z-20">
                L’Accueil
              </div>
            </div>
            <div className="space-y-3">
              <h3 className="font-serif text-2xl font-normal text-cocoa">Attentive, Warm Service</h3>
              <p className="text-xs text-cocoa-light leading-relaxed font-light">
                To us, hospitality is an art form. Our attentive staff watches over your experience with a quiet elegance, ensuring your glasses are filled and your pastries arrive at the perfect table temperature.
              </p>
            </div>
          </motion.div>

        </div>

        {/* 3 Locations & Outlets Block */}
        <div className="mt-28 bg-paper border border-rose/10 p-8 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-4 space-y-4">
              <span className="text-[10px] font-bold text-rose uppercase tracking-widest block">
                A Growing Legacy
              </span>
              <h3 className="font-serif text-3xl font-light text-cocoa leading-tight">
                Three Iconic <br />
                <span className="italic font-normal text-rose">Destinations</span>
              </h3>
              <p className="text-xs text-cocoa-light leading-relaxed font-light">
                Bringing the authentic pastry experience beyond Belagavi. Visit us at any of our established cafes across Karnataka and Maharashtra.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {SISTER_BRANCHES.map((branch, i) => (
                <div key={i} className="border-l-2 border-rose/25 pl-4 py-2 space-y-2">
                  <h4 className="font-serif text-lg font-medium text-cocoa">{branch.name}</h4>
                  <div className="flex items-start text-xs text-cocoa-light">
                    <MapPin className="w-3.5 h-3.5 mr-1.5 text-rose shrink-0 mt-0.5" />
                    <span>{branch.address}</span>
                  </div>
                  {branch.phone && (
                    <p className="text-[11px] text-rose font-semibold tracking-wider uppercase">
                      Call: {branch.phone}
                    </p>
                  )}
                  {branch.hours && (
                    <div className="flex items-center text-[10px] text-cocoa-light/60">
                      <Clock className="w-3 h-3 mr-1 text-cocoa-light/40" />
                      <span>{branch.hours}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
