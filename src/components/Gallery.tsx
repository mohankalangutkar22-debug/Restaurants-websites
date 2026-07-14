import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, Camera, ChevronLeft, ChevronRight } from 'lucide-react';

interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: 'dining' | 'food' | 'ambiance' | 'events';
  caption?: string;
  span?: 'tall' | 'wide' | 'normal';
}

const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'g1',
    src: 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=800&auto=format&fit=crop&q=80',
    alt: 'Lush garden seating area at The Canopy Deck',
    category: 'ambiance',
    caption: 'Our Forest Canopy Dining Deck',
    span: 'tall',
  },
  {
    id: 'g2',
    src: 'https://images.unsplash.com/photo-1559742811-822873691df8?w=800&auto=format&fit=crop&q=80',
    alt: 'Tiger Prawns Balchão freshly served',
    category: 'food',
    caption: 'River-Catch Tiger Prawns Balchão',
  },
  {
    id: 'g3',
    src: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&auto=format&fit=crop&q=80',
    alt: 'Sunset cocktails at the riverside',
    category: 'dining',
    caption: 'Terekhol Sunset Feni Sour',
  },
  {
    id: 'g4',
    src: 'https://images.unsplash.com/photo-1614082242765-7c9880d3db10?w=800&auto=format&fit=crop&q=80',
    alt: 'Terekhol River estuary view at golden hour',
    category: 'ambiance',
    caption: 'Terekhol Riverbank at Dusk',
    span: 'wide',
  },
  {
    id: 'g5',
    src: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?w=800&auto=format&fit=crop&q=80',
    alt: 'Goan seafood thali plating',
    category: 'food',
    caption: 'Canopy Seafood Thali Spread',
  },
  {
    id: 'g6',
    src: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800&auto=format&fit=crop&q=80',
    alt: 'Fresh Goan spices and herbs',
    category: 'food',
    caption: 'Farm-sourced Spice Palette',
  },
  {
    id: 'g7',
    src: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop&q=80',
    alt: 'Woodfired clay oven cooking',
    category: 'food',
    caption: 'Heritage Woodfire Kitchen',
    span: 'tall',
  },
  {
    id: 'g8',
    src: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&auto=format&fit=crop&q=80',
    alt: 'Bebinca dessert plating',
    category: 'food',
    caption: 'Woodfired Bebinca & Gelato',
  },
  {
    id: 'g9',
    src: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&auto=format&fit=crop&q=80',
    alt: 'Fort Tiracol across the Terekhol River',
    category: 'ambiance',
    caption: 'Tiracol Fort View from The Deck',
  },
  {
    id: 'g10',
    src: 'https://images.unsplash.com/photo-1546171753-97d7676e4602?w=800&auto=format&fit=crop&q=80',
    alt: 'Signature Casuarina Pine Mojito',
    category: 'dining',
    caption: 'Casuarina Pine Mojito',
    span: 'wide',
  },
  {
    id: 'g11',
    src: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&auto=format&fit=crop&q=80',
    alt: 'Casuarina pine forest walkway',
    category: 'ambiance',
    caption: 'Pine Forest Canopy Walkway',
  },
  {
    id: 'g12',
    src: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=800&auto=format&fit=crop&q=80',
    alt: 'Wild mushroom xacuti plate',
    category: 'food',
    caption: 'Woodfired Wild Mushroom Xacuti',
  },
];

type Category = 'all' | 'dining' | 'food' | 'ambiance' | 'events';

export const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredImages = activeCategory === 'all'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter((img) => img.category === activeCategory);

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    document.body.style.overflow = '';
  }, []);

  const prevImage = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredImages.length) % filteredImages.length);
  }, [lightboxIndex, filteredImages.length]);

  const nextImage = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredImages.length);
  }, [lightboxIndex, filteredImages.length]);

  const categories: { id: Category; label: string }[] = [
    { id: 'all', label: 'All Photos' },
    { id: 'ambiance', label: 'Ambiance' },
    { id: 'food', label: 'Food & Drinks' },
    { id: 'dining', label: 'Dining' },
  ];

  return (
    <section id="gallery" className="py-24 bg-cream dark:bg-charcoal-dark border-t border-timber/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-12">
          <span className="text-xs font-bold font-sans tracking-widest text-secondary uppercase flex items-center justify-center gap-2">
            <Camera className="w-3.5 h-3.5" /> THE VISUAL DIARY
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-primary dark:text-cream">
            Life at The Canopy Deck
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/70 dark:text-cream-dark/70 font-light">
            Glimpses of our lush garden sanctuary, artisanal cuisine, and serene Terekhol riverbank experiences.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2 rounded-full text-xs font-semibold font-sans transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-primary text-cream dark:bg-secondary dark:text-charcoal shadow-md'
                  : 'bg-cream dark:bg-charcoal-light border border-timber/10 text-charcoal/70 dark:text-cream/70 hover:border-primary dark:hover:border-secondary'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <motion.div
          layout
          className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-0"
        >
          <AnimatePresence>
            {filteredImages.map((image, idx) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: idx * 0.03 }}
                className={`relative group overflow-hidden rounded-2xl cursor-pointer mb-3 break-inside-avoid ${
                  image.span === 'tall' ? 'row-span-2' : ''
                }`}
                onClick={() => openLightbox(idx)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className={`w-full object-cover transform transition duration-700 group-hover:scale-105 ${
                    image.span === 'tall' ? 'h-80 md:h-96' : 'h-44 md:h-52'
                  }`}
                  loading="lazy"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-end p-4">
                  <p className="text-cream font-sans text-xs font-semibold leading-snug">
                    {image.caption}
                  </p>
                  <div className="mt-1.5 flex items-center gap-1 text-cream/70 text-3xs uppercase tracking-widest font-sans">
                    <ZoomIn className="w-3 h-3" /> Enlarge
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-charcoal-dark/95 backdrop-blur-sm p-4"
            onClick={closeLightbox}
          >
            {/* Image Container */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filteredImages[lightboxIndex].src}
                alt={filteredImages[lightboxIndex].alt}
                className="rounded-2xl max-h-[80vh] max-w-full object-contain shadow-2xl"
              />
              {filteredImages[lightboxIndex].caption && (
                <p className="text-cream/90 font-sans text-sm font-light mt-4 text-center">
                  {filteredImages[lightboxIndex].caption}
                </p>
              )}
              <span className="text-cream/40 text-xs font-sans mt-1">
                {lightboxIndex + 1} / {filteredImages.length}
              </span>
            </motion.div>

            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 w-10 h-10 bg-charcoal/60 hover:bg-charcoal text-cream rounded-full flex items-center justify-center transition z-10"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Prev/Next */}
            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-charcoal/60 hover:bg-secondary text-cream hover:text-charcoal rounded-full flex items-center justify-center transition z-10"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 bg-charcoal/60 hover:bg-secondary text-cream hover:text-charcoal rounded-full flex items-center justify-center transition z-10"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
