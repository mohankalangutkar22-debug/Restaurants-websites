import React, { useState } from 'react';
import { Gift, CreditCard, CheckCircle, Search, Sparkles, Star } from 'lucide-react';
import type { GiftCard } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

const AnimatedGiftCard: React.FC<{ amount: number; code?: string; email?: string }> = ({ amount, code, email }) => (
  <motion.div
    initial={{ rotateY: -15, opacity: 0.5 }}
    animate={{ rotateY: 0, opacity: 1 }}
    transition={{ duration: 0.6, ease: 'easeOut' }}
    className="relative w-full max-w-sm mx-auto rounded-3xl overflow-hidden shadow-2xl select-none"
    style={{ perspective: 1000 }}
  >
    {/* Card background gradient */}
    <div className="bg-gradient-to-br from-primary via-primary-light to-secondary/60 p-6 pb-8 relative">
      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23fff' fill-opacity='0.3'%3E%3Ccircle cx='20' cy='20' r='1'/%3E%3Ccircle cx='0' cy='0' r='1'/%3E%3Ccircle cx='40' cy='0' r='1'/%3E%3Ccircle cx='0' cy='40' r='1'/%3E%3Ccircle cx='40' cy='40' r='1'/%3E%3C/g%3E%3C/svg%3E")` }}
      />

      {/* Card header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="font-serif text-white text-lg font-bold tracking-wide">THE CANOPY DECK</p>
          <p className="text-secondary text-3xs font-sans uppercase tracking-widest font-semibold">Gift Experience Card • Goa</p>
        </div>
        <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center">
          <Gift className="w-5 h-5 text-secondary" />
        </div>
      </div>

      {/* Amount */}
      <div className="mb-6">
        <p className="text-cream/60 text-3xs font-sans uppercase tracking-widest mb-1">Card Value</p>
        <p className="font-serif text-4xl font-bold text-white">₹{amount.toLocaleString('en-IN')}</p>
      </div>

      {/* Stars decor */}
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-3 h-3 fill-secondary/60 text-secondary/60" />
        ))}
      </div>

      {/* Code if available */}
      {code && (
        <div className="bg-white/10 backdrop-blur-xs rounded-xl px-4 py-2.5 inline-block">
          <p className="font-mono text-white font-bold tracking-widest text-sm">{code}</p>
        </div>
      )}

      {/* Footer */}
      <div className="mt-6 pt-4 border-t border-white/15 flex justify-between items-end">
        <div>
          <p className="text-cream/50 text-3xs font-sans">Valid at all dining sessions</p>
          {email && <p className="text-cream/70 text-3xs font-sans mt-0.5">For: {email}</p>}
        </div>
        <Sparkles className="w-5 h-5 text-secondary/60" />
      </div>
    </div>
  </motion.div>
);

