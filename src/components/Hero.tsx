import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Calendar, Compass, Star } from 'lucide-react';
import { motion } from 'framer-motion';

function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

const StatCounter: React.FC<{ value: number; suffix: string; label: string; started: boolean }> = ({
  value, suffix, label, started,
}) => {
  const count = useCountUp(value, 1800, started);
  return (
    <div className="text-center">
      <p className="font-serif text-3xl sm:text-4xl font-bold text-white">
        {count}{suffix}
      </p>
      <p className="text-3xs font-sans tracking-widest uppercase text-cream/60 font-semibold mt-1">{label}</p>
    </div>
  );
};

export const Hero: React.FC = () => {
  const [statsStarted, setStatsStarted] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-charcoal-dark"
    >
      {/* Background Image with Dark Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(10, 54, 34, 0.45) 0%, rgba(12, 15, 12, 0.92) 100%), url('https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=1920&auto=format&fit=crop&q=80')`,
          backgroundPosition: 'center 30%',
        }}
      />

      {/* Radial green glow overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,_rgba(10,54,34,0.3),_transparent)]" />

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-secondary/20"
            style={{
              width: Math.random() * 6 + 3,
              height: Math.random() * 6 + 3,
              left: `${10 + i * 11}%`,
              top: `${20 + (i % 3) * 20}%`,
            }}
            animate={{
              y: [-10, 10, -10],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 3 + i * 0.7,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-cream flex-1 flex items-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-7 w-full"
        >
          {/* Award pill */}
          <motion.div variants={itemVariants} className="flex items-center justify-center gap-2">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/8 backdrop-blur-xs border border-secondary/20 text-secondary text-3xs font-bold font-sans uppercase tracking-widest">
              <Star className="w-3 h-3 fill-secondary" />
              TripAdvisor Travelers' Choice 2026 • North Goa
            </span>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="font-sans text-xs sm:text-sm font-semibold tracking-widest text-secondary-light uppercase glow-gold"
          >
            TROPICAL GARDEN &amp; RIVERSIDE BISTRO &bull; QUERIM, GOA
          </motion.p>

          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-tight text-white"
          >
            Lush Outdoor Dining <br />
            <span className="italic text-secondary font-medium">Under the Canopy</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="max-w-2xl mx-auto font-sans text-sm sm:text-base md:text-lg text-cream-dark/90 font-light leading-relaxed"
          >
            Savor fresh, woodfired Goan-fusion creations and river-catch delicacies.
            Experience pure culinary serenity sheltered beneath ancient mango groves near the tranquil Terekhol River.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
          >
            <button
              onClick={() => scrollToSection('#reservations')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-secondary hover:bg-secondary-dark text-charcoal font-bold text-sm transition-all duration-300 shadow-lg transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Calendar className="w-4 h-4" /> Book a Table
            </button>
            <button
              onClick={() => scrollToSection('#menu')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-transparent border border-cream/30 hover:border-cream text-cream font-semibold text-sm transition-all duration-300 backdrop-blur-xs hover:bg-cream/8"
            >
              <Compass className="w-4 h-4" /> Explore Menu
            </button>
          </motion.div>

          {/* Divider */}
          <motion.div variants={itemVariants} className="pt-8">
            <div className="h-px w-24 bg-secondary/30 mx-auto mb-6" />
          </motion.div>
        </motion.div>
      </div>

      {/* Stats Bar at bottom */}
      <div ref={statsRef} className="relative z-10 w-full border-t border-white/8 bg-charcoal-dark/60 backdrop-blur-xs">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 md:divide-x divide-white/10">
          <StatCounter value={2018} suffix="" label="Est. Year" started={statsStarted} />
          <StatCounter value={100} suffix="%" label="Local Produce" started={statsStarted} />
          <StatCounter value={20} suffix="+" label="Signature Dishes" started={statsStarted} />
          <StatCounter value={4800} suffix="+" label="Happy Guests Served" started={statsStarted} />
        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1, repeat: Infinity, repeatType: 'reverse' }}
        onClick={() => scrollToSection('#about')}
        className="absolute bottom-24 left-1/2 transform -translate-x-1/2 z-20 cursor-pointer text-cream/50 hover:text-cream transition flex flex-col items-center space-y-1"
      >
        <span className="text-3xs font-sans tracking-widest uppercase font-semibold">Discover More</span>
        <ChevronDown className="w-5 h-5" />
      </motion.div>
    </section>
  );
};
