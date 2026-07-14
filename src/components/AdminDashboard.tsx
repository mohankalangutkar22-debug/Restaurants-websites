import React, { useState, useEffect } from 'react';
import type { Booking } from '../types';
import { ShieldCheck, Check, X, Calendar, ShieldAlert } from 'lucide-react';

interface AdminDashboardProps {
  onBackToSite: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBackToSite }) => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'APPROVED' | 'CANCELLED'>('ALL');
  
  // Analytics State
  const [analytics, setAnalytics] = useState({
    totalBookings: 0,
    pendingBookings: 0,
    approvedRevenue: 0,
    avgRating: 4.8,
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const allBookings: Booking[] = JSON.parse(localStorage.getItem('bookings') || '[]');
    setBookings(allBookings.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));

    // Settle revenue analytics
    const orders: any[] = JSON.parse(localStorage.getItem('orders') || '[]');
    const totalOrderRevenue = orders.reduce((acc, o) => acc + o.total, 0);

    // Settle ratings avg
    const reviews: any[] = JSON.parse(localStorage.getItem('reviews') || '[]');
    const avgRat = reviews.length > 0 ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1) : '4.8';

    setAnalytics({
      totalBookings: allBookings.length,
      pendingBookings: allBookings.filter(b => b.status === 'PENDING').length,
      approvedRevenue: totalOrderRevenue + 45000, // Seed revenue + actual orders
      avgRating: Number(avgRat),
    });
  };

  const handleUpdateStatus = (id: string, nextStatus: 'APPROVED' | 'REJECTED' | 'CANCELLED') => {
    const allBookings: Booking[] = JSON.parse(localStorage.getItem('bookings') || '[]');
    const updated = allBookings.map((b) => {
      if (b.id === id) {
        return { ...b, status: nextStatus };
      }
      return b;
    });
    localStorage.setItem('bookings', JSON.stringify(updated));
    loadData(); // Reload analytics and list
  };

  const filteredBookings = bookings.filter((b) => {
    if (filter === 'ALL') return true;
    return b.status === filter;
  });

  return (
    <section className="py-28 min-h-screen bg-cream-light dark:bg-charcoal font-sans text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-timber/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary text-cream rounded-2xl flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold tracking-widest text-secondary font-sans uppercase">STAFF CONSOLE</span>
              <h2 className="font-serif text-3xl font-bold text-primary dark:text-cream mt-0.5">Management Portal</h2>
            </div>
          </div>
          <button
            onClick={onBackToSite}
            className="text-xs font-semibold text-primary dark:text-secondary hover:underline self-start"
          >
            &larr; Exit Admin Dashboard
          </button>
        </div>

        {/* Analytics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          
          <div className="bg-cream dark:bg-charcoal-light rounded-2xl p-5 border border-timber/5 shadow-3xs">
            <span className="text-4xs font-bold tracking-widest text-charcoal/50 uppercase">Total Reservations</span>
            <p className="font-serif text-3xl font-bold text-primary dark:text-cream mt-1">{analytics.totalBookings}</p>
            <p className="text-4xs text-green-600 mt-2">&bull; Active database logs</p>
          </div>

          <div className="bg-cream dark:bg-charcoal-light rounded-2xl p-5 border border-timber/5 shadow-3xs">
            <span className="text-4xs font-bold tracking-widest text-charcoal/50 uppercase">Pending Requests</span>
            <p className="font-serif text-3xl font-bold text-amber-500 mt-1">{analytics.pendingBookings}</p>
            <p className="text-4xs text-amber-600 mt-2">&bull; Awaiting staff response</p>
          </div>

          <div className="bg-cream dark:bg-charcoal-light rounded-2xl p-5 border border-timber/5 shadow-3xs">
            <span className="text-4xs font-bold tracking-widest text-charcoal/50 uppercase">Estimated Revenue</span>
            <p className="font-serif text-3xl font-bold text-green-600 mt-1">₹{analytics.approvedRevenue}</p>
            <p className="text-4xs text-green-700 mt-2">&bull; Online & Seed total</p>
          </div>

          <div className="bg-cream dark:bg-charcoal-light rounded-2xl p-5 border border-timber/5 shadow-3xs">
            <span className="text-4xs font-bold tracking-widest text-charcoal/50 uppercase">Diner Average Score</span>
            <p className="font-serif text-3xl font-bold text-primary dark:text-secondary mt-1">{analytics.avgRating} / 5</p>
            <p className="text-4xs text-charcoal/50 mt-2">&bull; Syncing reviews index</p>
          </div>

        </div>

        {/* Seating Capacities grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Reservation Manager Table */}
          <div className="lg:col-span-8 bg-cream dark:bg-charcoal-light rounded-3xl p-6 border border-timber/10 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
              <h3 className="font-serif text-lg font-bold text-primary dark:text-cream flex items-center gap-2">
                <Calendar className="w-5 h-5 text-secondary" /> Bookings Logs
              </h3>

              {/* Status filtering tabs */}
              <div className="flex gap-1.5 overflow-x-auto">
                {(['ALL', 'PENDING', 'APPROVED', 'CANCELLED'] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setFilter(s)}
                    className={`px-3 py-1 rounded-full text-4xs font-bold font-sans tracking-wide uppercase transition ${
                      filter === s
                        ? 'bg-primary text-cream dark:bg-secondary dark:text-charcoal'
                        : 'bg-cream-light dark:bg-charcoal text-charcoal/60 dark:text-cream/60'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* List */}
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
              {filteredBookings.length > 0 ? (
                filteredBookings.map((b) => (
                  <div
                    key={b.id}
                    className="p-5 rounded-2xl bg-cream-light dark:bg-charcoal border border-timber/5 flex flex-col md:flex-row justify-between md:items-center gap-4 text-xs"
                  >
                    <div className="space-y-1.5 text-left">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-primary dark:text-secondary">{b.id}</span>
                        <span className={`px-2 py-0.5 text-4xs font-bold font-sans uppercase rounded ${
                          b.status === 'APPROVED'
                            ? 'bg-green-100 text-green-800 dark:bg-green-950/40 dark:text-green-300'
                            : b.status === 'PENDING'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
                            : 'bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-300'
                        }`}>
                          {b.status}
                        </span>
                      </div>
                      <p className="font-semibold text-charcoal dark:text-cream">{b.name} &bull; {b.guests} Guests</p>
                      <p className="text-3xs text-charcoal/50 dark:text-cream/50">
                        Date: {b.date} | Slot: {b.time} | Area: <span className="uppercase">{b.seating.replace('-', ' ')}</span>
                      </p>
                      {b.specialRequests && (
                        <p className="p-2 bg-cream dark:bg-charcoal-light border border-timber/5 rounded-lg text-4xs text-amber-700 italic">
                          &quot;{b.specialRequests}&quot;
                        </p>
                      )}
                    </div>

                    {/* Manage actions */}
                    {b.status === 'PENDING' && (
                      <div className="flex gap-2 shrink-0 self-start md:self-center">
                        <button
                          onClick={() => handleUpdateStatus(b.id, 'APPROVED')}
                          className="p-2 rounded-full bg-green-500 hover:bg-green-600 text-cream transition"
                          title="Approve booking request"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleUpdateStatus(b.id, 'REJECTED')}
                          className="p-2 rounded-full bg-red-500 hover:bg-red-600 text-cream transition"
                          title="Reject booking request"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="py-16 text-center space-y-2 border border-dashed border-timber/10 rounded-2xl">
                  <ShieldAlert className="w-8 h-8 text-charcoal/20 mx-auto" />
                  <p className="text-xs text-charcoal/50">No database bookings matches filters.</p>
                </div>
              )}
            </div>
          </div>

          {/* Right panel: Occupancy overview diagram */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <div className="bg-cream dark:bg-charcoal-light rounded-3xl p-6 border border-timber/10 shadow-xs">
              <h3 className="font-serif text-base font-bold text-primary dark:text-cream mb-4">Table Allocations</h3>
              
              <div className="space-y-4">
                {[
                  { name: 'Forest Deck', capacity: 24, tables: 6 },
                  { name: 'River View', capacity: 12, tables: 3 },
                  { name: 'Garden Patio', capacity: 24, tables: 6 },
                ].map((sec) => {
                  return (
                    <div key={sec.name} className="p-4 rounded-xl bg-cream-light dark:bg-charcoal border border-timber/5 space-y-2">
                      <div className="flex justify-between items-center text-xs font-semibold">
                        <span>{sec.name}</span>
                        <span className="text-charcoal/50">{sec.tables} Tables ({sec.capacity} pax)</span>
                      </div>
                      <div className="w-full bg-cream-dark dark:bg-charcoal h-1.5 rounded-full overflow-hidden">
                        <div className="bg-secondary h-full" style={{ width: '40%' }}></div>
                      </div>
                      <p className="text-4xs text-charcoal/50 dark:text-cream/50">40% allocated (Estimated occupancy)</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
