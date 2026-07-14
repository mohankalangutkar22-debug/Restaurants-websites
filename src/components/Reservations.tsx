import React, { useState, useEffect } from 'react';
import type { Booking } from '../types';
import { Calendar, Users, Clock, Send, Sparkles, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ReservationsProps {
  onBookingCreated: (booking: Booking) => void;
  currentUser: { name: string; email: string; phone?: string } | null;
}

export const Reservations: React.FC<ReservationsProps> = ({ onBookingCreated, currentUser }) => {
  const [formData, setFormData] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
    date: '',
    time: '19:30',
    guests: 2,
    seating: 'forest-deck' as 'forest-deck' | 'river-view' | 'garden-patio',
    specialRequests: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [successBooking, setSuccessBooking] = useState<Booking | null>(null);
  const [liveAvailability, setLiveAvailability] = useState({
    available: 12,
    booked: 8,
    status: 'Seats Available' as 'Available' | 'Limited Seats' | 'Full',
  });

  useEffect(() => {
    if (currentUser) {
      setFormData((prev) => ({
        ...prev,
        name: currentUser.name,
        email: currentUser.email,
        phone: currentUser.phone || prev.phone,
      }));
    }
  }, [currentUser]);

  // Calculate live availability based on date and time
  useEffect(() => {
    if (!formData.date) return;
    
    // Simulate real-time querying by calculating occupancy
    const existingBookings: Booking[] = JSON.parse(localStorage.getItem('bookings') || '[]');
    const matches = existingBookings.filter(
      (b) => b.date === formData.date && b.time === formData.time && b.status !== 'CANCELLED'
    );
    const totalBooked = matches.reduce((acc, b) => acc + Number(b.guests), 0);
    const capacity = formData.seating === 'river-view' ? 12 : 24;
    const remaining = Math.max(0, capacity - totalBooked);
    
    let status: 'Available' | 'Limited Seats' | 'Full' = 'Available';
    if (remaining === 0) status = 'Full';
    else if (remaining <= 6) status = 'Limited Seats';

    setLiveAvailability({
      available: remaining,
      booked: totalBooked,
      status,
    });
  }, [formData.date, formData.time, formData.seating]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Valid email is required';
    if (!formData.phone.trim() || !/^\d{10}$/.test(formData.phone.replace(/[^0-9]/g, ''))) {
      newErrors.phone = 'Exact 10-digit mobile number is required';
    }
    if (!formData.date) newErrors.date = 'Reservation date is required';
    else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.date = 'Date cannot be in the past';
      }
    }
    if (!formData.time) newErrors.time = 'Time is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Create Booking Object
    const newBooking: Booking = {
      id: 'BK-' + Math.floor(100000 + Math.random() * 900000),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      date: formData.date,
      time: formData.time,
      guests: Number(formData.guests),
      seating: formData.seating,
      specialRequests: formData.specialRequests,
      status: 'PENDING',
      createdAt: new Date().toISOString(),
    };

    // Save locally
    const existingBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    existingBookings.push(newBooking);
    localStorage.setItem('bookings', JSON.stringify(existingBookings));

    // Update global state
    onBookingCreated(newBooking);
    setSuccessBooking(newBooking);

    // Reset Form (except personal details)
    setFormData((prev) => ({
      ...prev,
      date: '',
      specialRequests: '',
    }));
  };

  // WhatsApp template builder
  const openWhatsAppSim = (booking: Booking) => {
    const ownerPhone = '919876543210';
    const message = `Hello Canopy Deck! Here are my booking details:
*Reservation ID*: ${booking.id}
*Name*: ${booking.name}
*Date*: ${booking.date}
*Time*: ${booking.time}
*Guests*: ${booking.guests}
*Seating*: ${booking.seating.toUpperCase()}
*Special Requests*: ${booking.specialRequests || 'None'}
*Directions*: https://maps.google.com/?q=15.7194,73.6934
*Contact Support*: +91 832 221 7890
*Cancellation Link*: https://thecanopydeck.com/cancel/${booking.id}`;

    const url = `https://wa.me/${ownerPhone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="reservations" className="py-24 bg-cream-light dark:bg-charcoal border-t border-timber/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold font-sans tracking-widest text-secondary uppercase">
            SECURE YOUR EXPERIENCES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-primary dark:text-cream">
            Reserve a Table
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/70 dark:text-cream-dark/70 font-light">
            Enjoy shaded garden decks, calming forest views, or seating near the tranquil Terekhol River canal.
          </p>
        </div>

        {/* Main Grid: Form vs. Interactive Seats Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Booking Form Card */}
          <div className="lg:col-span-7 bg-cream dark:bg-charcoal-light rounded-3xl p-8 border border-timber/5 shadow-xs">
            <h3 className="font-serif text-xl font-bold text-primary dark:text-cream text-left mb-6 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-secondary" /> Booking Details
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Guest Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-charcoal/60 dark:text-cream/50 uppercase tracking-wide">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-cream-light dark:bg-charcoal border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream focus:outline-none focus:border-secondary text-sm"
                    placeholder="Enter full name"
                  />
                  {errors.name && <p className="text-red-500 text-3xs font-semibold">{errors.name}</p>}
                </div>

                {/* Email Address */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-charcoal/60 dark:text-cream/50 uppercase tracking-wide">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-cream-light dark:bg-charcoal border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream focus:outline-none focus:border-secondary text-sm"
                    placeholder="name@email.com"
                  />
                  {errors.email && <p className="text-red-500 text-3xs font-semibold">{errors.email}</p>}
                </div>

                {/* Phone Number */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-charcoal/60 dark:text-cream/50 uppercase tracking-wide">Mobile Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-cream-light dark:bg-charcoal border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream focus:outline-none focus:border-secondary text-sm"
                    placeholder="10-digit number"
                  />
                  {errors.phone && <p className="text-red-500 text-3xs font-semibold">{errors.phone}</p>}
                </div>

                {/* Guest Count */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-charcoal/60 dark:text-cream/50 uppercase tracking-wide">Number of Guests</label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-charcoal/40" />
                    <select
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: Number(e.target.value) })}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-cream-light dark:bg-charcoal border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream focus:outline-none focus:border-secondary text-sm appearance-none"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 16, 20].map((num) => (
                        <option key={num} value={num}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Date */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-charcoal/60 dark:text-cream/50 uppercase tracking-wide">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-charcoal/40" />
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-cream-light dark:bg-charcoal border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream focus:outline-none focus:border-secondary text-sm"
                    />
                  </div>
                  {errors.date && <p className="text-red-500 text-3xs font-semibold">{errors.date}</p>}
                </div>

                {/* Time Slot */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-charcoal/60 dark:text-cream/50 uppercase tracking-wide">Time Slot</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-charcoal/40" />
                    <select
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-cream-light dark:bg-charcoal border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream focus:outline-none focus:border-secondary text-sm appearance-none"
                    >
                      <option disabled>Breakfast Slots</option>
                      <option value="08:30">08:30 AM</option>
                      <option value="09:30">09:30 AM</option>
                      <option value="10:30">10:30 AM</option>
                      <option disabled>Lunch Slots</option>
                      <option value="13:00">01:00 PM</option>
                      <option value="14:00">02:00 PM</option>
                      <option value="15:00">03:00 PM</option>
                      <option disabled>Dinner Slots</option>
                      <option value="19:30">07:30 PM</option>
                      <option value="20:30">08:30 PM</option>
                      <option value="21:30">09:30 PM</option>
                      <option value="22:30">10:30 PM</option>
                    </select>
                  </div>
                </div>

              </div>

              {/* Seating Preference Selector */}
              <div className="space-y-2 pt-2">
                <label className="text-xs font-bold text-charcoal/60 dark:text-cream/50 uppercase tracking-wide">Seating Area Preference</label>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { id: 'forest-deck', label: 'Forest Deck', note: 'Shaded, quiet' },
                    { id: 'river-view', label: 'River View', note: 'Canal side breeze' },
                    { id: 'garden-patio', label: 'Garden Patio', note: 'Under jackfruit trees' },
                  ].map((area) => (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, seating: area.id as any })}
                      className={`p-3 rounded-2xl border text-center transition-all ${
                        formData.seating === area.id
                          ? 'border-primary bg-primary/5 dark:border-secondary dark:bg-secondary/5 font-semibold text-primary dark:text-secondary'
                          : 'border-timber/10 bg-transparent text-charcoal/70 dark:text-cream/70 hover:border-timber/35'
                      }`}
                    >
                      <p className="text-xs">{area.label}</p>
                      <p className="text-4xs text-charcoal/50 dark:text-cream/40 font-light mt-0.5">{area.note}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Special Requests */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-charcoal/60 dark:text-cream/50 uppercase tracking-wide">Special Requests / Dietary Restrictions</label>
                <textarea
                  rows={3}
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-cream-light dark:bg-charcoal border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream focus:outline-none focus:border-secondary text-sm resize-none"
                  placeholder="Anniversary, vegetarian preference, baby high chair, allergy requests..."
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full py-4 text-center rounded-full bg-primary hover:bg-primary-light dark:bg-secondary dark:hover:bg-secondary-light text-cream dark:text-charcoal font-semibold text-sm transition-all duration-300 shadow-md transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" /> Request Booking
              </button>
            </form>
          </div>

          {/* Availability Details & Live Map Side */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Live occupancy status bar */}
            <div className="bg-cream dark:bg-charcoal-light rounded-3xl p-6 border border-timber/5 shadow-xs text-left">
              <h4 className="text-xs font-bold tracking-widest text-secondary font-sans uppercase mb-4">Live Seat Availability</h4>
              
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-lg font-serif font-bold text-primary dark:text-cream">{liveAvailability.available} Seats Open</p>
                  <p className="text-3xs text-charcoal/50 dark:text-cream/50 mt-0.5">Based on selections for {formData.date || 'Today'}</p>
                </div>
                <span className={`px-3 py-1 text-3xs font-bold font-sans uppercase rounded-full ${
                  liveAvailability.status === 'Available' 
                    ? 'bg-green-100 text-green-800 dark:bg-green-950/40 dark:text-green-300'
                    : liveAvailability.status === 'Limited Seats'
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
                    : 'bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-300'
                }`}>
                  {liveAvailability.status}
                </span>
              </div>

              {/* Visual mini progress bar */}
              <div className="w-full bg-cream-dark dark:bg-charcoal h-2.5 rounded-full overflow-hidden mb-2">
                <div
                  className="bg-primary dark:bg-secondary h-full rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, (liveAvailability.booked / (liveAvailability.available + liveAvailability.booked || 1)) * 100)}%` }}
                />
              </div>
              <div className="flex justify-between text-4xs text-charcoal/50 dark:text-cream/50 font-sans">
                <span>Booked: {liveAvailability.booked} guests</span>
                <span>Max Capacity: {formData.seating === 'river-view' ? 12 : 24} guests</span>
              </div>
            </div>

            {/* Simulated Seating Layout Grid */}
            <div className="bg-cream dark:bg-charcoal-light rounded-3xl p-6 border border-timber/5 shadow-xs text-left">
              <h4 className="text-xs font-bold tracking-widest text-secondary font-sans uppercase mb-4">Interactive Seating Layout</h4>
              <p className="text-3xs text-charcoal/60 dark:text-cream/60 mb-6">Visual representation of table positions. Selected area: <strong className="text-primary dark:text-secondary uppercase">{formData.seating.replace('-', ' ')}</strong></p>

              {/* Graphical Layout Mock */}
              <div className="border border-timber/10 dark:border-cream/10 rounded-2xl p-6 bg-cream-light dark:bg-charcoal-dark grid grid-cols-4 gap-4 h-56 items-center justify-center relative overflow-hidden">
                {/* River Boundary indicator if river selected */}
                {formData.seating === 'river-view' && (
                  <div className="absolute top-0 right-0 bottom-0 w-8 bg-blue-400/20 border-l border-blue-500/20 flex items-center justify-center">
                    <span className="text-3xs font-semibold text-blue-500 rotate-90 uppercase tracking-widest whitespace-nowrap">Terekhol River</span>
                  </div>
                )}
                {formData.seating === 'forest-deck' && (
                  <div className="absolute bottom-0 left-0 right-0 h-8 bg-green-500/10 border-t border-green-500/20 flex items-center justify-center">
                    <span className="text-4xs font-semibold text-green-600 uppercase tracking-widest">Forest Border</span>
                  </div>
                )}

                {/* 8 Tables Grid */}
                {Array.from({ length: 8 }).map((_, idx) => {
                  const isReserved = idx % 3 === 0 && formData.date !== ''; // Mock reservations
                  return (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border flex flex-col items-center justify-center transition-all ${
                        isReserved 
                          ? 'border-red-200 bg-red-500/5 text-red-500 dark:border-red-950/20 cursor-not-allowed'
                          : 'border-timber/10 bg-cream dark:bg-charcoal hover:border-secondary hover:shadow-xs cursor-pointer'
                      }`}
                    >
                      <span className="text-2xs font-bold font-sans">T-{idx + 1}</span>
                      <span className="text-4xs text-charcoal/50 dark:text-cream/40 font-light mt-0.5">{isReserved ? 'Booked' : '4 pax'}</span>
                    </div>
                  );
                })}
              </div>

              <div className="flex gap-4 items-center justify-center mt-4 text-4xs text-charcoal/60 dark:text-cream/60">
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 border border-timber/10 bg-cream dark:bg-charcoal inline-block rounded-xs"></span> Open</span>
                <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 border border-red-200 bg-red-500/5 inline-block rounded-xs"></span> Occupied</span>
              </div>
            </div>

            {/* Directions brief */}
            <div className="flex items-center gap-3 bg-secondary/10 dark:bg-primary/20 p-4 rounded-2xl border border-timber/5">
              <MapPin className="w-5 h-5 text-secondary-dark dark:text-secondary shrink-0" />
              <div className="text-left">
                <p className="text-2xs font-bold text-charcoal dark:text-cream">Find us easily</p>
                <p className="text-3xs text-charcoal/70 dark:text-cream-dark/70 mt-0.5 leading-relaxed">Near Querim Ferry Terminal, Goa. Complimentay parking available on-site.</p>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Success Dialog Modal */}
      <AnimatePresence>
        {successBooking && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSuccessBooking(null)}
              className="absolute inset-0 bg-charcoal-dark/70 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-cream-light dark:bg-charcoal rounded-3xl p-8 overflow-hidden shadow-2xl z-10 border border-timber/10 text-center"
            >
              <div className="w-16 h-16 bg-green-100 dark:bg-green-950/40 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>

              <span className="text-3xs font-bold tracking-widest text-green-600 font-sans uppercase">Booking Received</span>
              <h3 className="font-serif text-2xl font-bold text-primary dark:text-cream mt-2">Table Requested!</h3>
              <p className="text-3xs text-charcoal/60 dark:text-cream/50 mt-1">Reservation Reference: <strong className="text-primary dark:text-secondary">{successBooking.id}</strong></p>

              <div className="my-6 p-4 rounded-2xl bg-cream dark:bg-charcoal-light border border-timber/5 text-left text-xs space-y-2">
                <p className="flex justify-between font-sans"><span className="text-charcoal/60">Customer:</span> <span className="font-semibold text-charcoal dark:text-cream">{successBooking.name}</span></p>
                <p className="flex justify-between font-sans"><span className="text-charcoal/60">Guests:</span> <span className="font-semibold text-charcoal dark:text-cream">{successBooking.guests} pax</span></p>
                <p className="flex justify-between font-sans"><span className="text-charcoal/60">Date:</span> <span className="font-semibold text-charcoal dark:text-cream">{successBooking.date}</span></p>
                <p className="flex justify-between font-sans"><span className="text-charcoal/60">Time Slot:</span> <span className="font-semibold text-charcoal dark:text-cream">{successBooking.time}</span></p>
                <p className="flex justify-between font-sans"><span className="text-charcoal/60">Seating Preference:</span> <span className="font-semibold text-primary dark:text-secondary uppercase">{successBooking.seating.replace('-', ' ')}</span></p>
                <p className="flex justify-between font-sans"><span className="text-charcoal/60">Status:</span> <span className="px-2 py-0.5 text-4xs bg-amber-100 text-amber-800 rounded font-bold uppercase">Pending Confirmation</span></p>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => openWhatsAppSim(successBooking)}
                  className="w-full py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition duration-300 shadow flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.49-5.326l.41.244c1.527.909 3.29 1.389 5.097 1.39 5.467 0 9.911-4.444 9.914-9.917.002-2.651-1.03-5.144-2.905-7.022C17.188 1.488 14.693.456 12.012.456c-5.474 0-9.92 4.445-9.923 9.918-.001 1.951.509 3.86 1.478 5.568l.261.458-1.002 3.663 3.731-.98zm11.367-4.884c-.328-.164-1.94-.959-2.242-1.07-.302-.11-.522-.164-.742.164-.22.329-.85 1.07-1.04 1.29-.19.22-.38.247-.708.083-.328-.164-1.385-.511-2.637-1.63-1.025-.915-1.716-2.046-1.917-2.375-.202-.329-.022-.507.142-.671.148-.148.328-.384.492-.575.164-.192.22-.329.328-.549.11-.22.055-.411-.027-.576-.082-.164-.742-1.785-1.018-2.452-.269-.648-.543-.561-.742-.571l-.632-.01c-.22 0-.577.082-.88.411-.303.329-1.154 1.125-1.154 2.743 0 1.619 1.182 3.183 1.346 3.402.165.22 2.327 3.553 5.637 4.98.787.34 1.4.542 1.88.697.79.251 1.51.215 2.079.129.633-.095 1.94-.794 2.215-1.562.274-.768.274-1.426.192-1.563-.082-.137-.302-.22-.63-.384z"/></svg>
                  Send Confirmation to WhatsApp
                </button>
                <button
                  onClick={() => setSuccessBooking(null)}
                  className="w-full py-3.5 rounded-full bg-cream hover:bg-cream-dark text-charcoal border border-timber/10 font-semibold text-sm transition"
                >
                  Done
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