export const GiftCards: React.FC = () => {
  // Buy state
  const [buyData, setBuyData] = useState({ email: '', amount: 2500 });
  const [createdCard, setCreatedCard] = useState<GiftCard | null>(null);

  // Check state
  const [checkCode, setCheckCode] = useState('');
  const [checkedCard, setCheckedCard] = useState<GiftCard | null>(null);
  const [checkError, setCheckError] = useState('');

  const handleBuy = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyData.email.trim() || buyData.amount <= 0) return;

    const newCard: GiftCard = {
      id: 'GC-' + Math.floor(100000 + Math.random() * 900000),
      code: 'GC' + Math.floor(100000 + Math.random() * 900000),
      balance: buyData.amount,
      recipientEmail: buyData.email,
      isActive: true,
    };

    // Save locally
    const cards: GiftCard[] = JSON.parse(localStorage.getItem('gift_cards') || '[]');
    cards.push(newCard);
    localStorage.setItem('gift_cards', JSON.stringify(cards));

    setCreatedCard(newCard);
    setBuyData({ email: '', amount: 2500 });
  };

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckError('');
    setCheckedCard(null);

    if (!checkCode.trim()) return;

    const cards: GiftCard[] = JSON.parse(localStorage.getItem('gift_cards') || '[]');
    const match = cards.find((c) => c.code.toLowerCase() === checkCode.trim().toLowerCase());

    if (match) {
      setCheckedCard(match);
    } else {
      setCheckError('Invalid Gift Card code. Please check and try again.');
    }
  };

  return (
    <section id="giftcards" className="py-24 bg-cream/30 dark:bg-charcoal-dark border-t border-timber/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 font-sans">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold tracking-widest text-secondary uppercase flex items-center justify-center gap-2">
            <Gift className="w-3.5 h-3.5" /> GIFT AN EXPERIENCE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-primary dark:text-cream">
            The Canopy Gift Cards
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/70 dark:text-cream-dark/70 font-light">
            Share the joy of fresh woodfired Goan delicacies and river views with friends and family.
          </p>
        </div>

        {/* Animated preview card — centered at top */}
        <div className="mb-16 max-w-xs mx-auto">
          <AnimatedGiftCard amount={buyData.amount || 2500} />
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left items-start">
          
          {/* Left panel: Purchase Voucher */}
          <div className="bg-cream dark:bg-charcoal-light rounded-3xl p-8 border border-timber/10 shadow-xs space-y-6">
            <h3 className="font-serif text-lg font-bold text-primary dark:text-cream flex items-center gap-2">
              <Gift className="w-5 h-5 text-secondary" /> Purchase Gift Card
            </h3>

            <AnimatePresence mode="wait">
              {!createdCard ? (
                <motion.form
                  key="purchase-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleBuy}
                  className="space-y-4"
                >
                  <div className="space-y-1.5">
                    <label className="text-3xs font-bold text-charcoal/60 dark:text-cream/50 uppercase">Recipient Email</label>
                    <input
                      type="email"
                      required
                      value={buyData.email}
                      onChange={(e) => setBuyData({ ...buyData, email: e.target.value })}
                      className="w-full px-4 py-2.5 text-xs rounded-xl bg-cream-light dark:bg-charcoal border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream focus:outline-none focus:border-secondary"
                      placeholder="friend@email.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-3xs font-bold text-charcoal/60 dark:text-cream/50 uppercase">Voucher Amount (INR)</label>
                    <div className="grid grid-cols-4 gap-2">
                      {[1000, 2500, 5000, 10000].map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setBuyData({ ...buyData, amount: val })}
                          className={`py-2.5 text-2xs font-semibold rounded-xl border transition-all ${
                            buyData.amount === val
                              ? 'border-primary bg-primary/8 dark:border-secondary dark:bg-secondary/8 text-primary dark:text-secondary shadow-sm'
                              : 'border-timber/10 bg-transparent text-charcoal/60 dark:text-cream/50 hover:border-timber/30'
                          }`}
                        >
                          ₹{val >= 1000 ? `${val / 1000}K` : val}
                        </button>
                      ))}
                    </div>
                    <p className="text-3xs text-charcoal/50 dark:text-cream/40 font-sans italic">
                      Redeemable at dine-in, takeaway, and events.
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-primary hover:bg-primary-light dark:bg-secondary dark:hover:bg-secondary-light text-cream dark:text-charcoal font-semibold text-xs rounded-full transition shadow flex items-center justify-center gap-2"
                  >
                    <CreditCard className="w-4 h-4" /> Secure Payment Checkout
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="purchase-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-4"
                >
                  <AnimatedGiftCard
                    amount={createdCard.balance}
                    code={createdCard.code}
                    email={createdCard.recipientEmail}
                  />

                  <div className="text-center space-y-2 pt-2">
                    <h4 className="font-serif text-base font-bold text-primary dark:text-cream flex items-center justify-center gap-2">
                      <CheckCircle className="w-5 h-5 text-green-500" /> Gift Voucher Issued!
                    </h4>
                    <p className="text-3xs text-charcoal/60 dark:text-cream/50 font-sans">
                      Code sent to <strong>{createdCard.recipientEmail}</strong>. Valid for 1 year.
                    </p>
                    <button
                      onClick={() => setCreatedCard(null)}
                      className="mt-2 px-4 py-2 bg-cream dark:bg-charcoal text-charcoal dark:text-cream border border-timber/10 text-xs font-semibold rounded-full transition hover:bg-cream-dark"
                    >
                      Buy Another Voucher
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right panel: Track Voucher Balance */}
          <div className="bg-cream dark:bg-charcoal-light rounded-3xl p-8 border border-timber/10 shadow-xs space-y-6">
            <h3 className="font-serif text-lg font-bold text-primary dark:text-cream flex items-center gap-2">
              <Search className="w-5 h-5 text-secondary" /> Verify Voucher Balance
            </h3>

            <form onSubmit={handleCheck} className="flex gap-2">
              <input
                type="text"
                required
                value={checkCode}
                onChange={(e) => setCheckCode(e.target.value)}
                placeholder="Enter Code (e.g. GC123456)"
                className="flex-1 px-4 py-2 text-xs rounded-xl bg-cream-light dark:bg-charcoal border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream focus:outline-none focus:border-secondary"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-primary text-cream dark:bg-secondary dark:text-charcoal font-semibold text-xs rounded-xl transition shrink-0"
              >
                Verify
              </button>
            </form>

            {checkError && <p className="text-red-500 text-3xs font-semibold">{checkError}</p>}

            <AnimatePresence>
              {checkedCard && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <AnimatedGiftCard
                    amount={checkedCard.balance}
                    code={checkedCard.code}
                    email={checkedCard.recipientEmail}
                  />
                  <div className="p-4 rounded-xl bg-cream-light dark:bg-charcoal border border-timber/5 text-xs space-y-2 text-left">
                    <p className="flex justify-between">
                      <span className="text-charcoal/60">Voucher Status:</span>
                      <span className="font-bold text-green-600 dark:text-green-400">ACTIVE &amp; READY</span>
                    </p>
                    <p className="flex justify-between">
                      <span className="text-charcoal/60">Current Value:</span>
                      <span className="font-serif text-sm font-bold text-primary dark:text-secondary">₹{checkedCard.balance}</span>
                    </p>
                    <p className="flex justify-between font-sans">
                      <span className="text-charcoal/50">Delivered to:</span>
                      <span>{checkedCard.recipientEmail}</span>
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Info blocks */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {[
                { icon: '🎁', title: 'Digital Delivery', desc: 'Instant email delivery' },
                { icon: '📅', title: '1 Year Validity', desc: 'Use anytime you like' },
                { icon: '🍽️', title: 'All Occasions', desc: 'Dine-in & events' },
                { icon: '♻️', title: 'Eco Voucher', desc: 'No plastic, digital-only' },
              ].map((item) => (
                <div key={item.title} className="bg-cream-light dark:bg-charcoal p-3 rounded-xl text-left border border-timber/5">
                  <span className="text-lg block mb-1">{item.icon}</span>
                  <p className="text-3xs font-bold text-charcoal dark:text-cream">{item.title}</p>
                  <p className="text-4xs text-charcoal/50 dark:text-cream/40 font-light">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
