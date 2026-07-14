import React, { useState } from 'react';
import { FAQS } from '../data/mockData';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 bg-cream/30 dark:bg-charcoal-dark border-t border-timber/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs font-bold font-sans tracking-widest text-secondary uppercase">
            COMMON INQUIRIES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-primary dark:text-cream">
            Frequently Asked Questions
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/70 dark:text-cream-dark/70 font-light">
            Everything you need to know about our outdoor garden seating, food sourcing, and services near Querim Beach, Goa.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-cream dark:bg-charcoal-light rounded-2xl border border-timber/5 overflow-hidden shadow-3xs transition duration-300"
              >
                {/* Trigger Row */}
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left focus:outline-none"
                >
                  <span className="font-serif text-sm sm:text-base font-bold text-primary dark:text-cream flex items-center gap-2">
                    <HelpCircle className="w-4.5 h-4.5 text-secondary-dark dark:text-secondary shrink-0" />
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-secondary-dark dark:text-secondary shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-charcoal/40 dark:text-cream/40 shrink-0" />
                  )}
                </button>

                {/* Content Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-5 pt-1 text-left border-t border-timber/5 text-xs sm:text-sm text-charcoal/75 dark:text-cream-dark/75 leading-relaxed font-sans font-light">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
