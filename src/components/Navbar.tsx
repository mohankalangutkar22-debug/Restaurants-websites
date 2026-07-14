import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, User, LogOut, ShieldAlert, Sparkles } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  currentUser: { name: string; role: string; points: number } | null;
  onLogin: (role: 'ADMIN' | 'CUSTOMER' | null) => void;
  activeTab: 'site' | 'customer' | 'admin';
  setActiveTab: (tab: 'site' | 'customer' | 'admin') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  currentUser,
  onLogin,
  activeTab,
  setActiveTab,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Menu', href: '#menu' },
    { label: 'Reserve', href: '#reservations' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Events', href: '#events' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Blog', href: '#blog' },
    { label: 'Find Us', href: '#location' },
  ];

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    setActiveTab('site');
    setTimeout(() => {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass-effect py-3 shadow-md' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 cursor-pointer" onClick={() => { setActiveTab('site'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <span className="font-serif text-2xl font-bold tracking-wider text-primary dark:text-cream">
              THE CANOPY
            </span>
            <span className="block font-sans text-xxs tracking-widest text-secondary-dark dark:text-secondary glow-gold text-right uppercase">
              DECK &bull; GOA
            </span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-8">
            {activeTab === 'site' && navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleLinkClick(link.href)}
                className="font-sans text-sm font-medium text-charcoal/80 dark:text-cream/80 hover:text-primary dark:hover:text-secondary transition-all duration-300 relative group"
              >
                {link.label}
                <span className="absolute bottom-[-4px] left-0 w-0 h-[2px] bg-secondary transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
            {activeTab !== 'site' && (
              <button
                onClick={() => setActiveTab('site')}
                className="font-sans text-sm font-semibold text-primary dark:text-secondary hover:underline"
              >
                &larr; Back to Main Website
              </button>
            )}
          </div>

          {/* Controls & Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            <ThemeToggle />

            {/* Shopping Cart */}
            <button
              onClick={onOpenCart}
              className="relative p-2 rounded-full text-charcoal/80 dark:text-cream/80 hover:text-primary dark:hover:text-secondary transition-all"
              aria-label="Open Shopping Cart"
            >
              <ShoppingBag className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-cream bg-secondary rounded-full transform translate-x-1/2 -translate-y-1/2">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Auth Buttons */}
            {currentUser ? (
              <div className="flex items-center space-x-3 bg-secondary/10 dark:bg-primary/20 p-1.5 pl-3 rounded-full border border-timber/10">
                <div className="text-right">
                  <p className="text-xs font-semibold text-charcoal dark:text-cream leading-3">
                    {currentUser.name}
                  </p>
                  <p className="text-3xs text-secondary-dark dark:text-secondary font-bold flex items-center justify-end">
                    {currentUser.role === 'ADMIN' ? (
                      <span className="flex items-center gap-1"><ShieldAlert className="w-3 h-3 text-red-500" /> Admin</span>
                    ) : (
                      <span className="flex items-center gap-0.5"><Sparkles className="w-2.5 h-2.5" /> {currentUser.points} Pts</span>
                    )}
                  </p>
                </div>
                
                {/* Toggles Dashboard based on Role */}
                <button
                  onClick={() => setActiveTab(currentUser.role === 'ADMIN' ? 'admin' : 'customer')}
                  className="p-1.5 rounded-full bg-primary text-cream dark:bg-secondary dark:text-charcoal hover:opacity-90 transition"
                  title="Go to Dashboard"
                >
                  <User className="w-4 h-4" />
                </button>
                
                <button
                  onClick={() => onLogin(null)}
                  className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-full transition"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onLogin('CUSTOMER')}
                  className="px-4 py-1.5 rounded-full text-xs font-semibold border border-primary text-primary dark:border-secondary dark:text-secondary hover:bg-primary hover:text-cream dark:hover:bg-secondary dark:hover:text-charcoal transition duration-300"
                >
                  Customer Login
                </button>
                <button
                  onClick={() => onLogin('ADMIN')}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold bg-primary text-cream hover:bg-primary-light transition duration-300"
                >
                  Staff Portal
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden flex items-center space-x-3">
            <ThemeToggle />
            <button
              onClick={onOpenCart}
              className="relative p-2 text-charcoal/80 dark:text-cream/80 hover:text-primary"
            >
              <ShoppingBag className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-2xs font-bold leading-none text-cream bg-secondary rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-charcoal/80 dark:text-cream/80 hover:text-primary"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass-effect border-t border-timber/10 shadow-lg overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-3">
              {activeTab === 'site' && navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => handleLinkClick(link.href)}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-charcoal/80 dark:text-cream/80 hover:text-primary dark:hover:text-secondary rounded-md"
                >
                  {link.label}
                </button>
              ))}
              {activeTab !== 'site' && (
                <button
                  onClick={() => { setActiveTab('site'); setIsOpen(false); }}
                  className="block w-full text-left px-3 py-2 text-base font-semibold text-primary dark:text-secondary"
                >
                  &larr; Back to Main Website
                </button>
              )}

              <hr className="border-timber/10 my-2" />

              {/* Mobile Auth */}
              {currentUser ? (
                <div className="space-y-2 px-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm font-semibold text-charcoal dark:text-cream">{currentUser.name}</p>
                      <p className="text-xs text-secondary-dark dark:text-secondary font-bold">
                        {currentUser.role === 'ADMIN' ? 'Staff Admin' : `Loyalty Points: ${currentUser.points}`}
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setActiveTab(currentUser.role === 'ADMIN' ? 'admin' : 'customer');
                        setIsOpen(false);
                      }}
                      className="text-xs text-primary dark:text-secondary font-semibold underline"
                    >
                      Dashboard
                    </button>
                  </div>
                  <button
                    onClick={() => { onLogin(null); setIsOpen(false); }}
                    className="flex items-center gap-1.5 text-xs text-red-500 font-semibold"
                  >
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-2 px-3 pt-2">
                  <button
                    onClick={() => { onLogin('CUSTOMER'); setIsOpen(false); }}
                    className="w-full py-2 text-center rounded-full text-xs font-semibold border border-primary text-primary dark:border-secondary dark:text-secondary"
                  >
                    Customer Sign-In
                  </button>
                  <button
                    onClick={() => { onLogin('ADMIN'); setIsOpen(false); }}
                    className="w-full py-2 text-center rounded-full text-xs font-semibold bg-primary text-cream"
                  >
                    Staff Dashboard Access
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
