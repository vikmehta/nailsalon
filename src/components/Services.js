'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const services = [
  {
    name: 'Acrylic Full Set',
    desc: 'Classic length, strong structure, endless shape options. The OG nail extension.',
    price: '$65',
    duration: '90 min',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <path d="M12 3L20.5 9.5L18 21H6L3.5 9.5L12 3Z" stroke="#F5D7E3" strokeWidth="1.3" strokeLinejoin="round"/>
        <line x1="3.5" y1="9.5" x2="20.5" y2="9.5" stroke="#C084FC" strokeWidth="1.1"/>
        <path d="M12 3L8.5 9.5" stroke="#F5D7E3" strokeWidth="0.8" strokeLinecap="round" opacity="0.5"/>
        <path d="M12 3L15.5 9.5" stroke="#F5D7E3" strokeWidth="0.8" strokeLinecap="round" opacity="0.5"/>
        <path d="M8 11.5L6 21" stroke="#C084FC" strokeWidth="0.6" strokeLinecap="round" opacity="0.3"/>
        <path d="M16 11.5L18 21" stroke="#C084FC" strokeWidth="0.6" strokeLinecap="round" opacity="0.3"/>
      </svg>
    ),
    gradient: 'linear-gradient(135deg, rgba(245,215,227,0.1), rgba(192,132,252,0.06))',
    glow: 'rgba(245,215,227,0.2)',
    tag: 'Popular',
  },
  {
    name: 'Gel Nails',
    desc: 'Natural-looking, chip-resistant, flexible wear. Perfect for everyday glam.',
    price: '$55',
    duration: '75 min',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <path d="M12 2.5C12 2.5 19.5 10 19.5 15.5C19.5 19.09 16.09 22 12 22C7.91 22 4.5 19.09 4.5 15.5C4.5 10 12 2.5 12 2.5Z" stroke="#C084FC" strokeWidth="1.3"/>
        <path d="M9.5 12.5C9.5 12.5 10 10.8 11.8 9.8" stroke="#F5D7E3" strokeWidth="1.1" strokeLinecap="round" opacity="0.65"/>
        <path d="M8.5 16C8.5 16 9.5 13.5 11.5 12.5" stroke="#F5D7E3" strokeWidth="0.9" strokeLinecap="round" opacity="0.4"/>
      </svg>
    ),
    gradient: 'linear-gradient(135deg, rgba(192,132,252,0.1), rgba(233,213,255,0.06))',
    glow: 'rgba(192,132,252,0.2)',
    tag: 'Best Value',
  },
  {
    name: 'Chrome Finish',
    desc: 'Mirror-effect metallic shine. Available in rose gold, silver, holographic & more.',
    price: '+$15',
    duration: '15 min add-on',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="#F5D7E3" strokeWidth="1.3"/>
        <path d="M5.5 8.5C7.2 7 9.5 6 12 6C14.5 6 16.8 7 18.5 8.5" stroke="#F5D7E3" strokeWidth="1.2" strokeLinecap="round" opacity="0.4"/>
        <path d="M7.5 10.5C9 9.3 10.4 8.7 12 8.7C13.6 8.7 15 9.3 16.5 10.5" stroke="#C084FC" strokeWidth="1.1" strokeLinecap="round" opacity="0.75"/>
        <path d="M9.5 12.5C10.3 11.8 11.1 11.5 12 11.5C12.9 11.5 13.7 11.8 14.5 12.5" stroke="#F5D7E3" strokeWidth="0.9" strokeLinecap="round" opacity="0.6"/>
        <circle cx="7.5" cy="8.5" r="1.2" fill="#F5D7E3" opacity="0.45"/>
      </svg>
    ),
    gradient: 'linear-gradient(135deg, rgba(148,163,184,0.1), rgba(245,215,227,0.06))',
    glow: 'rgba(233,213,255,0.2)',
    tag: 'Trending',
  },
  {
    name: 'French Tips',
    desc: 'Classic white tips, ombré fade, or colored reversed French. Timeless & chic.',
    price: '$60',
    duration: '80 min',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <path d="M8 10.5C7.5 7.5 9 3 12 3C15 3 16.5 7.5 16 10.5" stroke="#F5D7E3" strokeWidth="1.3" strokeLinecap="round"/>
        <rect x="7.5" y="10" width="9" height="11" rx="3.5" stroke="#F5D7E3" strokeWidth="1.3"/>
        <path d="M7.5 13.5H16.5" stroke="#C084FC" strokeWidth="1.2" strokeLinecap="round"/>
      </svg>
    ),
    gradient: 'linear-gradient(135deg, rgba(248,244,240,0.08), rgba(245,215,227,0.05))',
    glow: 'rgba(248,244,240,0.15)',
    tag: null,
  },
  {
    name: '3D Nail Art',
    desc: 'Sculpted charms, flowers, gems, and textures. Full editorial luxury on your nails.',
    price: 'from $15',
    duration: '30 min add-on',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <ellipse cx="12" cy="6.5" rx="2.2" ry="4" stroke="#C084FC" strokeWidth="1.2" transform="rotate(0 12 12)"/>
        <ellipse cx="12" cy="6.5" rx="2.2" ry="4" stroke="#C084FC" strokeWidth="1.2" transform="rotate(60 12 12)"/>
        <ellipse cx="12" cy="6.5" rx="2.2" ry="4" stroke="#C084FC" strokeWidth="1.2" transform="rotate(120 12 12)"/>
        <ellipse cx="12" cy="6.5" rx="2.2" ry="4" stroke="#C084FC" strokeWidth="1.2" transform="rotate(180 12 12)"/>
        <ellipse cx="12" cy="6.5" rx="2.2" ry="4" stroke="#C084FC" strokeWidth="1.2" transform="rotate(240 12 12)"/>
        <ellipse cx="12" cy="6.5" rx="2.2" ry="4" stroke="#C084FC" strokeWidth="1.2" transform="rotate(300 12 12)"/>
        <circle cx="12" cy="12" r="2.8" stroke="#F5D7E3" strokeWidth="1.2"/>
      </svg>
    ),
    gradient: 'linear-gradient(135deg, rgba(244,63,94,0.08), rgba(192,132,252,0.06))',
    glow: 'rgba(244,63,94,0.2)',
    tag: 'Exclusive',
  },
  {
    name: 'Custom Design',
    desc: 'Bring your inspo pic — I\'ll recreate it or make something even better just for you.',
    price: 'from $80',
    duration: '2+ hrs',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <path d="M20.5 4L10.5 14" stroke="#F5D7E3" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M18 2.5L21.5 6" stroke="#F5D7E3" strokeWidth="1.2" strokeLinecap="round" opacity="0.5"/>
        <path d="M10.5 14C10.5 14 8.2 13 7 14.2C5.8 15.5 5.5 17.2 6.2 18.2C7 19.2 8.8 18.7 9.8 17.5C10.8 16.3 10.5 14 10.5 14Z" stroke="#C084FC" strokeWidth="1.2" strokeLinejoin="round"/>
        <path d="M6.2 18.2C5.5 19 4.2 20.2 3.5 21.5C5 21 6.5 19.5 6.2 18.2Z" stroke="#F5D7E3" strokeWidth="1.1" strokeLinejoin="round" opacity="0.55"/>
      </svg>
    ),
    gradient: 'linear-gradient(135deg, rgba(192,132,252,0.1), rgba(244,63,94,0.05))',
    glow: 'rgba(192,132,252,0.25)',
    tag: 'Signature',
  },
  {
    name: 'Press-On Sets',
    desc: 'Pre-made custom sets shipped to you or picked up. Salon quality without the chair.',
    price: 'from $35',
    duration: 'Ready in 2 days',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <rect x="4" y="11" width="16" height="10.5" rx="2" stroke="#C084FC" strokeWidth="1.3"/>
        <path d="M4 15H20" stroke="#C084FC" strokeWidth="1" strokeLinecap="round" opacity="0.4"/>
        <path d="M12 11V21.5" stroke="#F5D7E3" strokeWidth="0.9" strokeLinecap="round" opacity="0.35"/>
        <path d="M12 11C12 11 9.5 9 7.8 9.6C6.1 10.2 6.8 11.5 8.5 11.5C10.2 11.5 12 11 12 11Z" stroke="#F5D7E3" strokeWidth="1.2" strokeLinejoin="round"/>
        <path d="M12 11C12 11 14.5 9 16.2 9.6C17.9 10.2 17.2 11.5 15.5 11.5C13.8 11.5 12 11 12 11Z" stroke="#F5D7E3" strokeWidth="1.2" strokeLinejoin="round"/>
      </svg>
    ),
    gradient: 'linear-gradient(135deg, rgba(245,215,227,0.08), rgba(233,213,255,0.05))',
    glow: 'rgba(245,215,227,0.15)',
    tag: null,
  },
  {
    name: 'Nail Repair',
    desc: 'Broken, lifted, or cracked? I\'ll fix it fast so your set looks flawless again.',
    price: '$10/nail',
    duration: '15–30 min',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
        <path d="M5.5 18.5L14 10" stroke="#C084FC" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M14 10L16.5 7.5C16.5 7.5 18.8 5.5 20 7C21.2 8.5 19.5 11 19.5 11L17 13.5L14 10Z" stroke="#F5D7E3" strokeWidth="1.2" strokeLinejoin="round"/>
        <path d="M7 5V7.5" stroke="#F5D7E3" strokeWidth="1.1" strokeLinecap="round" opacity="0.55"/>
        <path d="M5.75 6.25H8.25" stroke="#F5D7E3" strokeWidth="1.1" strokeLinecap="round" opacity="0.55"/>
        <path d="M19.5 14V16" stroke="#C084FC" strokeWidth="1" strokeLinecap="round" opacity="0.5"/>
        <path d="M18.5 15H20.5" stroke="#C084FC" strokeWidth="1" strokeLinecap="round" opacity="0.5"/>
        <circle cx="3.5" cy="11" r="0.9" fill="#F5D7E3" opacity="0.5"/>
      </svg>
    ),
    gradient: 'linear-gradient(135deg, rgba(148,163,184,0.06), rgba(192,132,252,0.05))',
    glow: 'rgba(192,132,252,0.15)',
    tag: null,
  },
];

