import React from 'react';
import { ATTRACTIONS } from '../data/mockData';
import { Compass, Navigation } from 'lucide-react';
import { motion } from 'framer-motion';

export const Attractions: React.FC = () => {
  return (
    <section id="attractions" className="py-24 bg-cream/30 dark:bg-charcoal-dark border-t border-timber/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold font-sans tracking-widest text-secondary uppercase">
            EXPLORE THE NEIGHBORHOOD
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-primary dark:text-cream">
            Querim & Terekhol Attractions
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/70 dark:text-cream-dark/70 font-light">
            Plan your day. Pair your culinary visit to The Canopy Deck with these historic and natural landmarks just minutes away.
          </p>
        </div>

        {/* Attractions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {ATTRACTIONS.map((att, idx) => (
            <motion.div
              key={att.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="group rounded-3xl overflow-hidden bg-cream dark:bg-charcoal-light border border-timber/5 dark:border-cream/5 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              
              {/* Attraction Image */}
              <div className="h-48 overflow-hidden relative">
                <img
                  src={att.image}
                  alt={att.title}
                  className="object-cover w-full h-full transform transition duration-500 group-hover:scale-102"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent"></div>
                
                {/* Distance Badge */}
                <span className="absolute bottom-4 left-4 flex items-center gap-1 px-3 py-1 text-4xs font-bold bg-secondary text-charcoal rounded-full font-sans uppercase">
                  <Compass className="w-3 h-3" /> {att.distance}
                </span>
              </div>

              {/* Text Info */}
              <div className="p-6 text-left flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-serif text-lg font-bold text-primary dark:text-cream group-hover:text-secondary-dark dark:group-hover:text-secondary transition duration-300">
                    {att.title}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-charcoal/75 dark:text-cream-dark/75 font-light leading-relaxed">
                    {att.description}
                  </p>
                </div>

                {/* Map Directions Trigger */}
                <div className="pt-4 border-t border-timber/10">
                  <a
                    href={att.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary dark:text-secondary hover:underline"
                  >
                    <Navigation className="w-3.5 h-3.5" /> Get Google Maps Directions
                  </a>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
