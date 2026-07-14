import React, { useState } from 'react';
import type { CartItem } from '../types';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemoveItem: (id: string) => void;
  onOpenCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onOpenCheckout,
}) => {
  const [orderType, setOrderType] = useState<'pickup' | 'delivery'>('pickup');
  const [address, setAddress] = useState('');

  const subtotal = cartItems.reduce((acc, item) => acc + item.menuItem.price * item.quantity, 0);
  const packagingFee = cartItems.length > 0 ? 30 : 0;
  const deliveryFee = orderType === 'delivery' ? 60 : 0;
  const total = subtotal + packagingFee + deliveryFee;

  const handleWhatsAppOrder = () => {
    if (cartItems.length === 0) return;
    const phone = '919876543210';
    let text = `*New Order - The Canopy Deck*\n\nType: *${orderType.toUpperCase()}*\n`;
    cartItems.forEach((item) => {
      text += `- ${item.menuItem.title} x ${item.quantity} (₹${item.menuItem.price * item.quantity})\n`;
    });
    text += `\nPackaging Fee: ₹${packagingFee}`;
    if (orderType === 'delivery') {
      text += `\nDelivery Fee: ₹${deliveryFee}\nDelivery Address: ${address || 'Not specified'}`;
    }
    text += `\n*Total Amount*: *₹${total}*\n\nPlease confirm my order.`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden font-sans">
          
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-charcoal-dark/60 backdrop-blur-xs"
          />

          {/* Drawer Panel */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="w-screen max-w-md bg-cream-light dark:bg-charcoal border-l border-timber/10 shadow-2xl flex flex-col justify-between"
            >
              
              {/* Header */}
              <div className="p-6 border-b border-timber/10 flex justify-between items-center bg-cream dark:bg-charcoal-light">
                <h3 className="font-serif text-lg font-bold text-primary dark:text-cream flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-secondary" /> Your Order
                </h3>
                <button
                  onClick={onClose}
                  className="p-1 rounded-full text-charcoal/60 dark:text-cream/60 hover:bg-secondary/15 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                
                {/* Order Type Toggle */}
                {cartItems.length > 0 && (
                  <div className="bg-cream dark:bg-charcoal-light rounded-2xl p-1.5 border border-timber/10 flex">
                    <button
                      onClick={() => setOrderType('pickup')}
                      className={`flex-1 py-2 text-xs font-semibold rounded-xl transition ${
                        orderType === 'pickup'
                          ? 'bg-primary text-cream dark:bg-secondary dark:text-charcoal shadow-xs'
                          : 'text-charcoal/60 dark:text-cream/60 hover:text-primary'
                      }`}
                    >
                      Self Pickup (15 mins)
                    </button>
                    <button
                      onClick={() => setOrderType('delivery')}
                      className={`flex-1 py-2 text-xs font-semibold rounded-xl transition ${
                        orderType === 'delivery'
                          ? 'bg-primary text-cream dark:bg-secondary dark:text-charcoal shadow-xs'
                          : 'text-charcoal/60 dark:text-cream/60 hover:text-primary'
                      }`}
                    >
                      Delivery (Goa Local)
                    </button>
                  </div>
                )}

                {/* Delivery details if selected */}
                {orderType === 'delivery' && cartItems.length > 0 && (
                  <div className="space-y-1.5 text-left">
                    <label className="text-3xs font-bold text-charcoal/60 dark:text-cream/50 uppercase tracking-wide">Delivery Address (within 10km)</label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Hotel name, room no, near landmark..."
                      className="w-full px-4 py-2 text-xs rounded-xl bg-cream dark:bg-charcoal border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream focus:outline-none focus:border-secondary"
                    />
                  </div>
                )}

                {/* Cart Items List */}
                <div className="space-y-4">
                  {cartItems.length > 0 ? (
                    cartItems.map((item) => (
                      <div
                        key={item.menuItem.id}
                        className="flex gap-4 p-3 bg-cream dark:bg-charcoal-light rounded-2xl border border-timber/5 items-center justify-between text-left"
                      >
                        <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-timber/10">
                          <img src={item.menuItem.image} alt={item.menuItem.title} className="w-full h-full object-cover" />
                        </div>

                        <div className="flex-1 space-y-1">
                          <h4 className="text-xs font-bold text-charcoal dark:text-cream line-clamp-1">{item.menuItem.title}</h4>
                          <p className="text-xs font-serif text-secondary-dark dark:text-secondary">₹{item.menuItem.price * item.quantity}</p>
                          
                          {/* Quantity selector */}
                          <div className="flex items-center gap-2 pt-1">
                            <button
                              onClick={() => onUpdateQuantity(item.menuItem.id, item.quantity - 1)}
                              className="p-1 rounded-full border border-timber/10 text-charcoal/60 dark:text-cream/60 hover:bg-secondary/15"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-semibold w-4 text-center">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity(item.menuItem.id, item.quantity + 1)}
                              className="p-1 rounded-full border border-timber/10 text-charcoal/60 dark:text-cream/60 hover:bg-secondary/15"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>

                        {/* Trash Button */}
                        <button
                          onClick={() => onRemoveItem(item.menuItem.id)}
                          className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-full transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="py-20 text-center space-y-3">
                      <ShoppingBag className="w-12 h-12 text-charcoal/20 mx-auto" />
                      <p className="font-serif text-base font-semibold text-charcoal/50 dark:text-cream/50">Your basket is empty</p>
                      <button onClick={onClose} className="text-xs text-primary dark:text-secondary underline font-semibold">Start Adding Dishes</button>
                    </div>
                  )}
                </div>

              </div>

              {/* Footer Billing Details */}
              {cartItems.length > 0 && (
                <div className="p-6 border-t border-timber/10 space-y-4 bg-cream dark:bg-charcoal-light">
                  <div className="text-left text-xs space-y-2">
                    <div className="flex justify-between"><span className="text-charcoal/60">Subtotal:</span> <span className="font-semibold">₹{subtotal}</span></div>
                    <div className="flex justify-between"><span className="text-charcoal/60">Packaging Fee:</span> <span className="font-semibold">₹{packagingFee}</span></div>
                    {orderType === 'delivery' && (
                      <div className="flex justify-between"><span className="text-charcoal/60">Delivery Fee:</span> <span className="font-semibold">₹{deliveryFee}</span></div>
                    )}
                    <hr className="border-timber/5 my-1" />
                    <div className="flex justify-between text-sm font-bold text-primary dark:text-secondary">
                      <span>Total Amount:</span>
                      <span>₹{total}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={handleWhatsAppOrder}
                      className="py-3 px-2 rounded-full border border-emerald-600 text-emerald-600 dark:border-emerald-500 dark:text-emerald-400 font-semibold text-xs transition hover:bg-emerald-50 dark:hover:bg-emerald-950/20"
                    >
                      Order via WhatsApp
                    </button>
                    
                    <button
                      onClick={onOpenCheckout}
                      className="py-3 px-2 rounded-full bg-primary hover:bg-primary-light dark:bg-secondary dark:hover:bg-secondary-light text-cream dark:text-charcoal font-semibold text-xs transition shadow-md flex items-center justify-center gap-1.5"
                    >
                      Checkout Pay <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

            </motion.div>
          </div>

        </div>
      )}
    </AnimatePresence>
  );
};
