'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

const categories = ['All', 'Chrome', 'Pink Sets', '3D Art', 'Minimal', 'Glam'];

const galleryItems = [
  // Chrome
  { id: 1, category: 'Chrome', gradient: 'linear-gradient(135deg, #c0c0c0, #e8e8e8, #a0a0a0, #ffffff)', label: 'Silver Chrome', size: 'tall', likes: 284, src: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=400&h=600&fit=crop&q=80' },
  { id: 2, category: 'Chrome', gradient: 'linear-gradient(135deg, #b87333, #f5d7e3, #c084fc)', label: 'Rose Gold Chrome', size: 'normal', likes: 431, src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&h=450&fit=crop&q=80' },
  { id: 3, category: 'Chrome', gradient: 'linear-gradient(135deg, #4ade80, #60a5fa, #c084fc, #f472b6)', label: 'Holographic Set', size: 'normal', likes: 612, src: 'https://images.unsplash.com/photo-1610992015762-45dca7fa3a85?w=400&h=450&fit=crop&q=80' },
  { id: 4, category: 'Chrome', gradient: 'linear-gradient(135deg, #1a0050, #7c3aed, #c0c0c0)', label: 'Dark Chrome', size: 'wide', likes: 329, src: 'https://images.unsplash.com/photo-1604654894611-6973b376cbde?w=400&h=300&fit=crop&q=80' },

  // Pink Sets
  { id: 5, category: 'Pink Sets', gradient: 'linear-gradient(135deg, #fce7f3, #f9a8d4, #f472b6)', label: 'Bubblegum Pink', size: 'normal', likes: 789, src: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=400&h=450&fit=crop&q=80' },
  { id: 6, category: 'Pink Sets', gradient: 'linear-gradient(135deg, #F5D7E3, #E9D5FF, #C084FC)', label: 'Pink Lavender Ombré', size: 'tall', likes: 543, src: 'https://images.unsplash.com/photo-1619607146034-5a05296c8f9a?w=400&h=600&fit=crop&q=80' },
  { id: 7, category: 'Pink Sets', gradient: 'linear-gradient(135deg, #ffe4e6, #fda4af, #be123c)', label: 'Cherry Blossom', size: 'normal', likes: 661, src: 'https://images.unsplash.com/photo-1612887390768-fb02affea7a6?w=400&h=450&fit=crop&q=80' },
  { id: 8, category: 'Pink Sets', gradient: 'linear-gradient(135deg, #fdf2f8, #f9a8d4, #ec4899, #db2777)', label: 'Hot Pink Gloss', size: 'normal', likes: 475, src: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=400&h=450&fit=crop&q=80' },

  // 3D Art
  { id: 9, category: '3D Art', gradient: 'linear-gradient(135deg, #f8f4f0, #f9a8d4, #c084fc)', label: '3D Flower Set', size: 'tall', likes: 912, src: 'https://images.unsplash.com/photo-1736434518489-0eb84070017f?w=400&h=600&fit=crop&q=80' },
  { id: 10, category: '3D Art', gradient: 'linear-gradient(135deg, #1a0a2e, #7c3aed, #f472b6)', label: 'Crystal 3D Art', size: 'normal', likes: 834, src: 'https://images.unsplash.com/photo-1571290274554-6a2eaa771e5f?w=400&h=450&fit=crop&q=80' },
  { id: 11, category: '3D Art', gradient: 'linear-gradient(135deg, #fff7ed, #fed7aa, #fb923c)', label: 'Floral Gems', size: 'normal', likes: 567, src: 'https://images.unsplash.com/photo-1604902396830-aca29e19b067?w=400&h=450&fit=crop&q=80' },

  // Minimal
  { id: 12, category: 'Minimal', gradient: 'linear-gradient(135deg, #f8f4f0, #e7e5e4, #d6d3d1)', label: 'Nude Almond', size: 'normal', likes: 398, src: 'https://images.unsplash.com/photo-1688583417770-ff6cc18071dc?w=400&h=450&fit=crop&q=80' },
  { id: 13, category: 'Minimal', gradient: 'linear-gradient(135deg, #0f172a, #1e293b, #334155)', label: 'Black French Tips', size: 'tall', likes: 723, src: 'https://images.unsplash.com/photo-1618606679166-7f313aa5b26f?w=400&h=600&fit=crop&q=80' },
  { id: 14, category: 'Minimal', gradient: 'linear-gradient(135deg, #fefce8, #fef9c3, #fde047)', label: 'Butter Yellow', size: 'normal', likes: 445, src: 'https://images.unsplash.com/photo-1599206676335-193c82b13c9e?w=400&h=450&fit=crop&q=80' },
  { id: 15, category: 'Minimal', gradient: 'linear-gradient(135deg, #f0fdf4, #bbf7d0, #86efac)', label: 'Soft Mint', size: 'wide', likes: 311, src: 'https://images.unsplash.com/photo-1587729927069-ef3b7a5ab9b4?w=400&h=300&fit=crop&q=80' },

  // Glam
  { id: 16, category: 'Glam', gradient: 'linear-gradient(135deg, #1a0a2e, #C084FC, #F5D7E3)', label: 'Purple Glam Set', size: 'tall', likes: 1043, src: 'https://images.unsplash.com/photo-1690749138086-7422f71dc159?w=400&h=600&fit=crop&q=80' },
  { id: 17, category: 'Glam', gradient: 'linear-gradient(135deg, #111827, #f59e0b, #fef3c7)', label: 'Gold Drip Glam', size: 'normal', likes: 876, src: 'https://images.unsplash.com/photo-1630843599725-32ead7671867?w=400&h=450&fit=crop&q=80' },
  { id: 18, category: 'Glam', gradient: 'linear-gradient(135deg, #0f172a, #be185d, #f472b6, #fda4af)', label: 'Hot Glam Pink', size: 'normal', likes: 654, src: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=400&h=450&fit=crop&q=80' },
];

function GalleryCard({ item, onClick, index }) {
  const heights = { normal: 'h-52', tall: 'h-72', wide: 'h-40' };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      layout
      className={`relative rounded-2xl overflow-hidden cursor-pointer group ${heights[item.size]}`}
      style={{ background: item.gradient }}
      onClick={() => onClick(item)}
    >
      {/* Photo */}
      {item.src && (
        <img
          src={item.src}
          alt={item.label}
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
          onError={(e) => { e.target.style.display = 'none'; }}
        />
      )}

      {/* Shimmer */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background: 'linear-gradient(135deg, transparent 30%, rgba(255,255,255,0.4) 50%, transparent 70%)',
          backgroundSize: '200% 200%',
          animation: 'shimmer 4s linear infinite',
        }}
      />

      {/* Hover overlay */}
      <motion.div
        className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileHover={{ scale: 1, opacity: 1 }}
          className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-2"
        >
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
          </svg>
        </motion.div>
        <span className="text-white text-xs font-semibold text-center px-2">{item.label}</span>
        <span className="text-white/60 text-xs mt-1">♥ {item.likes}</span>
      </motion.div>

      {/* Category badge */}
      <div className="absolute top-2 left-2">
        <span className="text-xs px-2 py-1 rounded-full bg-black/30 backdrop-blur-sm text-white/80 font-medium">
          {item.category}
        </span>
      </div>

      {/* Likes */}
      <div className="absolute bottom-2 right-2 flex items-center gap-1">
        <span className="text-xs text-white/60 bg-black/30 backdrop-blur-sm px-2 py-1 rounded-full">
          ♥ {item.likes}
        </span>
      </div>
    </motion.div>
  );
}

function Lightbox({ item, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="lightbox-overlay"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{ type: 'spring', damping: 25 }}
        className="relative rounded-3xl overflow-hidden max-w-sm w-full mx-4"
        onClick={(e) => e.stopPropagation()}
        style={{ background: item.gradient }}
      >
        <div className="h-80 relative">
          {item.src && (
            <img
              src={item.src}
              alt={item.label}
              className="absolute inset-0 w-full h-full object-cover"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          )}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(135deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)',
              backgroundSize: '200% 200%',
              animation: 'shimmer 3s linear infinite',
            }}
          />
        </div>
        <div className="p-6 bg-dark-charcoal">
          <h3 className="text-white font-semibold text-lg mb-1">{item.label}</h3>
          <p className="text-muted-gray text-sm mb-1">{item.category} · ♥ {item.likes} likes</p>
          <a
            href="#booking"
            onClick={onClose}
            className="btn-primary text-sm mt-4 inline-block"
          >
            Book This Style →
          </a>
        </div>
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white/80 hover:text-white transition-colors"
        >
          ✕
        </button>
      </motion.div>
    </motion.div>
  );
}

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const filtered = activeFilter === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" className="relative py-28 px-6 overflow-hidden" style={{ background: '#0d0d11' }}>
      {/* Top orb */}
      <div
        className="absolute top-0 right-1/4 w-72 h-72 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(192,132,252,0.1) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={ref} className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="section-label mx-auto mb-6"
          >
            ✦ The Portfolio
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="font-display leading-tight mb-4"
            style={{
              fontFamily: "'Bodoni Moda', serif",
              fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
              fontWeight: 800,
            }}
          >
            <span className="gradient-text italic">Nails</span> That
            <br />Go Viral
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-muted-gray max-w-md mx-auto"
          >
            Every set photographed, every design saved. Browse the gallery
            for inspo or show me what you love.
          </motion.p>
        </div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap gap-2 justify-center mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`filter-pill ${activeFilter === cat ? 'active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Masonry-style grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="columns-2 sm:columns-3 lg:columns-4 gap-3 space-y-3"
          >
            {filtered.map((item, i) => (
              <div key={item.id} className="break-inside-avoid mb-3">
                <GalleryCard item={item} onClick={setLightboxItem} index={i} />
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Load more */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2 text-sm"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            See 200+ More on Instagram →
          </a>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
