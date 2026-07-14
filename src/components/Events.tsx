import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Users, Sparkles, Star, ChevronRight, Send, CheckCircle } from 'lucide-react';

interface EventPackage {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  price: string;
  capacity: string;
  includes: string[];
  image: string;
  badge?: string;
}

const EVENT_PACKAGES: EventPackage[] = [
  {
    id: 'ev-1',
    title: 'Sunset Riverside Dinner',
    subtitle: 'Private Canopy Table for Two',
    description: 'An intimate dinner for two set at our exclusive River View table, specially decorated with marigold florals and candles. Curated 5-course Goan tasting menu with paired local Feni cocktails.',
    price: '₹6,500 per couple',
    capacity: '2 Guests',
    badge: 'Most Romantic',
    includes: [
      '5-Course Goan Fusion Tasting Menu',
      'Paired Feni & Wine Cocktails (2 rounds)',
      'Marigold & Orchid Table Décor',
      'Complimentary Bebinca Dessert Cake',
      'Personal Photography Session (30 min)',
    ],
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: 'ev-2',
    title: 'Garden Forest Celebration',
    subtitle: 'Birthday & Anniversary Dining',
    description: 'Transform our entire Forest Deck into your personal celebration space. Our event team personally coordinates flowers, live music, and custom decor to make your occasion unforgettable.',
    price: '₹25,000+ for 15 Guests',
    capacity: '10–25 Guests',
    badge: 'Best Seller',
    includes: [
      'Exclusive Forest Deck Hire',
      'Live Goan Folk or Acoustic Music',
      'Customizable Menu (3 course)',
      'Balloon & Floral Decoration',
      'Open Bar for 3 hours',
      'Event Coordinator Assistance',
    ],
    image: 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: 'ev-3',
    title: 'Corporate Riverside Retreat',
    subtitle: 'Team Lunches & Private Conferences',
    description: 'Host your team offsites, client lunches, or product launches in our scenic canopy setting. We provide curated buffet lunches with projector setups and a relaxed riverside ambiance.',
    price: '₹850 per head (min. 20)',
    capacity: '20–60 Guests',
    includes: [
      'Full Garden Exclusive Access',
      'Goan Buffet Lunch or Dinner',
      'Projector / LED Screen Setup',
      'AV System & Mic',
      'Welcome Beverages',
      'Dedicated Event Host',
    ],
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80',
  },
];

const SEASONAL_SPECIALS = [
  {
    icon: '🎆',
    title: 'New Year Canopy Gala',
    date: 'Dec 31 – Jan 1',
    desc: 'Midnight fireworks, live DJ, champagne & special midnight Goan feast.',
    tag: 'SOLD OUT LAST YEAR',
  },
  {
    icon: '🎨',
    title: 'Goa Carnival Special',
    date: 'February 2027',
    desc: 'Themed Carnival décor, masquerade dining, and traditional Goan music performances.',
    tag: 'UPCOMING',
  },
  {
    icon: '🌾',
    title: 'Harvest Feast Weekend',
    date: 'November Season',
    desc: 'Celebrating local cashew, coconut & paddy harvest with farm-to-table special menus.',
    tag: 'SEASONAL',
  },
];

