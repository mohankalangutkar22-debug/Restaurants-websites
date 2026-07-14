import React from 'react';
import { Leaf, Award, Fish, Heart } from 'lucide-react';
import { motion, type Variants } from 'framer-motion';

export const About: React.FC = () => {
  const scrollRevealVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const features = [
    {
      icon: <Leaf className="w-6 h-6 text-primary dark:text-secondary" />,
      title: 'Farm-to-Table',
      desc: 'Our herbs, chilis, and local vegetables are harvested daily from our organic backyard gardens in Querim.',
    },
    {
      icon: <Fish className="w-6 h-6 text-primary dark:text-secondary" />,
      title: 'River-Catch Sourcing',
      desc: 'Our seafood is caught fresh every morning by local fishermen on the brackish Terekhol estuary.',
    },
    {
      icon: <Award className="w-6 h-6 text-primary dark:text-secondary" />,
      title: 'Clay & Woodfire Heritage',
      desc: 'We slow-cook in traditional clay ovens and over recycled wood bark, giving Goan curries an authentic smoky character.',
    },
    {
      icon: <Heart className="w-6 h-6 text-primary dark:text-secondary" />,
      title: 'Eco-Minded Operations',
      desc: 'Zero-waste wastewater recycling for watering our garden trees and completely single-use plastic free.',
    },
  ];

  return (
    <section id="about" className="py-24 bg-cream-light dark:bg-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={scrollRevealVariants}
            className="lg:col-span-7 space-y-6 text-left"
          >
            <span className="text-xs font-bold font-sans tracking-widest text-secondary uppercase">
              OUR HERITAGE
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-primary dark:text-cream">
              Culinary Serenity Sheltered <br />
              <span className="italic text-secondary font-medium">by Ancient Canopies</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-charcoal/80 dark:text-cream-dark/80 font-light leading-relaxed">
              Founded in 2018, **The Canopy Deck** was envisioned as a peaceful alternative to Goan seaside beach shacks. Located slightly inland in the historic village of Querim, we built our restaurant around century-old mango and jackfruit trees, providing a lush shade and wind-sheltered dining pavilion.
            </p>
            <p className="font-sans text-sm sm:text-base text-charcoal/80 dark:text-cream-dark/80 font-light leading-relaxed">
              Under the guidance of Chef Rohan D’Souza, our culinary philosophy blends centuries of Goan cooking traditions with modern fusion techniques. We honor the slow-cooking methods of Goan households, using wood fires, clay pots, and freshly grated coconuts.
            </p>
            
            {/* Short Timeline */}
            <div className="pt-4 border-t border-timber/10 grid grid-cols-3 gap-4">
              <div>
                <p className="font-serif text-2xl font-bold text-primary dark:text-secondary">2018</p>
                <p className="text-3xs font-sans tracking-widest uppercase font-semibold text-charcoal/60 dark:text-cream/50">Established</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-primary dark:text-secondary">100%</p>
                <p className="text-3xs font-sans tracking-widest uppercase font-semibold text-charcoal/60 dark:text-cream/50">Local Produce</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-bold text-primary dark:text-secondary">20+</p>
                <p className="text-3xs font-sans tracking-widest uppercase font-semibold text-charcoal/60 dark:text-cream/50">Signature Recipes</p>
              </div>
            </div>
          </motion.div>

          {/* Visual Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 grid grid-cols-12 gap-4"
          >
            {/* Image 1: Garden Seating */}
            <div className="col-span-8 rounded-2xl overflow-hidden shadow-lg h-64 relative group">
              <img
                src="https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=600&auto=format&fit=crop&q=80"
                alt="Tropical Garden Dining"
                className="object-cover w-full h-full transform transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent"></div>
              <p className="absolute bottom-4 left-4 text-xs font-semibold text-cream uppercase font-sans tracking-wider">Garden Dining</p>
            </div>

            {/* Image 2: Cooking */}
            <div className="col-span-4 rounded-2xl overflow-hidden shadow-lg h-36 self-end relative group">
              <img
                src="https://images.unsplash.com/photo-1544025162-d76694265947?w=300&auto=format&fit=crop&q=80"
                alt="Woodfired Cooking"
                className="object-cover w-full h-full transform transition duration-700 group-hover:scale-105"
              />
            </div>

            {/* Image 3: Local Spices */}
            <div className="col-span-4 rounded-2xl overflow-hidden shadow-lg h-36 relative group">
              <img
                src="https://images.unsplash.com/photo-1596797038530-2c107229654b?w=300&auto=format&fit=crop&q=80"
                alt="Fresh Goan Spices"
                className="object-cover w-full h-full transform transition duration-700 group-hover:scale-105"
              />
            </div>

            {/* Image 4: River view */}
            <div className="col-span-8 rounded-2xl overflow-hidden shadow-lg h-44 relative group">
              <img
                src="https://images.unsplash.com/photo-1614082242765-7c9880d3db10?w=600&auto=format&fit=crop&q=80"
                alt="Terekhol River estuary"
                className="object-cover w-full h-full transform transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent"></div>
              <p className="absolute bottom-4 left-4 text-xs font-semibold text-cream uppercase font-sans tracking-wider">Terekhol Riverbank</p>
            </div>
          </motion.div>

        </div>

        {/* Feature Cards Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, idx) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="p-6 rounded-2xl bg-cream dark:bg-charcoal-light border border-timber/5 dark:border-cream/5 shadow-xs text-left space-y-4 hover:shadow-md transition duration-300"
            >
              <div className="p-3 bg-secondary/15 dark:bg-primary/30 w-fit rounded-xl">
                {f.icon}
              </div>
              <h3 className="font-serif text-lg font-bold text-primary dark:text-cream">
                {f.title}
              </h3>
              <p className="font-sans text-xs sm:text-sm text-charcoal/70 dark:text-cream-dark/70 font-light leading-relaxed">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
