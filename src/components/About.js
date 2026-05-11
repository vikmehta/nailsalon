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
  { icon: '🎓', label: 'Certified Nail Technician' },
  { icon: '💅', label: 'Acrylic Specialist' },
  { icon: '✨', label: '3D Nail Art Pro' },
  { icon: '🏆', label: 'Youth Beauty Award 2024' },
  { icon: '🎨', label: 'Custom Design Expert' },
  { icon: '💜', label: 'Press-On Queen' },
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
    <section id="about" className="relative py-28 px-6 overflow-hidden" style={{ background: '#0d0d11' }}>
      {/* Background orb */}
      <div
        className="absolute top-1/4 right-0 w-96 h-96 rounded-full opacity-20 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(192,132,252,0.2) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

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
                  'linear-gradient(135deg, #F5D7E3, #E9D5FF)',
                  'linear-gradient(135deg, #2d1b4e, #7c3aed)',
                  'linear-gradient(135deg, #F4EDE4, #f472b6)',
                  'linear-gradient(135deg, #0f1218, #1d4ed8, #60a5fa)',
                  'linear-gradient(135deg, #1a0a2e, #C084FC, #F5D7E3)',
                  'linear-gradient(135deg, #111827, #f59e0b, #fef3c7)',
                ].map((grad, i) => (
                  <motion.div
                    key={i}
                    className="rounded-2xl relative overflow-hidden"
                    style={{ background: grad }}
                    whileHover={{ scale: 1.03 }}
                  >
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
