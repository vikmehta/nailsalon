'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const testimonials = [
  {
    name: 'Aria Chen',
    handle: '@ariachen',
    rating: 5,
    text: "I was so nervous going to a 16-year-old for nails but OMG. Mia is literally a genius. My chrome set got 500+ likes and I had to keep telling everyone where I got them done 😭",
    service: 'Chrome Acrylic Set',
    gradient: 'linear-gradient(135deg, #c0c0c0, #e8e8e8)',
    avatar: 'A',
    avatarGrad: 'linear-gradient(135deg, #c0c0c0, #F5D7E3)',
  },
  {
    name: 'Sofia Martinez',
    handle: '@sofiamtz',
    rating: 5,
    text: "She recreated my Pinterest inspo PERFECTLY and honestly made it even better. The 3D flowers are so delicate and have lasted 3 weeks with zero lifting. Book her NOW before she gets too famous!",
    service: '3D Floral Custom Set',
    gradient: 'linear-gradient(135deg, #F5D7E3, #C084FC)',
    avatar: 'S',
    avatarGrad: 'linear-gradient(135deg, #F5D7E3, #C084FC)',
  },
  {
    name: 'Zoe Thompson',
    handle: '@zoethompson',
    rating: 5,
    text: "The booking process is super easy and Mia is so professional. She took her time to make sure every nail was perfect. My almond acrylics are giving editorial magazine vibes fr.",
    service: 'Almond Acrylic Full Set',
    gradient: 'linear-gradient(135deg, #F4EDE4, #f472b6)',
    avatar: 'Z',
    avatarGrad: 'linear-gradient(135deg, #fde68a, #f472b6)',
  },
  {
    name: 'Priya Sharma',
    handle: '@priyasharma',
    rating: 5,
    text: "I only trust Mia with my nails now. She does the best French tips in the city — literally better than salons that charge 3x as much. And she vibes so well, the whole appointment feels like hanging with your bestie.",
    service: 'Pink French Tips',
    gradient: 'linear-gradient(135deg, #fdf2f8, #fda4af)',
    avatar: 'P',
    avatarGrad: 'linear-gradient(135deg, #fda4af, #C084FC)',
  },
  {
    name: 'Kayla Robinson',
    handle: '@kaylarobin',
    rating: 5,
    text: "Her press-on sets are EVERYTHING. I ordered a custom set for my birthday and they were exactly as described. The quality is insane for the price — felt like salon quality at home.",
    service: 'Custom Press-On Set',
    gradient: 'linear-gradient(135deg, #1a0a2e, #C084FC)',
    avatar: 'K',
    avatarGrad: 'linear-gradient(135deg, #7c3aed, #C084FC)',
  },
  {
    name: 'Lily Park',
    handle: '@lilypark',
    rating: 5,
    text: "Showed Mia a reference and she literally made it TEN TIMES better. The nail art detail is unreal. I've had so many compliments and I keep tagging her because she deserves all the recognition!",
    service: 'Gel Custom Art Set',
    gradient: 'linear-gradient(135deg, #0f172a, #7c3aed, #f472b6)',
    avatar: 'L',
    avatarGrad: 'linear-gradient(135deg, #60a5fa, #C084FC)',
  },
];

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <span key={i} className="text-amber-400 text-sm">{i <= rating ? '★' : '☆'}</span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [hovered, setHovered] = useState(false);

  return (
    <section className="relative py-28 overflow-hidden" style={{ background: '#1d1022' }}>
      {/* Pink blush orb — center */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(245,215,227,0.07) 0%, rgba(192,132,252,0.06) 40%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />
      {/* Corner pink accent — top left */}
      <div
        className="absolute top-0 left-0 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(245,215,227,0.08) 0%, transparent 70%)',
          filter: 'blur(50px)',
        }}
      />
      {/* Abstract wave lines — background */}
      <div className="absolute inset-x-0 top-8 pointer-events-none" style={{ opacity: 0.04 }}>
        <svg viewBox="0 0 1440 200" fill="none" preserveAspectRatio="none" style={{ width: '100%', height: '120px' }}>
          <path d="M0 100 C200 40 400 160 600 100 C800 40 1000 160 1200 100 C1350 60 1400 80 1440 100" stroke="#F5D7E3" strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M0 120 C200 60 400 180 600 120 C800 60 1000 180 1200 120 C1350 80 1400 100 1440 120" stroke="#C084FC" strokeWidth="1" strokeLinecap="round"/>
          <path d="M0 80 C200 20 400 140 600 80 C800 20 1000 140 1200 80 C1350 40 1400 60 1440 80" stroke="#F5D7E3" strokeWidth="0.7" strokeLinecap="round"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div ref={ref} className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="section-label mx-auto mb-6"
          >
            ✦ Real Reviews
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
            They&apos;re{' '}
            <span className="gradient-text italic">Obsessed.</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="flex items-center justify-center gap-2 text-muted-gray"
          >
            <div className="flex">
              {[1,2,3,4,5].map(i => <span key={i} className="text-amber-400">★</span>)}
            </div>
            <span className="font-semibold text-white">4.9</span>
            <span className="text-sm">— 89+ reviews</span>
          </motion.div>
        </div>
      </div>

      {/* Scrolling testimonials - two rows */}
      <div className="space-y-4 overflow-hidden">
        {/* Row 1 — left to right */}
        <div
          className="flex gap-4 w-max"
          style={{ animation: hovered ? 'none' : 'marquee 35s linear infinite' }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {[...testimonials, ...testimonials].map((t, i) => (
            <motion.div
              key={i}
              className="testimonial-card"
              whileHover={{ y: -4, scale: 1.01 }}
            >
              {/* Top: avatar + name */}
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white"
                  style={{ background: t.avatarGrad }}
                >
                  {t.avatar}
                </div>
                <div className="flex-1">
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-muted-gray text-xs">{t.handle}</p>
                </div>
                <StarRating rating={t.rating} />
              </div>

              {/* Review text */}
              <p className="text-white/70 text-sm leading-relaxed mb-4">
                &quot;{t.text}&quot;
              </p>

              {/* Service tag */}
              <div
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <div className="w-3 h-3 rounded-sm" style={{ background: t.gradient }} />
                {t.service}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Row 2 — right to left (reverse) */}
        <div
          className="flex gap-4 w-max"
          style={{ animation: hovered ? 'none' : 'marqueeReverse 40s linear infinite' }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {[...testimonials.slice(3), ...testimonials.slice(0, 3), ...testimonials.slice(3), ...testimonials.slice(0, 3)].map((t, i) => (
            <motion.div
              key={i}
              className="testimonial-card"
              whileHover={{ y: -4, scale: 1.01 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white"
                  style={{ background: t.avatarGrad }}
                >
                  {t.avatar}
                </div>
                <div className="flex-1">
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-muted-gray text-xs">{t.handle}</p>
                </div>
                <StarRating rating={t.rating} />
              </div>
              <p className="text-white/70 text-sm leading-relaxed mb-4">
                &quot;{t.text}&quot;
              </p>
              <div
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <div className="w-3 h-3 rounded-sm" style={{ background: t.gradient }} />
                {t.service}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.4 }}
        className="text-center mt-12 px-6"
      >
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary inline-flex items-center gap-2 text-sm"
        >
          Leave a Review on Google →
        </a>
      </motion.div>
    </section>
  );
}
