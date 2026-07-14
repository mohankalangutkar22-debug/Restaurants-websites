import React, { useState } from 'react';
import type { MenuItem } from '../types';
import { INITIAL_MENU_ITEMS } from '../data/mockData';
import { Search, Flame, Award, HelpCircle, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface MenuProps {
  onAddToCart: (item: MenuItem) => void;
}

export const Menu: React.FC<MenuProps> = ({ onAddToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  const categories = [
    { id: 'all', label: 'Full Menu' },
    { id: 'seafood', label: 'River Catch' },
    { id: 'goan', label: 'Goan Classics' },
    { id: 'vegetarian', label: 'Vegetarian' },
    { id: 'vegan', label: 'Vegan' },
    { id: 'breakfast', label: 'Breakfast' },
    { id: 'drinks', label: 'Cocktails & Elixirs' },
  ];

  const filteredItems = INITIAL_MENU_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory || (selectedCategory === 'lunch' && (item.category === 'lunch' || item.category === 'dinner'));
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="menu" className="py-24 bg-cream/30 dark:bg-charcoal-dark border-t border-timber/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold font-sans tracking-widest text-secondary uppercase">
            OUR CULINARY SELECTION
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-primary dark:text-cream">
            The Canopy Harvest
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/70 dark:text-cream-dark/70 font-light">
            Each recipe is prepared using authentic woodfired grills and local, organic ingredients from the surrounding groves of Querim.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-10 pb-6 border-b border-timber/10">
          
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-charcoal/40 dark:text-cream/40" />
            <input
              type="text"
              placeholder="Search dishes or ingredients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm rounded-full bg-cream dark:bg-charcoal-light border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream placeholder-charcoal/45 dark:placeholder-cream/45 focus:outline-none focus:border-secondary transition-all"
            />
          </div>

          {/* Categories Nav */}
          <div className="flex flex-wrap items-center justify-center gap-2 w-full md:w-auto overflow-x-auto py-1">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider font-sans whitespace-nowrap transition-all duration-300 ${
                  selectedCategory === cat.id
                    ? 'bg-primary text-cream dark:bg-secondary dark:text-charcoal shadow-sm shadow-primary/20'
                    : 'bg-cream dark:bg-charcoal-light border border-timber/10 dark:border-cream/10 text-charcoal/80 dark:text-cream/80 hover:bg-secondary/15 dark:hover:bg-primary/20'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dishes Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((dish) => (
              <motion.div
                layout
                key={dish.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="group relative rounded-2xl overflow-hidden bg-cream dark:bg-charcoal-light border border-timber/5 dark:border-cream/5 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                
                {/* Dish Image */}
                <div className="h-56 overflow-hidden relative cursor-pointer" onClick={() => setSelectedDish(dish)}>
                  <img
                    src={dish.image}
                    alt={dish.title}
                    className="object-cover w-full h-full transform transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Badge triggers */}
                  <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                    {dish.isChefSpecial && (
                      <span className="flex items-center gap-1.5 px-2.5 py-1 text-4xs font-bold font-sans tracking-widest text-cream bg-accent-gold rounded-full shadow-md uppercase">
                        <Award className="w-3 h-3" /> Chef Special
                      </span>
                    )}
                    {dish.isPopular && (
                      <span className="flex items-center gap-1.5 px-2.5 py-1 text-4xs font-bold font-sans tracking-widest text-cream bg-red-600 rounded-full shadow-md uppercase">
                        <Flame className="w-3 h-3 animate-pulse" /> Popular
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 text-left flex-1 flex flex-col justify-between">
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <h3
                        className="font-serif text-lg font-bold text-primary dark:text-cream group-hover:text-secondary-dark dark:group-hover:text-secondary transition duration-300 cursor-pointer"
                        onClick={() => setSelectedDish(dish)}
                      >
                        {dish.title}
                      </h3>
                      <span className="font-serif font-bold text-primary dark:text-secondary shrink-0">
                        ₹{dish.price}
                      </span>
                    </div>

                    <p className="font-sans text-xs sm:text-sm text-charcoal/70 dark:text-cream-dark/70 font-light line-clamp-2 leading-relaxed">
                      {dish.description}
                    </p>
                  </div>

                  {/* Actions footer */}
                  <div className="pt-4 mt-4 border-t border-timber/10 flex items-center justify-between">
                    {/* Allergens lists */}
                    <div className="flex flex-wrap gap-1">
                      {dish.allergens.slice(0, 2).map((al) => (
                        <span key={al} className="px-2 py-0.5 text-4xs font-bold bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 rounded font-sans uppercase">
                          {al}
                        </span>
                      ))}
                      {dish.allergens.length > 2 && (
                        <span className="px-1.5 py-0.5 text-4xs font-bold bg-charcoal/5 text-charcoal/50 rounded font-sans">
                          +{dish.allergens.length - 2} more
                        </span>
                      )}
                    </div>

                    {/* Add to Cart quick button */}
                    <button
                      onClick={() => onAddToCart(dish)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary hover:bg-primary-light dark:bg-secondary dark:hover:bg-secondary-light text-cream dark:text-charcoal font-semibold text-xs transition duration-300 active:scale-95"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add to Order
                    </button>
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty Search State */}
        {filteredItems.length === 0 && (
          <div className="py-20 text-center space-y-3">
            <HelpCircle className="w-12 h-12 text-charcoal/30 mx-auto" />
            <p className="font-serif text-lg font-semibold text-charcoal/60 dark:text-cream/60">No dishes match your filters.</p>
            <button
              onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              className="text-xs font-semibold text-primary dark:text-secondary underline"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>

      {/* Dish Details Modal */}
      <AnimatePresence>
        {selectedDish && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDish(null)}
              className="absolute inset-0 bg-charcoal-dark/70 backdrop-blur-xs"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-cream-light dark:bg-charcoal rounded-3xl overflow-hidden shadow-2xl z-10 border border-timber/15 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedDish(null)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-charcoal/40 text-cream hover:bg-charcoal/60 transition"
              >
                &times; Close
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2">
                <div className="h-64 sm:h-auto overflow-hidden relative">
                  <img
                    src={selectedDish.image}
                    alt={selectedDish.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="p-8 text-left space-y-6 flex flex-col justify-between">
                  <div className="space-y-4">
                    <span className="text-3xs font-bold tracking-widest text-secondary font-sans uppercase">
                      {selectedDish.category}
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-primary dark:text-cream">
                      {selectedDish.title}
                    </h3>
                    <p className="text-2xl font-serif font-bold text-secondary-dark dark:text-secondary">
                      ₹{selectedDish.price}
                    </p>
                    <p className="font-sans text-xs sm:text-sm text-charcoal/80 dark:text-cream-dark/80 font-light leading-relaxed">
                      {selectedDish.description}
                    </p>

                    {selectedDish.calories && (
                      <p className="text-2xs text-charcoal/60 dark:text-cream/50 font-sans">
                        Estimated Calories: <span className="font-semibold">{selectedDish.calories} kcal</span>
                      </p>
                    )}

                    {/* Allergens detailed */}
                    <div className="space-y-1.5 pt-2">
                      <p className="text-3xs font-bold font-sans text-charcoal/50 dark:text-cream/40 uppercase tracking-wider">Allergens</p>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedDish.allergens.length > 0 ? (
                          selectedDish.allergens.map((al) => (
                            <span key={al} className="px-2.5 py-1 text-3xs font-bold bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 rounded font-sans uppercase">
                              {al}
                            </span>
                          ))
                        ) : (
                          <span className="text-3xs text-green-600 font-bold uppercase font-sans">Allergen Free</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-timber/10 flex gap-4">
                    <button
                      onClick={() => {
                        onAddToCart(selectedDish);
                        setSelectedDish(null);
                      }}
                      className="flex-1 py-3 text-center rounded-full bg-primary hover:bg-primary-light dark:bg-secondary dark:hover:bg-secondary-light text-cream dark:text-charcoal font-semibold text-sm transition shadow-md active:scale-95"
                    >
                      Add to Order
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