function ServiceCard({ service, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 4) * 0.1 }}
      className="group relative rounded-3xl p-6 cursor-pointer overflow-hidden"
      style={{
        background: service.gradient,
        border: '1px solid rgba(255,255,255,0.07)',
        transition: 'all 0.4s ease',
      }}
      whileHover={{
        y: -6,
        transition: { duration: 0.3 },
      }}
    >
      {/* Glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl"
        style={{ boxShadow: `0 0 40px ${service.glow}`, border: `1px solid ${service.glow}` }}
      />

      {/* Top row */}
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
          style={{ background: 'rgba(255,255,255,0.06)' }}
        >
          {service.icon}
        </div>
        {service.tag && (
          <span
            className="text-xs font-semibold px-3 py-1 rounded-full"
            style={{
              background: 'linear-gradient(135deg, rgba(245,215,227,0.15), rgba(192,132,252,0.15))',
              border: '1px solid rgba(192,132,252,0.25)',
              color: '#E9D5FF',
            }}
          >
            {service.tag}
          </span>
        )}
      </div>

      {/* Name */}
      <h3
        className="text-lg font-semibold text-white mb-2 group-hover:gradient-text transition-all"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        {service.name}
      </h3>

      {/* Description */}
      <p className="text-sm text-muted-gray leading-relaxed mb-5">{service.desc}</p>

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-white/5">
        <div>
          <span
            className="text-xl font-bold gradient-text-pink"
            style={{ fontFamily: "'Bodoni Moda', serif" }}
          >
            {service.price}
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-gray">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z" />
          </svg>
          {service.duration}
        </div>
      </div>

      {/* Hover: Book CTA */}
      <motion.div
        className="mt-4 overflow-hidden"
        initial={{ height: 0, opacity: 0 }}
        whileHover={{ height: 'auto', opacity: 1 }}
      >
        <a
          href="#booking"
          className="btn-primary text-xs w-full text-center block mt-0"
          style={{ fontSize: '0.8rem', padding: '10px 20px' }}
        >
          Book This Service →
        </a>
      </motion.div>
    </motion.div>
  );
}

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" className="relative py-28 px-6 overflow-hidden" style={{ background: '#0e0d18' }}>
      {/* Pink blush orb — left */}
      <div
        className="absolute left-0 top-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(245,215,227,0.1) 0%, transparent 70%)',
          filter: 'blur(50px)',
          transform: 'translateY(-50%)',
        }}
      />
      {/* Purple orb — right */}
      <div
        className="absolute right-0 bottom-0 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(192,132,252,0.1) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
      {/* Abstract diamond grid — top right */}
      <div className="absolute top-0 right-0 w-72 h-72 pointer-events-none" style={{ opacity: 0.04 }}>
        <svg viewBox="0 0 200 200" fill="none" style={{ width: '100%', height: '100%' }}>
          {[0,1,2,3,4].map(row =>
            [0,1,2,3,4].map(col => {
              const x = col * 40 + (row % 2 === 0 ? 0 : 20);
              const y = row * 30;
              return <path key={`${row}-${col}`} d={`M${x+20} ${y} L${x+40} ${y+15} L${x+20} ${y+30} L${x} ${y+15} Z`} stroke="#F5D7E3" strokeWidth="0.8"/>;
            })
          )}
        </svg>
      </div>
      {/* Abstract arc lines — bottom left */}
      <div className="absolute bottom-10 left-0 w-64 h-48 pointer-events-none" style={{ opacity: 0.045 }}>
        <svg viewBox="0 0 200 150" fill="none" style={{ width: '100%', height: '100%' }}>
          <path d="M-10 140 Q60 60 180 100" stroke="#C084FC" strokeWidth="1.2" strokeLinecap="round"/>
          <path d="M-10 120 Q70 40 180 80" stroke="#F5D7E3" strokeWidth="1" strokeLinecap="round"/>
          <path d="M-10 100 Q80 20 180 60" stroke="#C084FC" strokeWidth="0.8" strokeLinecap="round"/>
          <path d="M-10 80 Q90 0 180 40" stroke="#F5D7E3" strokeWidth="0.6" strokeLinecap="round"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={ref} className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="section-label mx-auto mb-6"
          >
            ✦ What I Offer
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
            Services &{' '}
            <span className="gradient-text italic">Pricing</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-muted-gray max-w-lg mx-auto"
          >
            Every service is crafted with care, creativity, and the best products.
            No shortcuts, ever.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service, i) => (
            <ServiceCard key={i} service={service} index={i} />
          ))}
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center text-xs text-muted-gray mt-8"
        >
          All prices are starting rates. Complex designs may vary. DM for a custom quote 💜
        </motion.p>
      </div>
    </section>
  );
}
