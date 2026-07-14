import React, { useState } from 'react';
import { MapPin, Phone, Clock, Navigation, Car, Ship, TreePine, Copy, CheckCheck } from 'lucide-react';
import { motion } from 'framer-motion';

interface TransportOption {
  icon: React.ReactNode;
  title: string;
  desc: string;
  time: string;
}

export const LocationMap: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const coords = '15.7194° N, 73.6934° E';

  const handleCopy = () => {
    navigator.clipboard.writeText(coords).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  const transportOptions: TransportOption[] = [
    {
      icon: <Car className="w-5 h-5 text-secondary" />,
      title: 'By Car / Bike',
      desc: 'Take NH 66 towards Pernem, turn at Querim (Keri) signboard. Free parking at our compound.',
      time: '~25 min from Mapusa',
    },
    {
      icon: <Ship className="w-5 h-5 text-secondary" />,
      title: 'From Tiracol',
      desc: 'Take the Terekhol River ferry crossing from Fort Tiracol — a scenic 5-minute boat ride.',
      time: '~5 min by ferry',
    },
    {
      icon: <TreePine className="w-5 h-5 text-secondary" />,
      title: 'Walking',
      desc: 'We are just a 300m walk from the Querim Ferry Terminal through the Casuarina pine grove.',
      time: '5 min on foot',
    },
  ];

  const openGoogleMaps = () => {
    window.open('https://maps.google.com/?q=15.7194,73.6934', '_blank');
  };

  return (
    <section id="location" className="py-24 bg-cream-light dark:bg-charcoal border-t border-timber/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold font-sans tracking-widest text-secondary uppercase flex items-center justify-center gap-2">
            <MapPin className="w-3.5 h-3.5" /> FIND US
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-primary dark:text-cream">
            How to Reach Us
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/70 dark:text-cream-dark/70 font-light">
            Nestled in the serene village of Querim, 300m from the Terekhol River Ferry — accessible by road, bike, or even boat.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* Map Embed */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 rounded-3xl overflow-hidden border border-timber/10 shadow-lg relative"
          >
            {/* Embedded Google Maps iframe */}
            <iframe
              title="The Canopy Deck Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3819.4382695484174!2d73.69008147489857!3d15.719412584793124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbfee2be5daadad%3A0xa50c73ded5f3ac0f!2sQuerim%20Beach!5e0!3m2!1sen!2sin!4v1720944000000!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full"
            />

            {/* Overlay CTA */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-charcoal/80 to-transparent p-6 flex items-end justify-between">
              <div className="text-left">
                <p className="text-white font-serif text-sm font-bold">The Canopy Deck</p>
                <p className="text-cream-dark/80 font-sans text-xs mt-0.5">Querim (Keri), Pernem, North Goa 403524</p>
              </div>
              <button
                onClick={openGoogleMaps}
                className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-secondary hover:bg-secondary-dark text-charcoal font-semibold text-xs transition shadow-md shrink-0"
              >
                <Navigation className="w-3.5 h-3.5" /> Navigate
              </button>
            </div>
          </motion.div>

          {/* Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 space-y-5"
          >

            {/* Address Card */}
            <div className="bg-cream dark:bg-charcoal-light rounded-2xl p-6 border border-timber/5 space-y-4">
              <h3 className="font-serif text-base font-bold text-primary dark:text-cream flex items-center gap-2">
                <MapPin className="w-4 h-4 text-secondary" /> Address & Coordinates
              </h3>
              <div className="space-y-2 text-xs font-sans text-charcoal/75 dark:text-cream-dark/75">
                <p className="font-medium">Querim (Keri), Pernem Taluka,<br />North Goa, Goa — 403 524</p>
                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-timber/10">
                  <span className="text-charcoal/50 dark:text-cream/40 font-mono text-xs flex-1">{coords}</span>
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1 text-xs font-semibold text-secondary hover:text-secondary-dark transition"
                    title="Copy coordinates"
                  >
                    {copied ? <CheckCheck className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </div>
            </div>

            {/* Hours Card */}
            <div className="bg-cream dark:bg-charcoal-light rounded-2xl p-6 border border-timber/5 space-y-3">
              <h3 className="font-serif text-base font-bold text-primary dark:text-cream flex items-center gap-2">
                <Clock className="w-4 h-4 text-secondary" /> Opening Hours
              </h3>
              <ul className="space-y-2 text-xs font-sans">
                {[
                  { label: 'Breakfast', time: '8:00 AM – 11:30 AM' },
                  { label: 'Lunch', time: '12:30 PM – 4:00 PM' },
                  { label: 'Sunset Bar', time: '4:00 PM – 7:00 PM' },
                  { label: 'Dinner', time: '7:00 PM – 11:00 PM' },
                ].map((slot) => (
                  <li key={slot.label} className="flex justify-between items-center">
                    <span className="text-charcoal/60 dark:text-cream/50">{slot.label}</span>
                    <span className="font-semibold text-charcoal dark:text-cream">{slot.time}</span>
                  </li>
                ))}
                <li className="text-secondary-dark text-3xs italic font-light pt-1 border-t border-timber/10">
                  Open 7 days a week, all year round.
                </li>
              </ul>
            </div>

            {/* Phone */}
            <div className="bg-cream dark:bg-charcoal-light rounded-2xl p-5 border border-timber/5 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-secondary/15 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <p className="text-3xs font-bold text-charcoal/50 dark:text-cream/40 uppercase tracking-widest font-sans mb-0.5">Reservations & Enquiries</p>
                <a href="tel:+918322217890" className="font-serif text-base font-bold text-primary dark:text-secondary hover:underline">+91 832 221 7890</a>
              </div>
            </div>

            {/* Transport Options */}
            <div className="bg-cream dark:bg-charcoal-light rounded-2xl p-6 border border-timber/5 space-y-4">
              <h3 className="font-serif text-base font-bold text-primary dark:text-cream">How to Get Here</h3>
              <div className="space-y-4">
                {transportOptions.map((opt) => (
                  <div key={opt.title} className="flex items-start gap-3">
                    <div className="w-9 h-9 bg-secondary/10 rounded-xl flex items-center justify-center shrink-0 mt-0.5">
                      {opt.icon}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-charcoal dark:text-cream">{opt.title}</p>
                      <p className="text-3xs text-charcoal/60 dark:text-cream/55 font-sans leading-relaxed">{opt.desc}</p>
                      <p className="text-3xs text-secondary-dark dark:text-secondary font-semibold mt-0.5">{opt.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
