import React, { useState, useEffect } from 'react';
import type { Review } from '../types';
import { INITIAL_REVIEWS } from '../data/mockData';
import { Star, ThumbsUp, CheckCircle, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Reviews: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [sortBy, setSortBy] = useState<'helpful' | 'newest' | 'rating'>('helpful');

  // New Review Form State
  const [newReview, setNewReview] = useState({
    name: '',
    rating: 5,
    comment: '',
    imageUrl: '',
  });
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);

  useEffect(() => {
    const savedReviews = localStorage.getItem('reviews');
    if (savedReviews) {
      setReviews(JSON.parse(savedReviews));
    } else {
      setReviews(INITIAL_REVIEWS);
      localStorage.setItem('reviews', JSON.stringify(INITIAL_REVIEWS));
    }
  }, []);

  const calculateStats = () => {
    if (reviews.length === 0) return { avg: 0, count: 0 };
    const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
    return {
      avg: Number((sum / reviews.length).toFixed(1)),
      count: reviews.length,
    };
  };

  const stats = calculateStats();

  const handleLike = (id: string) => {
    const updated = reviews.map((r) => {
      if (r.id === id) {
        return { ...r, likes: r.likes + 1 };
      }
      return r;
    });
    setReviews(updated);
    localStorage.setItem('reviews', JSON.stringify(updated));
  };

  const handleSortChange = (sort: 'helpful' | 'newest' | 'rating') => {
    setSortBy(sort);
  };

  const sortedReviews = [...reviews].sort((a, b) => {
    if (sortBy === 'newest') {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    }
    if (sortBy === 'rating') {
      return b.rating - a.rating;
    }
    return b.likes - a.likes; // helpful
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess(false);

    if (!newReview.name.trim()) {
      setFormError('Please enter your name');
      return;
    }
    if (!newReview.comment.trim() || newReview.comment.length < 10) {
      setFormError('Please write a review comment (minimum 10 characters)');
      return;
    }

    // Basic spam moderation check
    const spamWords = ['buy cheap', 'viagra', 'slots casino', 'make money fast'];
    const hasSpam = spamWords.some(w => newReview.comment.toLowerCase().includes(w));
    if (hasSpam) {
      setFormError('Review flagged by spam filter. Please avoid using promotional language.');
      return;
    }

    const reviewToAdd: Review = {
      id: 'RV-' + Math.floor(100000 + Math.random() * 900000),
      userName: newReview.name,
      rating: newReview.rating,
      comment: newReview.comment,
      date: new Date().toISOString().split('T')[0],
      isVerified: true, // Mock verification for active session users
      likes: 0,
      images: newReview.imageUrl ? [newReview.imageUrl] : undefined,
    };

    const updated = [reviewToAdd, ...reviews];
    setReviews(updated);
    localStorage.setItem('reviews', JSON.stringify(updated));

    // Reset Form
    setNewReview({ name: '', rating: 5, comment: '', imageUrl: '' });
    setFormSuccess(true);
    setTimeout(() => {
      setShowForm(false);
      setFormSuccess(false);
    }, 1500);
  };

  return (
    <section id="reviews" className="py-24 bg-cream-light dark:bg-charcoal border-t border-timber/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold font-sans tracking-widest text-secondary uppercase">
            PATRON TESTIMONIALS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-primary dark:text-cream">
            What Diners Say
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/70 dark:text-cream-dark/70 font-light">
            Real dining reviews and photos shared by guests who enjoyed our woodfired bistro in Querim.
          </p>
        </div>

        {/* Review Summary Dashboard */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-cream dark:bg-charcoal-light rounded-3xl p-8 border border-timber/5 shadow-xs mb-12">
          
          <div className="md:col-span-4 text-center md:border-r border-timber/10 py-4">
            <p className="font-serif text-5xl sm:text-6xl font-bold text-primary dark:text-secondary glow-gold">{stats.avg}</p>
            <div className="flex items-center justify-center gap-1.5 my-2">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  className={`w-5 h-5 ${
                    idx < Math.round(stats.avg)
                      ? 'fill-accent-gold text-accent-gold'
                      : 'text-charcoal/20 dark:text-cream/20'
                  }`}
                />
              ))}
            </div>
            <p className="text-xs text-charcoal/60 dark:text-cream/50 font-sans">Based on {stats.count} Verified Reviews</p>
          </div>

          <div className="md:col-span-5 text-left py-4 space-y-2">
            <h4 className="text-xs font-bold tracking-wider font-sans text-charcoal/60 dark:text-cream/50 uppercase">Rating Breakdown</h4>
            {[5, 4, 3, 2, 1].map((star) => {
              const count = reviews.filter((r) => r.rating === star).length;
              const percent = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
              return (
                <div key={star} className="flex items-center gap-3 text-xs">
                  <span className="w-3 text-charcoal/60 dark:text-cream/50 font-bold">{star}</span>
                  <Star className="w-3.5 h-3.5 fill-accent-gold text-accent-gold" />
                  <div className="flex-1 h-2 bg-cream-dark dark:bg-charcoal rounded-full overflow-hidden">
                    <div className="bg-primary dark:bg-secondary h-full" style={{ width: `${percent}%` }} />
                  </div>
                  <span className="w-8 text-right text-charcoal/50 dark:text-cream/40">{count} rev</span>
                </div>
              );
            })}
          </div>

          {/* Action triggers */}
          <div className="md:col-span-3 text-center py-4">
            <p className="text-xs text-charcoal/60 dark:text-cream/50 font-sans mb-4">Been to the Canopy Deck?</p>
            <button
              onClick={() => setShowForm(!showForm)}
              className="px-6 py-3 rounded-full bg-primary hover:bg-primary-light dark:bg-secondary dark:hover:bg-secondary-light text-cream dark:text-charcoal font-semibold text-xs transition duration-300 shadow-md"
            >
              Write a Review
            </button>
          </div>

        </div>

        {/* Collapsible Write a Review Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-12"
            >
              <div className="bg-cream dark:bg-charcoal-light rounded-3xl p-8 border border-timber/10 text-left max-w-2xl mx-auto">
                <h3 className="font-serif text-lg font-bold text-primary dark:text-cream mb-4">Share Your Experience</h3>
                
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Username */}
                    <div className="space-y-1.5">
                      <label className="text-3xs font-bold text-charcoal/60 dark:text-cream/50 uppercase tracking-wide">Your Name</label>
                      <input
                        type="text"
                        value={newReview.name}
                        onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-cream-light dark:bg-charcoal border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream focus:outline-none focus:border-secondary text-xs"
                        placeholder="John Doe"
                      />
                    </div>

                    {/* Image Upload Stub */}
                    <div className="space-y-1.5">
                      <label className="text-3xs font-bold text-charcoal/60 dark:text-cream/50 uppercase tracking-wide">Image URL (Optional)</label>
                      <input
                        type="url"
                        value={newReview.imageUrl}
                        onChange={(e) => setNewReview({ ...newReview, imageUrl: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-cream-light dark:bg-charcoal border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream focus:outline-none focus:border-secondary text-xs"
                        placeholder="https://example.com/dish.jpg"
                      />
                    </div>
                  </div>

                  {/* Star selection */}
                  <div className="space-y-1">
                    <label className="text-3xs font-bold text-charcoal/60 dark:text-cream/50 uppercase tracking-wide">Rating</label>
                    <div className="flex gap-1.5 items-center">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewReview({ ...newReview, rating: star })}
                          className="focus:outline-none text-accent-gold"
                        >
                          <Star className={`w-6 h-6 ${star <= newReview.rating ? 'fill-accent-gold' : 'text-charcoal/20'}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Comment */}
                  <div className="space-y-1.5">
                    <label className="text-3xs font-bold text-charcoal/60 dark:text-cream/50 uppercase tracking-wide">Your Review</label>
                    <textarea
                      rows={4}
                      value={newReview.comment}
                      onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-cream-light dark:bg-charcoal border border-timber/10 dark:border-cream/10 text-charcoal dark:text-cream focus:outline-none focus:border-secondary text-xs resize-none"
                      placeholder="Write about the food, the service, or the ambiance..."
                    />
                  </div>

                  {formError && <p className="text-red-500 text-3xs font-semibold">{formError}</p>}
                  {formSuccess && <p className="text-green-600 text-3xs font-semibold flex items-center gap-1"><Sparkles className="w-4 h-4" /> Review submitted successfully!</p>}

                  <button
                    type="submit"
                    className="w-full py-3 bg-primary hover:bg-primary-light dark:bg-secondary dark:hover:bg-secondary-light text-cream dark:text-charcoal text-xs font-semibold rounded-full transition shadow"
                  >
                    Submit Review
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sort & List Controls */}
        <div className="flex justify-between items-center mb-8 pb-4 border-b border-timber/10">
          <p className="text-xs font-semibold text-charcoal/60 dark:text-cream/60">{stats.count} reviews found</p>
          <div className="flex gap-2 items-center text-xs">
            <span className="text-charcoal/50">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => handleSortChange(e.target.value as any)}
              className="bg-transparent border-none font-semibold text-primary dark:text-secondary focus:outline-none cursor-pointer"
            >
              <option value="helpful">Most Helpful</option>
              <option value="newest">Newest First</option>
              <option value="rating">Highest Star</option>
            </select>
          </div>
        </div>

        {/* Reviews List */}
        <div className="space-y-6">
          {sortedReviews.map((rev) => (
            <motion.div
              layout
              key={rev.id}
              className="bg-cream dark:bg-charcoal-light rounded-2xl p-6 border border-timber/5 text-left space-y-4 shadow-3xs"
            >
              <div className="flex items-start justify-between gap-4">
                
                {/* User info */}
                <div className="flex gap-3 items-center">
                  <div className="w-10 h-10 bg-secondary/15 rounded-full flex items-center justify-center font-serif text-sm font-bold text-primary dark:text-secondary uppercase">
                    {rev.userName[0]}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-charcoal dark:text-cream flex items-center gap-1.5">
                      {rev.userName}
                      {rev.isVerified && (
                        <span className="inline-flex items-center gap-0.5 text-4xs bg-green-100 text-green-800 dark:bg-green-950/40 dark:text-green-300 px-1.5 py-0.5 rounded font-sans uppercase font-bold">
                          <CheckCircle className="w-2.5 h-2.5" /> Verified Diner
                        </span>
                      )}
                    </h4>
                    <p className="text-4xs text-charcoal/50 dark:text-cream/50 mt-0.5">{rev.date}</p>
                  </div>
                </div>

                {/* Stars */}
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`w-3.5 h-3.5 ${
                        idx < rev.rating
                          ? 'fill-accent-gold text-accent-gold'
                          : 'text-charcoal/20 dark:text-cream/20'
                      }`}
                    />
                  ))}
                </div>

              </div>

              {/* Review Comment */}
              <p className="font-sans text-xs sm:text-sm text-charcoal/80 dark:text-cream-dark/80 font-light leading-relaxed">
                {rev.comment}
              </p>

              {/* Review Image, if any */}
              {rev.images && rev.images.length > 0 && (
                <div className="flex gap-2">
                  {rev.images.map((img, idx) => (
                    <div key={idx} className="w-24 h-24 rounded-lg overflow-hidden border border-timber/10">
                      <img src={img} alt="User Review Dish" className="object-cover w-full h-full" />
                    </div>
                  ))}
                </div>
              )}

              {/* Review Reply */}
              {rev.replyByOwner && (
                <div className="pl-4 border-l-2 border-secondary bg-secondary/5 p-4 rounded-r-xl space-y-1">
                  <p className="text-4xs font-bold tracking-wider text-secondary-dark dark:text-secondary uppercase">Reply from owner</p>
                  <p className="font-sans text-xs text-charcoal/70 dark:text-cream-dark/70 font-light italic leading-relaxed">
                    "{rev.replyByOwner}"
                  </p>
                </div>
              )}

              {/* Likes Action */}
              <div className="pt-2 flex items-center justify-between border-t border-timber/10">
                <button
                  onClick={() => handleLike(rev.id)}
                  className="flex items-center gap-1.5 text-xs text-charcoal/50 dark:text-cream/50 hover:text-primary transition"
                >
                  <ThumbsUp className="w-3.5 h-3.5" /> Helpful? ({rev.likes})
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
