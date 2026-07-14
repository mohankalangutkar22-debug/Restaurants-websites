import React, { useState, useEffect } from 'react';
import type { Booking, User } from '../types';
import { Sparkles, Calendar, Receipt, Award, Ban, HelpCircle } from 'lucide-react';

interface CustomerDashboardProps {
  currentUser: User;
  onBackToSite: () => void;
}

interface OrderHistory {
  id: string;
  date: string;
  total: number;
  itemsCount: number;
  status: string;
}

export const CustomerDashboard: React.FC<CustomerDashboardProps> = ({ currentUser, onBackToSite }) => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [orders, setOrders] = useState<OrderHistory[]>([]);

  useEffect(() => {
    // Load bookings matching current user email
    const allBookings: Booking[] = JSON.parse(localStorage.getItem('bookings') || '[]');
    const matches = allBookings.filter(
      (b) => b.email.toLowerCase() === currentUser.email.toLowerCase()
    );
    setBookings(matches.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));

    // Load orders
    const allOrders: OrderHistory[] = JSON.parse(localStorage.getItem('orders') || '[]');
    setOrders(allOrders);
  }, [currentUser]);

  const handleCancelBooking = (bookingId: string) => {
    const allBookings: Booking[] = JSON.parse(localStorage.getItem('bookings') || '[]');
    const updated = allBookings.map((b) => {
      if (b.id === bookingId) {
        return { ...b, status: 'CANCELLED' as const };
      }
      return b;
    });
    localStorage.setItem('bookings', JSON.stringify(updated));

    // Update local state
    setBookings(
      bookings.map((b) => (b.id === bookingId ? { ...b, status: 'CANCELLED' } : b))
    );
  };

  const getTierThreshold = (tier: string) => {
    switch (tier) {
      case 'BRONZE': return { max: 500, next: 'SILVER' };
      case 'SILVER': return { max: 1500, next: 'GOLD' };
      case 'GOLD': return { max: 4000, next: 'PLATINUM' };
      default: return { max: 9999, next: 'MAX' };
    }
  };

  const threshold = getTierThreshold(currentUser.tier);
  const progressPercent = Math.min(100, (currentUser.points / threshold.max) * 100);

  return (
    <section className="py-28 min-h-screen bg-cream-light dark:bg-charcoal font-sans text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-timber/10">
          <div>
            <span className="text-xs font-bold tracking-widest text-secondary font-sans uppercase">CUSTOMER PORTAL</span>
            <h2 className="font-serif text-3xl font-bold text-primary dark:text-cream mt-1">Welcome back, {currentUser.name}</h2>
          </div>
          <button
            onClick={onBackToSite}
            className="text-xs font-semibold text-primary dark:text-secondary hover:underline self-start"
          >
            &larr; Return to Dining Website
          </button>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left panel: Loyalty & Profile summary */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Loyalty tier card */}
            <div className="bg-cream dark:bg-charcoal-light rounded-3xl p-6 border border-timber/10 shadow-xs relative overflow-hidden">
              {/* Background ambient light */}
              <div className="absolute right-0 top-0 w-24 h-24 bg-secondary/10 rounded-full blur-xl"></div>
              
              <div className="flex justify-between items-center mb-6">
                <span className="text-3xs font-bold font-sans tracking-widest text-charcoal/50 dark:text-cream/50 uppercase">Loyalty Reward Account</span>
                <Award className="w-6 h-6 text-accent-gold" />
              </div>

              <p className="text-xs font-light text-charcoal/60 dark:text-cream/50">Membership Level</p>
              <h3 className="font-serif text-2xl font-bold text-primary dark:text-secondary uppercase mt-0.5">{currentUser.tier} Tier</h3>
              
              <div className="mt-6 space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-charcoal/70">Points Balance:</span>
                  <span className="text-primary dark:text-secondary flex items-center gap-0.5"><Sparkles className="w-3.5 h-3.5" /> {currentUser.points} pts</span>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-cream-dark dark:bg-charcoal h-2 rounded-full overflow-hidden">
                  <div className="bg-primary dark:bg-secondary h-full" style={{ width: `${progressPercent}%` }} />
                </div>
                
                {threshold.next !== 'MAX' ? (
                  <p className="text-4xs text-charcoal/50 dark:text-cream/40 font-sans">
                    Earn {threshold.max - currentUser.points} more points to reach <strong className="uppercase">{threshold.next}</strong> tier.
                  </p>
                ) : (
                  <p className="text-4xs text-green-600 font-sans">You have unlocked our highest Elite membership tier!</p>
                )}
              </div>
            </div>

            {/* Coupons Card */}
            <div className="bg-cream dark:bg-charcoal-light rounded-3xl p-6 border border-timber/10 shadow-xs text-left">
              <h4 className="text-xs font-bold tracking-widest text-secondary font-sans uppercase mb-4">Your Active Rewards</h4>
              <div className="space-y-3">
                <div className="p-3.5 rounded-xl border border-dashed border-timber/20 bg-secondary/5 flex justify-between items-center">
                  <div>
                    <p className="text-xs font-bold text-charcoal dark:text-cream">10% Welcome Discount</p>
                    <p className="text-4xs text-charcoal/50 mt-0.5">Use on next ordering checkouts</p>
                  </div>
                  <span className="font-mono text-xs font-bold text-primary dark:text-secondary bg-cream-dark dark:bg-charcoal px-2 py-0.5 rounded uppercase">CANOPY10</span>
                </div>
                
                <div className="p-3.5 rounded-xl border border-dashed border-timber/20 bg-transparent flex justify-between items-center opacity-60">
                  <div>
                    <p className="text-xs font-bold text-charcoal dark:text-cream">Free Bebinca Dessert</p>
                    <p className="text-4xs text-charcoal/50 mt-0.5">Unlocked at Silver Tier</p>
                  </div>
                  <span className="text-4xs font-bold text-charcoal/50 uppercase">Locked</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right panel: Tab content */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Active reservations grid */}
            <div className="bg-cream dark:bg-charcoal-light rounded-3xl p-6 border border-timber/10 shadow-xs">
              <h3 className="font-serif text-lg font-bold text-primary dark:text-cream mb-6 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-secondary" /> Table Bookings
              </h3>

              <div className="space-y-4">
                {bookings.length > 0 ? (
                  bookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="p-5 rounded-2xl bg-cream-light dark:bg-charcoal border border-timber/5 flex flex-col sm:flex-row justify-between sm:items-center gap-4 text-xs"
                    >
                      <div className="space-y-1.5 text-left">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold text-primary dark:text-secondary">{booking.id}</span>
                          <span className={`px-2 py-0.5 text-4xs font-bold font-sans uppercase rounded ${
                            booking.status === 'APPROVED'
                              ? 'bg-green-100 text-green-800 dark:bg-green-950/40 dark:text-green-300'
                              : booking.status === 'PENDING'
                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
                              : 'bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-300'
                          }`}>
                            {booking.status}
                          </span>
                        </div>
                        <p className="font-semibold text-charcoal dark:text-cream">{booking.date} &bull; {booking.time}</p>
                        <p className="text-3xs text-charcoal/50 dark:text-cream/50">Guests: {booking.guests} pax | Location: <span className="uppercase">{booking.seating.replace('-', ' ')}</span></p>
                      </div>

                      {booking.status === 'PENDING' && (
                        <button
                          onClick={() => handleCancelBooking(booking.id)}
                          className="px-4 py-2 rounded-full border border-red-200 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 font-semibold text-3xs transition duration-300 flex items-center justify-center gap-1.5 self-start sm:self-center"
                        >
                          <Ban className="w-3 h-3" /> Cancel Booking
                        </button>
                      )}
                    </div>
                  ))
                ) : (
                  <div className="py-12 text-center space-y-2 border border-dashed border-timber/10 rounded-2xl">
                    <HelpCircle className="w-8 h-8 text-charcoal/20 mx-auto" />
                    <p className="text-xs text-charcoal/50">No bookings found for your account.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Past orders grid */}
            <div className="bg-cream dark:bg-charcoal-light rounded-3xl p-6 border border-timber/10 shadow-xs">
              <h3 className="font-serif text-lg font-bold text-primary dark:text-cream mb-6 flex items-center gap-2">
                <Receipt className="w-5 h-5 text-secondary" /> Online Orders History
              </h3>

              <div className="space-y-4">
                {orders.length > 0 ? (
                  orders.map((ord) => (
                    <div
                      key={ord.id}
                      className="p-5 rounded-2xl bg-cream-light dark:bg-charcoal border border-timber/5 flex flex-col sm:flex-row justify-between sm:items-center gap-4 text-xs"
                    >
                      <div className="space-y-1.5 text-left">
                        <p className="font-mono font-bold text-charcoal dark:text-cream">{ord.id}</p>
                        <p className="text-3xs text-charcoal/50 dark:text-cream/50">Date: {ord.date} | Items: {ord.itemsCount} dishes</p>
                      </div>
                      
                      <div className="flex sm:flex-col items-end gap-2 text-right">
                        <span className="font-serif font-bold text-primary dark:text-secondary">₹{ord.total}</span>
                        <span className="px-2 py-0.5 text-4xs bg-green-100 text-green-800 rounded font-bold uppercase">Paid & Delivered</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-12 text-center space-y-2 border border-dashed border-timber/10 rounded-2xl">
                    <Receipt className="w-8 h-8 text-charcoal/20 mx-auto" />
                    <p className="text-xs text-charcoal/50">You haven&apos;t placed any online orders yet.</p>
                  </div>
                )}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