export const Events: React.FC = () => {
  const [selectedPackage, setSelectedPackage] = useState<EventPackage | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', date: '', guests: '', package: '', notes: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setSelectedPackage(null);
      setFormData({ name: '', email: '', phone: '', date: '', guests: '', package: '', notes: '' });
    }, 3000);
  };

  return (
    <section id="events" className="py-24 bg-primary dark:bg-charcoal-dark border-t border-timber/5 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4A373' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold font-sans tracking-widest text-secondary uppercase flex items-center justify-center gap-2">
            <Sparkles className="w-3.5 h-3.5" /> EXCLUSIVE EXPERIENCES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Private Dining &{' '}
            <span className="italic text-secondary font-medium">Events</span>
          </h2>
          <p className="font-sans text-xs sm:text-sm text-cream-dark/80 font-light">
            Transform our lush garden canopy into your own exclusive dining experience — from intimate sunset dinners to corporate retreats and grand celebrations.
          </p>
        </div>

        {/* Event Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {EVENT_PACKAGES.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.12, duration: 0.6 }}
              className="group relative bg-cream-light dark:bg-charcoal rounded-3xl overflow-hidden border border-secondary/15 hover:border-secondary/50 transition-all duration-400 flex flex-col shadow-md hover:shadow-xl hover:-translate-y-1"
            >
              {/* Badge */}
              {pkg.badge && (
                <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-secondary text-charcoal text-3xs font-bold font-sans uppercase tracking-wider rounded-full shadow">
                  <Star className="w-2.5 h-2.5 inline-block mr-0.5 -mt-0.5" /> {pkg.badge}
                </div>
              )}

              {/* Image */}
              <div className="h-52 overflow-hidden relative">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="object-cover w-full h-full transform transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="font-serif text-lg font-bold text-white leading-tight">{pkg.title}</p>
                  <p className="font-sans text-xs text-cream-dark/80 mt-0.5">{pkg.subtitle}</p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <p className="font-sans text-xs text-charcoal/75 dark:text-cream-dark/75 font-light leading-relaxed">
                    {pkg.description}
                  </p>
                  <ul className="space-y-1.5">
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs font-sans text-charcoal/70 dark:text-cream-dark/70">
                        <CheckCircle className="w-3.5 h-3.5 text-secondary shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-timber/10 dark:border-cream/10 flex items-center justify-between">
                  <div>
                    <p className="font-serif text-base font-bold text-primary dark:text-secondary">{pkg.price}</p>
                    <div className="flex items-center gap-1 text-3xs text-charcoal/50 dark:text-cream/50 mt-0.5">
                      <Users className="w-3 h-3" /> {pkg.capacity}
                    </div>
                  </div>
                  <button
                    onClick={() => { setSelectedPackage(pkg); setFormData(f => ({ ...f, package: pkg.title })); }}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary hover:bg-primary-light dark:bg-secondary dark:hover:bg-secondary-dark text-cream dark:text-charcoal text-xs font-semibold transition-all shadow"
                  >
                    Enquire <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Seasonal Specials */}
        <div className="mb-16">
          <h3 className="font-serif text-2xl font-bold text-white mb-8 text-center">
            Seasonal & Festive <span className="italic text-secondary">Specials</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SEASONAL_SPECIALS.map((special, idx) => (
              <motion.div
                key={special.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-left hover:bg-white/10 transition"
              >
                <span className="text-3xl block mb-3">{special.icon}</span>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h4 className="font-serif text-base font-bold text-white">{special.title}</h4>
                  <span className="text-3xs font-bold text-secondary bg-secondary/15 px-2 py-0.5 rounded-full shrink-0 mt-0.5">{special.tag}</span>
                </div>
                <p className="text-secondary-dark text-xs font-sans font-semibold mb-2 flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> {special.date}
                </p>
                <p className="font-sans text-xs text-cream-dark/75 font-light leading-relaxed">{special.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      {/* Enquiry Modal */}
      <AnimatePresence>
        {selectedPackage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { setSelectedPackage(null); setSubmitted(false); }}
              className="absolute inset-0 bg-charcoal-dark/75 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-cream-light dark:bg-charcoal rounded-3xl p-8 shadow-2xl z-10 border border-timber/10 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => { setSelectedPackage(null); setSubmitted(false); }}
                className="absolute top-4 right-4 text-charcoal/40 hover:text-charcoal dark:text-cream/40 dark:hover:text-cream text-xs font-bold px-3 py-1.5 rounded-full bg-charcoal/5 hover:bg-charcoal/10 transition"
              >
                ✕ Close
              </button>

              {submitted ? (
                <div className="text-center space-y-4 py-8">
                  <div className="w-16 h-16 bg-green-100 dark:bg-green-950/40 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-primary dark:text-cream">Enquiry Received!</h3>
                  <p className="font-sans text-xs text-charcoal/60 dark:text-cream/60">Our events team will contact you within 24 hours to discuss the details of your <strong>{selectedPackage.title}</strong>.</p>
                </div>
              ) : (
                <>
                  <h3 className="font-serif text-xl font-bold text-primary dark:text-cream mb-1">{selectedPackage.title}</h3>
                  <p className="text-xs text-charcoal/50 dark:text-cream/50 font-sans mb-6">{selectedPackage.subtitle} — <strong className="text-secondary">{selectedPackage.price}</strong></p>

                  <form onSubmit={handleSubmit} className="space-y-4 text-left">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-3xs font-bold text-charcoal/60 dark:text-cream/50 uppercase">Full Name</label>
                        <input required type="text" value={formData.name}
                          onChange={e => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-cream dark:bg-charcoal-light border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream focus:outline-none focus:border-secondary text-xs"
                          placeholder="Your name" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-3xs font-bold text-charcoal/60 dark:text-cream/50 uppercase">Phone</label>
                        <input required type="tel" value={formData.phone}
                          onChange={e => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-cream dark:bg-charcoal-light border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream focus:outline-none focus:border-secondary text-xs"
                          placeholder="10-digit number" />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-3xs font-bold text-charcoal/60 dark:text-cream/50 uppercase">Email</label>
                      <input required type="email" value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-cream dark:bg-charcoal-light border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream focus:outline-none focus:border-secondary text-xs"
                        placeholder="email@example.com" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-3xs font-bold text-charcoal/60 dark:text-cream/50 uppercase">Preferred Date</label>
                        <input type="date" value={formData.date}
                          onChange={e => setFormData({ ...formData, date: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-cream dark:bg-charcoal-light border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream focus:outline-none focus:border-secondary text-xs" />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-3xs font-bold text-charcoal/60 dark:text-cream/50 uppercase">No. of Guests</label>
                        <input type="number" min="1" max="100" value={formData.guests}
                          onChange={e => setFormData({ ...formData, guests: e.target.value })}
                          className="w-full px-3 py-2 rounded-xl bg-cream dark:bg-charcoal-light border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream focus:outline-none focus:border-secondary text-xs"
                          placeholder="e.g. 20" />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-3xs font-bold text-charcoal/60 dark:text-cream/50 uppercase">Special Requirements</label>
                      <textarea rows={3} value={formData.notes}
                        onChange={e => setFormData({ ...formData, notes: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-cream dark:bg-charcoal-light border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream focus:outline-none focus:border-secondary text-xs resize-none"
                        placeholder="Theme, dietary requirements, music preference..." />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-full bg-primary hover:bg-primary-light dark:bg-secondary dark:hover:bg-secondary-dark text-cream dark:text-charcoal font-semibold text-xs transition shadow-md flex items-center justify-center gap-2"
                    >
                      <Send className="w-4 h-4" /> Submit Event Enquiry
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
