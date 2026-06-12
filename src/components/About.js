'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: '500+', label: 'Happy Clients' },
  { value: '2 yrs', label: 'Experience' },
  { value: '50+', label: 'Nail Designs' },
  { value: '5★', label: 'Avg Rating' },
];

const badges = [
  {
    label: 'Certified Nail Technician',
    icon: (
      <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="8" r="5" stroke="#C084FC" strokeWidth="1.2"/>
        <path d="M7 8l2 2 4-4" stroke="#F5D7E3" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M7.5 14l-1 4.5 3.5-2 3.5 2-1-4.5" stroke="#C084FC" strokeWidth="1.1" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    label: 'Acrylic Specialist',
    icon: (
      <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 20 20" fill="none">
        <rect x="7" y="9" width="6" height="9" rx="2" stroke="#F5D7E3" strokeWidth="1.2"/>
        <rect x="8" y="6" width="4" height="4" rx="1" stroke="#C084FC" strokeWidth="1.1"/>
        <path d="M9.5 4h1" stroke="#F5D7E3" strokeWidth="1.3" strokeLinecap="round"/>
        <path d="M8.5 14c0 0 .7-1.2 1.5-1.2s1.5 1.2 1.5 1.2" stroke="#C084FC" strokeWidth="0.9" strokeLinecap="round" opacity="0.6"/>
      </svg>
    ),
  },
  {
    label: '3D Nail Art Pro',
    icon: (
      <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 20 20" fill="none">
        <path d="M10 1.5l2.2 6.2H18l-5 3.5 1.9 6-5.1-3.7-5.1 3.7 1.9-6-5-3.5h5.8L10 1.5Z" stroke="#C084FC" strokeWidth="1.15" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    label: 'Youth Beauty Award 2024',
    icon: (
      <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 20 20" fill="none">
        <path d="M5.5 3.5h9v8c0 2.5-2 4.5-4.5 4.5S5.5 14 5.5 11.5v-8Z" stroke="#F5D7E3" strokeWidth="1.2"/>
        <path d="M5.5 7H3s0 4 2.5 4.5" stroke="#C084FC" strokeWidth="1.1" strokeLinecap="round"/>
        <path d="M14.5 7H17s0 4-2.5 4.5" stroke="#C084FC" strokeWidth="1.1" strokeLinecap="round"/>
        <path d="M10 16v2" stroke="#F5D7E3" strokeWidth="1.2" strokeLinecap="round"/>
        <path d="M7 18h6" stroke="#F5D7E3" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: 'Custom Design Expert',
    icon: (
      <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 20 20" fill="none">
        <path d="M10 2C6.1 2 3 5.1 3 9c0 3 2 5 3.5 5 1.2 0 1.5-.8 1.5-.8S8.5 15 10 15c3.3 0 7-2.8 7-6 0-3.9-3.1-7-7-7Z" stroke="#C084FC" strokeWidth="1.2"/>
        <circle cx="7.5" cy="7.5" r="1" fill="#F5D7E3"/>
        <circle cx="12.5" cy="7" r="1" fill="#F5D7E3"/>
        <circle cx="13.5" cy="10.5" r="1" fill="#C084FC"/>
        <circle cx="7" cy="11" r="1" fill="#C084FC"/>
      </svg>
    ),
  },
  {
    label: 'Press-On Queen',
    icon: (
      <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 20 20" fill="none">
        <path d="M3.5 14.5V9l3 3.5 3.5-8 3.5 8 3-3.5v5.5H3.5Z" stroke="#F5D7E3" strokeWidth="1.2" strokeLinejoin="round"/>
        <path d="M3.5 14.5h13" stroke="#C084FC" strokeWidth="1.1" strokeLinecap="round"/>
        <circle cx="3.5" cy="8.5" r="1" fill="#C084FC"/>
        <circle cx="16.5" cy="8.5" r="1" fill="#C084FC"/>
        <circle cx="10" cy="4" r="1.1" fill="#F5D7E3"/>
      </svg>
    ),
  },
];

const timeline = [
  { year: '2022', text: "Started doing nails for friends & family in my bedroom. The obsession was real from day one." },
  { year: '2023', text: "Got my nail tech certification and started taking real clients. My TikTok blew up overnight." },
  { year: '2024', text: "Launched Gloss by Mia officially. 500+ clients, viral sets, and the journey is just beginning." },
];

function StatCard({ value, label, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="card-glass p-6 text-center"
    >
      <div
        className="text-3xl font-display font-bold gradient-text mb-1"
        style={{ fontFamily: "'Bodoni Moda', serif" }}
      >
        {value}
      </div>
      <div className="text-sm text-muted-gray font-medium">{label}</div>
    </motion.div>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="relative py-28 px-6 overflow-hidden" style={{ background: '#130d17' }}>
      {/* Pink blush background orb — top right */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(245,215,227,0.1) 0%, rgba(192,132,252,0.07) 40%, transparent 70%)',
          filter: 'blur(50px)',
        }}
      />
      {/* Secondary pink orb — bottom left */}
      <div
        className="absolute bottom-0 left-0 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(245,215,227,0.07) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      {/* Abstract floral SVG — bottom right */}
      <div
        className="absolute pointer-events-none abstract-spin-reverse"
        style={{ right: '-5vw', bottom: '-5vw', width: '28vw', height: '28vw', opacity: 0.04 }}
      >
        <svg viewBox="0 0 200 200" fill="none" style={{ width: '100%', height: '100%' }}>
          <ellipse cx="100" cy="45" rx="18" ry="40" stroke="#F5D7E3" strokeWidth="1.5" transform="rotate(0 100 100)"/>
          <ellipse cx="100" cy="45" rx="18" ry="40" stroke="#C084FC" strokeWidth="1.5" transform="rotate(45 100 100)"/>
          <ellipse cx="100" cy="45" rx="18" ry="40" stroke="#F5D7E3" strokeWidth="1.5" transform="rotate(90 100 100)"/>
          <ellipse cx="100" cy="45" rx="18" ry="40" stroke="#C084FC" strokeWidth="1.5" transform="rotate(135 100 100)"/>
          <circle cx="100" cy="100" r="16" stroke="#F5D7E3" strokeWidth="1.5"/>
          <circle cx="100" cy="100" r="7" stroke="#C084FC" strokeWidth="1"/>
        </svg>
      </div>
      {/* Scattered ring accents */}
      <div className="absolute top-20 left-10 pointer-events-none" style={{ opacity: 0.05 }}>
        <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
          <circle cx="30" cy="30" r="28" stroke="#F5D7E3" strokeWidth="1"/>
          <circle cx="30" cy="30" r="18" stroke="#C084FC" strokeWidth="0.6" strokeDasharray="3 5"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="section-divider mb-20" />

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Bio */}
          <div ref={ref}>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="section-label mb-6"
            >
              ✦ Meet Your Artist
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display leading-tight mb-6"
              style={{
                fontFamily: "'Bodoni Moda', serif",
                fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                fontWeight: 800,
              }}
            >
              Hey, I&apos;m Mia{' '}
              <span className="gradient-text italic">✦</span>
              <br />
              <span className="text-white/60 text-3xl font-normal italic">
                your fave nail girlie
              </span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="space-y-4 text-muted-gray leading-relaxed"
            >
              <p>
                I&apos;m a 16-year-old nail artist based in Montréal who turned
                a bedroom hobby into a full-on{' '}
                <span className="text-soft-pink font-medium">luxury nail brand</span>.
                What started with doing my friends&apos; nails during lunch
                breaks turned into something I never imagined possible.
              </p>
              <p>
                I specialize in editorial nail art — think{' '}
                <span className="gradient-text-pink font-semibold">chrome finishes</span>,
                intricate 3D designs, and custom sets that look like they walked
                straight off a runway. Every nail is a tiny canvas, and I
                treat it that way.
              </p>
              <p>
                My style? Soft luxury meets bold maximalism. Whether you want
                clean & minimal or full-on glamour, I&apos;ve got you.
                <span className="text-lavender font-medium"> No cookie-cutter sets. Ever.</span>
              </p>
            </motion.div>

            {/* Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-10 space-y-6"
            >
              <h3 className="text-sm uppercase tracking-widest text-muted-gray font-semibold">
                My Journey ✦
              </h3>
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.12 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 flex flex-col items-center">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-rich-black"
                      style={{ background: 'linear-gradient(135deg, #F5D7E3, #C084FC)' }}
                    >
                      {item.year.slice(2)}
                    </div>
                    {i < timeline.length - 1 && (
                      <div className="w-px flex-1 mt-2 bg-gradient-to-b from-glossy-purple/30 to-transparent min-h-[32px]" />
                    )}
                  </div>
                  <div className="pb-4">
                    <div className="text-xs text-glossy-purple font-semibold mb-1">{item.year}</div>
                    <p className="text-white/70 text-sm leading-relaxed">{item.text}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right: Visual + Stats */}
          <div className="space-y-8">
            {/* Profile Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative rounded-4xl overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(245,215,227,0.06), rgba(192,132,252,0.08))',
                border: '1px solid rgba(245,215,227,0.1)',
              }}
            >
              {/* Nail art preview collage */}
              <div className="grid grid-cols-3 gap-1.5 p-4 h-64">
                {[
                  { grad: 'linear-gradient(135deg, #F5D7E3, #E9D5FF)', src: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=200&h=200&fit=crop&q=80' },
                  { grad: 'linear-gradient(135deg, #2d1b4e, #7c3aed)', src: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=200&h=200&fit=crop&q=80' },
                  { grad: 'linear-gradient(135deg, #F4EDE4, #f472b6)', src: 'https://images.unsplash.com/photo-1610992015762-45dca7fa3a85?w=200&h=200&fit=crop&q=80' },
                  { grad: 'linear-gradient(135deg, #0f1218, #1d4ed8, #60a5fa)', src: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=200&h=200&fit=crop&q=80' },
                  { grad: 'linear-gradient(135deg, #1a0a2e, #C084FC, #F5D7E3)', src: 'https://images.unsplash.com/photo-1612887390768-fb02affea7a6?w=200&h=200&fit=crop&q=80' },
                  { grad: 'linear-gradient(135deg, #111827, #f59e0b, #fef3c7)', src: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=200&h=200&fit=crop&q=80' },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className="rounded-2xl relative overflow-hidden"
                    style={{ background: item.grad }}
                    whileHover={{ scale: 1.03 }}
                  >
                    <img
                      src={item.src}
                      alt="nail art"
                      className="absolute inset-0 w-full h-full object-cover"
                      loading="lazy"
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                    <div className="absolute inset-0" style={{
                      background: 'linear-gradient(135deg, transparent 30%, rgba(255,255,255,0.15) 50%, transparent 70%)',
                      backgroundSize: '200% 200%',
                      animation: `shimmer ${3 + i * 0.5}s linear infinite`,
                    }} />
                  </motion.div>
                ))}
              </div>

              {/* Name tag */}
              <div className="px-4 pb-4 flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold text-rich-black"
                  style={{ background: 'linear-gradient(135deg, #F5D7E3, #C084FC)' }}
                >
                  M
                </div>
                <div>
                  <div className="font-semibold text-white">Mia Laurent</div>
                  <div className="text-xs text-muted-gray">@glossbymia · Nail Artist 💅</div>
                </div>
                <div className="ml-auto">
                  <span className="text-xs px-3 py-1 rounded-full bg-glossy-purple/20 text-glossy-purple border border-glossy-purple/30 font-medium">
                    Open for Bookings ✓
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3">
              {stats.map((stat, i) => (
                <StatCard key={i} {...stat} index={i} />
              ))}
            </div>

            {/* Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.5 }}
            >
              <h3 className="text-xs uppercase tracking-widest text-muted-gray font-semibold mb-4">
                Certifications & Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {badges.map((badge, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.55 + i * 0.07 }}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    <span>{badge.icon}</span>
                    <span className="text-white/70 text-xs">{badge.label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
