import React, { useState } from 'react';
import { Send, MapPin, Phone, Mail, Award, CheckCircle } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) return;

    // Save locally
    const newsletter = JSON.parse(localStorage.getItem('newsletter') || '[]');
    newsletter.push(email);
    localStorage.setItem('newsletter', JSON.stringify(newsletter));

    setEmail('');
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
  };

  return (
    <footer className="bg-charcoal text-cream dark:bg-charcoal-dark pt-20 pb-8 border-t border-timber/10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 text-left mb-16">
        
        {/* Brand & Intro column */}
        <div className="lg:col-span-4 space-y-6">
          <div>
            <span className="font-serif text-2xl font-bold tracking-wider text-white">THE CANOPY DECK</span>
            <span className="block font-sans text-4xs tracking-widest text-secondary uppercase glow-gold">Goan Fusion & River Catch &bull; Querim</span>
          </div>
          <p className="text-xs text-cream-dark/80 font-light leading-relaxed">
            Experience premium outdoor garden dining sheltered by historic mango and jackfruit groves near the Terekhol River, Goa. Sustainable, slow-cooked Goan cuisine.
          </p>
          
          {/* Awards */}
          <div className="space-y-2 pt-2 border-t border-timber/20">
            <h4 className="text-4xs font-bold font-sans tracking-widest text-secondary uppercase">Honors & Accolades</h4>
            <div className="flex gap-4">
              <span className="flex items-center gap-1 text-3xs text-cream-dark/90 font-light"><Award className="w-3.5 h-3.5 text-secondary" /> Times Food Award &apos;25</span>
              <span className="flex items-center gap-1 text-3xs text-cream-dark/90 font-light"><Award className="w-3.5 h-3.5 text-secondary" /> TripAdvisor Travelers Choice &apos;26</span>
            </div>
          </div>
        </div>

        {/* Operating hours column */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="text-2xs font-bold font-sans tracking-widest text-secondary uppercase">Dining Hours</h4>
          <ul className="text-xs text-cream-dark/80 space-y-2.5 font-light">
            <li className="flex justify-between"><span>Breakfast:</span> <span className="font-semibold text-white">08:00 AM – 11:30 AM</span></li>
            <li className="flex justify-between"><span>Lunch:</span> <span className="font-semibold text-white">12:30 PM – 04:00 PM</span></li>
            <li className="flex justify-between"><span>Sunset Bar:</span> <span className="font-semibold text-white">04:00 PM – 07:00 PM</span></li>
            <li className="flex justify-between"><span>Dinner:</span> <span className="font-semibold text-white">07:00 PM – 11:00 PM</span></li>
            <li className="text-4xs text-secondary-dark italic mt-2">Open Daily. Reservations recommended.</li>
          </ul>
        </div>

        {/* Contact info column */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-2xs font-bold font-sans tracking-widest text-secondary uppercase">Contact Us</h4>
          <ul className="text-xs text-cream-dark/80 space-y-3 font-light">
            <li className="flex gap-2.5 items-start">
              <MapPin className="w-4 h-4 text-secondary shrink-0" />
              <span>Querim (Keri), Pernem, North Goa, 403524</span>
            </li>
            <li className="flex gap-2.5 items-center">
              <Phone className="w-4 h-4 text-secondary shrink-0" />
              <span>+91 832 221 7890</span>
            </li>
            <li className="flex gap-2.5 items-center">
              <Mail className="w-4 h-4 text-secondary shrink-0" />
              <span>info@canopydeck.com</span>
            </li>
          </ul>
        </div>

        {/* Newsletter column */}
        <div className="lg:col-span-3 space-y-4">
          <h4 className="text-2xs font-bold font-sans tracking-widest text-secondary uppercase">Newsletter</h4>
          <p className="text-xs text-cream-dark/80 font-light leading-relaxed">
            Subscribe for local festival announcements, recipes, and seasonal dining offers.
          </p>

          <form onSubmit={handleSubscribe} className="relative mt-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email address"
              className="w-full pl-4 pr-10 py-2 text-xs rounded-full bg-charcoal-dark border border-timber/25 text-cream placeholder-cream/40 focus:outline-none focus:border-secondary"
            />
            <button
              type="submit"
              className="absolute right-1 top-1/2 transform -translate-y-1/2 p-1.5 bg-secondary text-charcoal rounded-full hover:bg-secondary-dark transition"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
          {success && <p className="text-green-400 text-3xs font-semibold flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Subscribed successfully!</p>}
        </div>

      </div>

      {/* Footer Bottom copyright area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-timber/20 text-center text-4xs text-cream-dark/60 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p>&copy; {new Date().getFullYear()} The Canopy Deck, Goa. All rights reserved. Designed for premium hospitality.</p>
        <div className="flex gap-4">
          <a href="#privacy" className="hover:underline">Privacy Policy</a>
          <a href="#terms" className="hover:underline">Terms of Service</a>
          <a href="#cookies" className="hover:underline">Cookies Policy</a>
        </div>
      </div>
    </footer>
  );
};
