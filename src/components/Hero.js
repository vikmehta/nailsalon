'use client';

import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const marqueeItems = [
  '✦ Acrylic Nails', '✦ Gel Sets', '✦ Chrome Finish', '✦ 3D Nail Art',
  '✦ French Tips', '✦ Ombré Nails', '✦ Press-Ons', '✦ Custom Designs',
  '✦ Nail Repair', '✦ Cuticle Care', '✦ Nail Extensions',
];

const floatingSparkles = [
  { x: '12%', y: '20%', size: 18, delay: 0, duration: 4 },
  { x: '85%', y: '15%', size: 12, delay: 1, duration: 5.5 },
  { x: '72%', y: '75%', size: 20, delay: 0.5, duration: 3.8 },
  { x: '8%', y: '65%', size: 14, delay: 1.5, duration: 4.8 },
  { x: '55%', y: '88%', size: 10, delay: 0.8, duration: 6 },
  { x: '40%', y: '12%', size: 16, delay: 2, duration: 4.2 },
  { x: '92%', y: '50%', size: 11, delay: 0.3, duration: 5 },
];

function Sparkle({ x, y, size, delay, duration }) {
  return (
    <motion.div
      className="absolute pointer-events-none"
      style={{ left: x, top: y }}
      animate={{
        opacity: [0, 1, 0],
        scale: [0.5, 1, 0.5],
        rotate: [0, 180, 360],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2L13.5 9.5L21 11L13.5 12.5L12 20L10.5 12.5L3 11L10.5 9.5L12 2Z"
          fill="url(#sparkleGrad)"
        />
        <defs>
          <linearGradient id="sparkleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5D7E3" />
            <stop offset="100%" stopColor="#C084FC" />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  );
}

const nailCards = [
  { gradient: 'linear-gradient(135deg, #F5D7E3, #E9D5FF, #C084FC)', label: 'Chrome Pink', src: 'https://images.unsplash.com/photo-1610992015836-7c249d75782d?w=200&h=260&fit=crop&q=80' },
  { gradient: 'linear-gradient(135deg, #1a0a2e, #3d1a7a, #7c3aed)', label: 'Dark Purple', src: 'https://images.unsplash.com/photo-1641814250010-9887d86eedfd?w=200&h=260&fit=crop&q=80' },
  { gradient: 'linear-gradient(135deg, #0f172a, #7f1d1d, #F5D7E3)', label: 'Burgundy Glam', src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=200&h=260&fit=crop&q=80' },
  { gradient: 'linear-gradient(135deg, #F4EDE4, #F5D7E3, #fbbf24)', label: 'Nude & Gold', src: 'https://images.unsplash.com/photo-1571290274554-6a2eaa771e5f?w=200&h=260&fit=crop&q=80' },
];

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 600], [0, 60]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col overflow-hidden"
      style={{ background: '#0B0B0F' }}
    >
      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute rounded-full"
          style={{
            width: '55vw',
            height: '55vw',
            left: '-15vw',
            top: '-10vw',
            background: 'radial-gradient(circle, rgba(245,215,227,0.16) 0%, rgba(245,215,227,0.06) 50%, transparent 70%)',
            animation: 'orbMove1 16s ease-in-out infinite',
          }}
        />
        <motion.div
          className="absolute rounded-full"
          style={{
            width: '60vw',
            height: '60vw',
            right: '-20vw',
            top: '10vw',
            background: 'radial-gradient(circle, rgba(192,132,252,0.18) 0%, rgba(192,132,252,0.07) 50%, transparent 70%)',
            animation: 'orbMove2 20s ease-in-out infinite',
          }}
        />
        <motion.div
          className="absolute rounded-full"
          style={{
            width: '40vw',
            height: '40vw',
            left: '30vw',
            bottom: '0',
            background: 'radial-gradient(circle, rgba(245,215,227,0.12) 0%, rgba(233,213,255,0.05) 50%, transparent 70%)',
            animation: 'orbMove3 14s ease-in-out infinite',
          }}
        />
        {/* Pink blush wash — bottom left */}
        <div
          className="absolute rounded-full"
          style={{
            width: '35vw',
            height: '35vw',
            left: '5vw',
            bottom: '10vh',
            background: 'radial-gradient(circle, rgba(245,215,227,0.1) 0%, transparent 65%)',
            filter: 'blur(30px)',
          }}
        />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
        {/* Abstract decorative ring — bottom right */}
        <div
          className="absolute pointer-events-none abstract-spin"
          style={{
            width: '38vw',
            height: '38vw',
            right: '-8vw',
            bottom: '-8vw',
          }}
        >
          <svg viewBox="0 0 200 200" fill="none" style={{ width: '100%', height: '100%', opacity: 0.06 }}>
            <circle cx="100" cy="100" r="95" stroke="#F5D7E3" strokeWidth="1"/>
            <circle cx="100" cy="100" r="78" stroke="#C084FC" strokeWidth="0.5" strokeDasharray="4 6"/>
            <circle cx="100" cy="100" r="60" stroke="#F5D7E3" strokeWidth="0.5"/>
            <path d="M100 5 L105 95 L195 100 L105 105 L100 195 L95 105 L5 100 L95 95 Z" stroke="#F5D7E3" strokeWidth="0.5" opacity="0.5"/>
          </svg>
        </div>
        {/* Abstract petal cluster — top left */}
        <div
          className="absolute pointer-events-none"
          style={{ left: '2vw', top: '15vh', width: '18vw', height: '18vw', opacity: 0.05 }}
        >
          <svg viewBox="0 0 120 120" fill="none" style={{ width: '100%', height: '100%' }}>
            <ellipse cx="60" cy="30" rx="12" ry="24" stroke="#F5D7E3" strokeWidth="1.2" transform="rotate(0 60 60)"/>
            <ellipse cx="60" cy="30" rx="12" ry="24" stroke="#C084FC" strokeWidth="1.2" transform="rotate(45 60 60)"/>
            <ellipse cx="60" cy="30" rx="12" ry="24" stroke="#F5D7E3" strokeWidth="1.2" transform="rotate(90 60 60)"/>
            <ellipse cx="60" cy="30" rx="12" ry="24" stroke="#C084FC" strokeWidth="1.2" transform="rotate(135 60 60)"/>
            <circle cx="60" cy="60" r="8" stroke="#F5D7E3" strokeWidth="1.2"/>
          </svg>
        </div>
      </div>

      {/* Floating sparkles */}
      {floatingSparkles.map((s, i) => (
        <Sparkle key={i} {...s} />
      ))}

      {/* Main content */}
      <motion.div
        className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 pt-24 pb-10"
        style={{ y: y1, opacity }}
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="section-label mb-8"
        >
          <span className="animate-pulse-glow">✦</span>
          Est. 2024 · Premium Nail Studio · Montréal
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-display leading-none mb-6"
          style={{
            fontFamily: "'Bodoni Moda', serif",
            fontSize: 'clamp(3rem, 9vw, 8rem)',
            fontWeight: 900,
            letterSpacing: '-0.02em',
          }}
        >
          <span className="block text-white">Your Nails.</span>
          <span className="block gradient-text italic">Your Vibe.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="text-muted-gray text-lg md:text-xl max-w-xl leading-relaxed mb-10"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          Luxury nail art crafted with love. Acrylics, chrome, 3D sets &
          custom designs — because every look tells a story.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
        >
          <motion.a
            href="#booking"
            className="btn-primary text-sm font-semibold inline-flex items-center gap-2 relative z-10"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
          >
            Book Appointment ✦
          </motion.a>
          <motion.a
            href="#gallery"
            className="btn-secondary text-sm inline-flex items-center gap-2"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            View Gallery →
          </motion.a>
          <motion.a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary text-sm inline-flex items-center gap-2"
            whileHover={{ scale: 1.03 }}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            DM on Instagram
          </motion.a>
        </motion.div>

        {/* Nail Art Preview Cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1 }}
          className="flex gap-3 justify-center flex-wrap px-4"
        >
          {nailCards.map((card, i) => (
            <motion.div
              key={i}
              className="relative rounded-2xl overflow-hidden shadow-card"
              style={{
                width: '100px',
                height: '130px',
                background: card.gradient,
                animationDelay: `${i * 0.3}s`,
              }}
              animate={{
                y: [0, i % 2 === 0 ? -10 : 10, 0],
              }}
              transition={{
                duration: 4 + i * 0.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              whileHover={{ scale: 1.08, y: -8 }}
            >
              {card.src && (
                <img
                  src={card.src}
                  alt={card.label}
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="lazy"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-2 left-0 right-0 text-center">
                <span className="text-xs text-white/70 font-medium">{card.label}</span>
              </div>
              {/* Shimmer overlay */}
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  background: 'linear-gradient(135deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)',
                  backgroundSize: '200% 200%',
                  animation: 'shimmer 3s linear infinite',
                }}
              />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Marquee Strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="relative z-10 border-t border-white/5 py-4 overflow-hidden"
        style={{ background: 'rgba(255,255,255,0.02)' }}
      >
        <div className="flex whitespace-nowrap" style={{ animation: 'marquee 25s linear infinite' }}>
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-4 px-6 text-sm font-medium"
              style={{ color: i % 3 === 0 ? '#F5D7E3' : i % 3 === 1 ? '#C084FC' : '#E9D5FF' }}
            >
              {item}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-20 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-white/30 uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent"
        />
      </motion.div>
    </section>
  );
}
