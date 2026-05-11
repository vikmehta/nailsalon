'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const services = [
  {
    name: 'Acrylic Full Set',
    desc: 'Classic length, strong structure, endless shape options. The OG nail extension.',
    price: '$65',
    duration: '90 min',
    icon: '💎',
    gradient: 'linear-gradient(135deg, rgba(245,215,227,0.1), rgba(192,132,252,0.06))',
    glow: 'rgba(245,215,227,0.2)',
    tag: 'Popular',
  },
  {
    name: 'Gel Nails',
    desc: 'Natural-looking, chip-resistant, flexible wear. Perfect for everyday glam.',
    price: '$55',
    duration: '75 min',
    icon: '✨',
    gradient: 'linear-gradient(135deg, rgba(192,132,252,0.1), rgba(233,213,255,0.06))',
    glow: 'rgba(192,132,252,0.2)',
    tag: 'Best Value',
  },
  {
    name: 'Chrome Finish',
    desc: 'Mirror-effect metallic shine. Available in rose gold, silver, holographic & more.',
    price: '+$15',
    duration: '15 min add-on',
    icon: '🪞',
    gradient: 'linear-gradient(135deg, rgba(148,163,184,0.1), rgba(245,215,227,0.06))',
    glow: 'rgba(233,213,255,0.2)',
    tag: 'Trending',
  },
  {
    name: 'French Tips',
    desc: 'Classic white tips, ombré fade, or colored reversed French. Timeless & chic.',
    price: '$60',
    duration: '80 min',
    icon: '🤍',
    gradient: 'linear-gradient(135deg, rgba(248,244,240,0.08), rgba(245,215,227,0.05))',
    glow: 'rgba(248,244,240,0.15)',
    tag: null,
  },
  {
    name: '3D Nail Art',
    desc: 'Sculpted charms, flowers, gems, and textures. Full editorial luxury on your nails.',
    price: 'from $15',
    duration: '30 min add-on',
    icon: '🌸',
    gradient: 'linear-gradient(135deg, rgba(244,63,94,0.08), rgba(192,132,252,0.06))',
    glow: 'rgba(244,63,94,0.2)',
    tag: 'Exclusive',
  },
  {
    name: 'Custom Design',
    desc: 'Bring your inspo pic — I\'ll recreate it or make something even better just for you.',
    price: 'from $80',
    duration: '2+ hrs',
    icon: '🎨',
    gradient: 'linear-gradient(135deg, rgba(192,132,252,0.1), rgba(244,63,94,0.05))',
    glow: 'rgba(192,132,252,0.25)',
    tag: 'Signature',
  },
  {
    name: 'Press-On Sets',
    desc: 'Pre-made custom sets shipped to you or picked up. Salon quality without the chair.',
    price: 'from $35',
    duration: 'Ready in 2 days',
    icon: '📦',
    gradient: 'linear-gradient(135deg, rgba(245,215,227,0.08), rgba(233,213,255,0.05))',
    glow: 'rgba(245,215,227,0.15)',
    tag: null,
  },
  {
    name: 'Nail Repair',
    desc: 'Broken, lifted, or cracked? I\'ll fix it fast so your set looks flawless again.',
    price: '$10/nail',
    duration: '15–30 min',
    icon: '🔧',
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
    <section id="services" className="relative py-28 px-6 overflow-hidden" style={{ background: '#111115' }}>
      {/* Decorative orb */}
      <div
        className="absolute left-0 top-1/2 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(245,215,227,0.08) 0%, transparent 70%)',
          filter: 'blur(50px)',
          transform: 'translateY(-50%)',
        }}
      />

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
