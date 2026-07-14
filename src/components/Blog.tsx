import React, { useState } from 'react';
import type { BlogPost } from '../types';
import { BLOG_POSTS } from '../data/mockData';
import { Calendar, User, Clock, ChevronRight, Share2, Link2, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ShareMenu: React.FC<{ post: BlogPost }> = ({ post }) => {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareUrl = `https://thecanopydeck.com/blog/${post.id}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => { setCopied(false); setOpen(false); }, 1500);
    });
  };

  return (
    <div className="relative">
      <button
        onClick={(e) => { e.stopPropagation(); setOpen(!open); }}
        className="flex items-center gap-1 text-xs font-semibold text-charcoal/50 dark:text-cream/40 hover:text-secondary transition-all"
        title="Share"
      >
        <Share2 className="w-3.5 h-3.5" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 5 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 5 }}
            className="absolute bottom-7 right-0 z-20 bg-cream-light dark:bg-charcoal-light border border-timber/10 shadow-lg rounded-2xl p-3 flex gap-2 items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-[#1DA1F2]/10 text-[#1DA1F2] flex items-center justify-center hover:bg-[#1DA1F2] hover:text-white transition"
              title="Share on X/Twitter"
            >
              <Share2 className="w-3.5 h-3.5" />
            </a>
            <a
              href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(shareUrl)}&title=${encodeURIComponent(post.title)}`}
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-[#0A66C2]/10 text-[#0A66C2] flex items-center justify-center hover:bg-[#0A66C2] hover:text-white transition"
              title="Share on LinkedIn"
            >
              <Share2 className="w-3.5 h-3.5" />
            </a>
            <button
              onClick={handleCopy}
              className="w-8 h-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center hover:bg-secondary hover:text-charcoal transition"
              title="Copy link"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const Blog: React.FC = () => {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const categoryColors: Record<string, string> = {
    'Mixology & Spirits': 'bg-amber-500/10 text-amber-700 dark:text-amber-400',
    'Local Ingredients': 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
    'Sustainability': 'bg-green-500/10 text-green-700 dark:text-green-400',
  };

  return (
    <section id="blog" className="py-24 bg-cream-light dark:bg-charcoal border-t border-timber/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold font-sans tracking-widest text-secondary uppercase">
            THE CANOPY DIARIES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-primary dark:text-cream">
            Culinary Articles &amp; News
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/70 dark:text-cream-dark/70 font-light">
            Insights into Goan farm-sourced ingredients, traditional distillation methods, recipes, and travel highlights in Querim.
          </p>
        </div>

        {/* Blog Posts Grid — 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post, idx) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="group bg-cream dark:bg-charcoal-light rounded-3xl overflow-hidden border border-timber/5 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              
              {/* Post Image */}
              <div className="h-52 overflow-hidden relative cursor-pointer" onClick={() => setSelectedPost(post)}>
                <img
                  src={post.image}
                  alt={post.title}
                  className="object-cover w-full h-full transform transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
                <span className={`absolute bottom-4 left-4 text-3xs font-bold font-sans tracking-widest px-2.5 py-1 rounded-full uppercase shadow ${categoryColors[post.category] || 'bg-primary/80 text-cream'}`}>
                  {post.category}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 text-left flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  {/* Meta items */}
                  <div className="flex gap-4 text-3xs text-charcoal/50 dark:text-cream/50 font-sans">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
                  </div>

                  <h3
                    onClick={() => setSelectedPost(post)}
                    className="font-serif text-base sm:text-lg font-bold text-primary dark:text-cream group-hover:text-secondary-dark dark:group-hover:text-secondary transition duration-300 cursor-pointer leading-snug"
                  >
                    {post.title}
                  </h3>
                  <p className="font-sans text-xs text-charcoal/70 dark:text-cream-dark/70 font-light leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-timber/10 flex items-center justify-between">
                  <span className="text-3xs text-charcoal/50 dark:text-cream/50 flex items-center gap-1 font-sans">
                    <User className="w-3.5 h-3.5 text-secondary" /> {post.author}
                  </span>
                  
                  <div className="flex items-center gap-3">
                    <ShareMenu post={post} />
                    <button
                      onClick={() => setSelectedPost(post)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-primary dark:text-secondary hover:underline transition-all"
                    >
                      Read More <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>

      {/* Blog Full Reader Modal */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPost(null)}
              className="absolute inset-0 bg-charcoal-dark/75 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-3xl bg-cream-light dark:bg-charcoal rounded-3xl overflow-hidden shadow-2xl z-10 border border-timber/10 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 z-20 px-3 py-1.5 rounded-full bg-charcoal/40 text-cream hover:bg-charcoal/60 transition text-xs font-bold"
              >
                &times; Close
              </button>

              <div className="h-64 overflow-hidden relative">
                <img
                  src={selectedPost.image}
                  alt={selectedPost.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 to-transparent" />
                <div className="absolute bottom-6 left-8 text-left space-y-1.5">
                  <span className={`text-3xs font-bold tracking-widest font-sans uppercase px-2.5 py-1 rounded-full ${categoryColors[selectedPost.category] || 'bg-primary/80 text-cream'}`}>
                    {selectedPost.category}
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-white mt-2">{selectedPost.title}</h3>
                </div>
              </div>

              <div className="p-8 text-left space-y-4">
                <div className="flex gap-6 text-3xs text-charcoal/50 dark:text-cream/50 border-b border-timber/10 pb-4 font-sans uppercase font-semibold">
                  <span>Author: {selectedPost.author}</span>
                  <span>Published: {selectedPost.date}</span>
                  <span>Reading: {selectedPost.readTime}</span>
                </div>
                
                <div className="font-sans text-xs sm:text-sm text-charcoal/80 dark:text-cream-dark/80 font-light leading-relaxed whitespace-pre-line space-y-4 pt-2">
                  <p>{selectedPost.content}</p>
                  <p>In our kitchen near Querim Beach, our staff continues to test new methods to highlight woodfired cooking. We invite you to sit at our forest tables, sample these flavors, and chat with Chef Rohan about the local spice harvest.</p>
                </div>

                {/* Share section in modal */}
                <div className="pt-4 border-t border-timber/10 flex items-center gap-3">
                  <span className="text-3xs font-bold text-charcoal/50 dark:text-cream/40 uppercase tracking-widest font-sans">Share:</span>
                  <ShareMenu post={selectedPost} />
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
