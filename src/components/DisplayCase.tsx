import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Info } from 'lucide-react';
import { MENU_ITEMS } from '../data';
import { MenuItem } from '../types';
import { handleImageError } from '../utils/imageUtils';
import StaggeredText from './StaggeredText';
import MagneticButton from './MagneticButton';

export default function DisplayCase() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'pastries' | 'savory' | 'beverages'>('all');

  const filteredItems = activeCategory === 'all' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="display-case" className="py-20 bg-cream-dark/20 border-y border-rose/10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl space-y-4">
            <div className="flex items-center space-x-2 text-rose">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs uppercase tracking-widest font-semibold">The Pastry Display & Kitchen</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-cocoa leading-tight flex flex-col items-start">
              <StaggeredText text="Curated Masterpieces," el="span" className="text-cocoa font-light" staggerDelay={0.03} />
              <StaggeredText text="Freshly Baked Daily" el="span" className="italic font-normal text-rose" staggerDelay={0.03} />
            </h2>
            <p className="font-sans text-sm text-cocoa-light font-light leading-relaxed">
              Our signature display case features artisan pastries hand-folded with love, savory delicacies meticulously baked, and fine teas poured at perfect temperatures.
            </p>
          </div>

          {/* Elegant Category Filters */}
          <div className="flex flex-wrap gap-2 lg:gap-3 bg-paper border border-rose/10 p-1.5 rounded-none max-w-max self-start lg:self-end">
            {(['all', 'pastries', 'savory', 'beverages'] as const).map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs uppercase tracking-widest font-medium transition-all duration-300 rounded-none cursor-pointer ${
                  activeCategory === category
                    ? 'bg-cocoa text-cream font-bold'
                    : 'text-cocoa-light hover:text-rose hover:bg-cream/50'
                }`}
              >
                {category === 'all' ? 'All Creations' : category}
              </button>
            ))}
          </div>
        </div>

        {/* Unconventional Staggered Layout for Premium Look */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item: MenuItem, index: number) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                key={item.id}
                className="group bg-paper border border-rose/10 flex flex-col justify-between overflow-hidden relative shadow-sm hover:shadow-md transition-all duration-300"
              >
                {/* Image and badges */}
                <div className="relative aspect-[4/3] overflow-hidden bg-cream-dark">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={(e) => handleImageError(e, `menu-${item.id}.webp`, 600, 450)}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cocoa/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Category Badge top-left */}
                  <span className="absolute top-4 left-4 bg-paper/95 backdrop-blur-sm border border-rose/15 text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 text-cocoa">
                    {item.category}
                  </span>

                  {/* Custom Tags if available */}
                  {item.tags?.map((tag) => (
                    <span 
                      key={tag}
                      className="absolute bottom-4 left-4 bg-rose text-cream border border-rose/10 text-[9px] uppercase font-semibold tracking-widest px-2 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-serif text-xl font-medium text-cocoa leading-tight tracking-tight group-hover:text-rose transition-colors duration-300">
                      {item.name}
                    </h3>
                    <p className="text-xs text-cocoa-light font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-rose/10 flex items-center justify-between">
                    <div className="flex flex-col items-start space-y-1">
                      <span className="font-mono text-xs font-semibold tracking-wider text-rose">
                        {item.price !== null ? `₹${item.price}` : "Price on request"}
                      </span>
                      {item.price === null && (
                        <span className="text-[9px] text-cocoa-light/50 italic uppercase tracking-wider">
                          (Inquire for custom tiers)
                        </span>
                      )}
                    </div>

                    <div className="flex items-center text-[10px] font-bold text-rose uppercase tracking-widest space-x-1">
                      <span className="inline-block w-1.5 h-1.5 bg-gold rounded-full animate-pulse" />
                      <span>Fresh</span>
                    </div>
                  </div>
                </div>

                {/* Decorative golden bottom line */}
                <div className="h-1 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Chef's Signature Callout Box */}
        <div className="mt-16 bg-paper border border-rose/10 p-8 lg:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose/5 rounded-bl-[120px] -z-10" />
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center text-rose text-xs uppercase tracking-widest font-bold space-x-2">
              <Info className="w-3.5 h-3.5" />
              <span>Special Custom Orders & Catering</span>
            </div>
            <h3 className="font-serif text-2xl text-cocoa font-medium">
              Planning a celebration in Belagavi?
            </h3>
            <p className="font-sans text-sm text-cocoa-light leading-relaxed font-light">
              Our master patissier <strong className="font-medium text-cocoa">Chef Ajay Ahuja</strong> crafts personalized custom tiers, luxury dessert platters, and bespoke gifting boxes for weddings, anniversaries, or corporate assemblies. Contact our team to request detailed menu prices and coordinate delivery.
            </p>
            <div className="pt-2">
              <MagneticButton 
                href="https://wa.me/916362337299" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <span className="inline-flex items-center bg-rose hover:bg-cocoa text-cream hover:text-cream font-medium text-xs tracking-wider uppercase px-6 py-3.5 transition-all duration-300 block">
                  Inquire on WhatsApp
                </span>
              </MagneticButton>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
