import React, { useState } from 'react';
import { CreditCard, Smartphone, CheckCircle, Sparkles, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  totalAmount: number;
  onOrderSuccess: (orderId: string, pointsEarned: number) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  totalAmount,
  onOrderSuccess,
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi'>('card');
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvv: '' });
  const [upiId, setUpiId] = useState('');
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [createdOrderId, setCreatedOrderId] = useState('');
  const [earnedPoints, setEarnedPoints] = useState(0);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);

    // Simulate payment transaction delays
    setTimeout(() => {
      setProcessing(false);
      setSuccess(true);
      const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
      const points = Math.floor(totalAmount / 10); // 1 point per 10 rupees spent
      setCreatedOrderId(orderId);
      setEarnedPoints(points);
      onOrderSuccess(orderId, points);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans">
          
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-charcoal-dark/70 backdrop-blur-xs"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-cream-light dark:bg-charcoal rounded-3xl p-8 overflow-hidden shadow-2xl z-10 border border-timber/10 text-center"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-charcoal/60 dark:text-cream/60 hover:text-primary text-xl font-bold"
            >
              &times;
            </button>

            {!success ? (
              <form onSubmit={handlePay} className="space-y-6 text-left">
                <div>
                  <span className="text-3xs font-bold tracking-widest text-secondary font-sans uppercase">SECURED INTEGRATION</span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary dark:text-cream mt-1">Payment Checkout</h3>
                  <p className="text-3xs text-charcoal/60 dark:text-cream/50 mt-0.5">Amount to pay: <strong className="text-primary dark:text-secondary">₹{totalAmount}</strong></p>
                </div>

                {/* Gateway Toggle */}
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-2xl border flex items-center justify-center gap-2 text-xs font-semibold transition ${
                      paymentMethod === 'card'
                        ? 'border-primary bg-primary/5 dark:border-secondary dark:bg-secondary/5 text-primary dark:text-secondary'
                        : 'border-timber/10 bg-transparent text-charcoal/60 dark:text-cream/60'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" /> Card (Stripe)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`p-3 rounded-2xl border flex items-center justify-center gap-2 text-xs font-semibold transition ${
                      paymentMethod === 'upi'
                        ? 'border-primary bg-primary/5 dark:border-secondary dark:bg-secondary/5 text-primary dark:text-secondary'
                        : 'border-timber/10 bg-transparent text-charcoal/60 dark:text-cream/60'
                    }`}
                  >
                    <Smartphone className="w-4 h-4" /> UPI (Razorpay)
                  </button>
                </div>

                {/* Processing Spinner State */}
                {processing ? (
                  <div className="py-12 flex flex-col items-center justify-center space-y-4">
                    <Loader2 className="w-10 h-10 text-primary dark:text-secondary animate-spin" />
                    <p className="text-xs text-charcoal/60 dark:text-cream/50 font-sans">
                      {paymentMethod === 'card' ? 'Connecting to Stripe secure server...' : 'Waiting for UPI phone validation request...'}
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Method details fields */}
                    {paymentMethod === 'card' ? (
                      <div className="space-y-4">
                        <div className="space-y-1.5">
                          <label className="text-3xs font-bold text-charcoal/60 dark:text-cream/50 uppercase tracking-wide">Card Number</label>
                          <input
                            type="text"
                            required
                            maxLength={16}
                            value={cardDetails.number}
                            onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value.replace(/[^0-9]/g, '') })}
                            placeholder="4111 2222 3333 4444"
                            className="w-full px-4 py-2.5 rounded-xl bg-cream dark:bg-charcoal-light border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream text-xs focus:outline-none focus:border-secondary"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-3xs font-bold text-charcoal/60 dark:text-cream/50 uppercase tracking-wide">Expiry Date</label>
                            <input
                              type="text"
                              required
                              maxLength={5}
                              placeholder="MM/YY"
                              value={cardDetails.expiry}
                              onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                              className="w-full px-4 py-2.5 rounded-xl bg-cream dark:bg-charcoal-light border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream text-xs focus:outline-none"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-3xs font-bold text-charcoal/60 dark:text-cream/50 uppercase tracking-wide">CVV Code</label>
                            <input
                              type="password"
                              required
                              maxLength={3}
                              placeholder="123"
                              value={cardDetails.cvv}
                              onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value.replace(/[^0-9]/g, '') })}
                              className="w-full px-4 py-2.5 rounded-xl bg-cream dark:bg-charcoal-light border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream text-xs focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        <label className="text-3xs font-bold text-charcoal/60 dark:text-cream/50 uppercase tracking-wide">UPI Virtual ID</label>
                        <input
                          type="text"
                          required
                          value={upiId}
                          onChange={(e) => setUpiId(e.target.value)}
                          placeholder="username@okaxis"
                          className="w-full px-4 py-2.5 rounded-xl bg-cream dark:bg-charcoal-light border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream text-xs focus:outline-none focus:border-secondary"
                        />
                      </div>
                    )}

                    {/* Pay Button */}
                    <button
                      type="submit"
                      className="w-full py-3.5 text-center rounded-full bg-primary hover:bg-primary-light dark:bg-secondary dark:hover:bg-secondary-light text-cream dark:text-charcoal font-semibold text-xs transition duration-300 shadow-md active:scale-95"
                    >
                      Authorize Payment of ₹{totalAmount}
                    </button>
                  </>
                )}
              </form>
            ) : (
              // Success Receipt Screen
              <div className="space-y-6">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-950/40 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400 animate-bounce" />
                </div>

                <div className="space-y-1">
                  <span className="text-3xs font-bold tracking-widest text-green-600 font-sans uppercase">Transaction Approved</span>
                  <h3 className="font-serif text-2xl font-bold text-primary dark:text-cream">Order Confirmed!</h3>
                  <p className="text-3xs text-charcoal/60 dark:text-cream/50">Receipt Reference: <strong className="text-primary dark:text-secondary">{createdOrderId}</strong></p>
                </div>

                <div className="p-5 rounded-2xl bg-cream dark:bg-charcoal-light border border-timber/5 text-left text-xs space-y-2.5 font-sans">
                  <p className="flex justify-between"><span className="text-charcoal/60">Estimated Prep Time:</span> <span className="font-semibold text-primary dark:text-secondary">25 - 30 minutes</span></p>
                  <p className="flex justify-between"><span className="text-charcoal/60">Loyalty Points Earned:</span> <span className="font-semibold text-green-600 dark:text-green-400 flex items-center gap-0.5"><Sparkles className="w-3.5 h-3.5" /> +{earnedPoints} pts</span></p>
                  <p className="flex justify-between"><span className="text-charcoal/60">Bonus Reward Coupon:</span> <span className="font-bold text-charcoal dark:text-cream bg-secondary/15 px-2 py-0.5 rounded font-mono uppercase">CANOPY10</span></p>
                  <p className="text-4xs text-charcoal/50 dark:text-cream/50 text-center mt-3 pt-2 border-t border-timber/5 leading-relaxed">
                    A copy of this invoice has been sent to your email. Show your reference code at the counter for pickup orders.
                  </p>
                </div>

                <button
                  onClick={onClose}
                  className="w-full py-3.5 rounded-full bg-cream hover:bg-cream-dark text-charcoal border border-timber/10 font-semibold text-xs transition"
                >
                  Return to Menu
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
