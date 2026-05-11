'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const platforms = [
  {
    name: 'Instagram',
    handle: '@glossbymia',
    followers: '12.4K',
    desc: 'Daily nail inspo, behind-the-scenes, and new set reveals.',
    color: '#E1306C',
    gradient: 'linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)',
    glow: 'rgba(225,48,108,0.3)',
    icon: (
      <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
    cta: 'Follow on Instagram',
    posts: [
      { gradient: 'linear-gradient(135deg, #F5D7E3, #C084FC)', likes: '2.4K' },
      { gradient: 'linear-gradient(135deg, #1a0a2e, #7c3aed, #f472b6)', likes: '1.8K' },
      { gradient: 'linear-gradient(135deg, #c0c0c0, #e8e8e8)', likes: '3.1K' },
      { gradient: 'linear-gradient(135deg, #fff7ed, #fb923c, #f472b6)', likes: '967' },
      { gradient: 'linear-gradient(135deg, #0f172a, #7c3aed)', likes: '2.2K' },
      { gradient: 'linear-gradient(135deg, #fdf2f8, #f9a8d4)', likes: '1.5K' },
    ],
  },
  {
    name: 'TikTok',
    handle: '@glossbymia',
    followers: '48.9K',
    desc: 'Nail transformations, tutorials, and chaotic good content.',
    color: '#00f2ea',
    gradient: 'linear-gradient(135deg, #010101, #69C9D0, #EE1D52)',
    glow: 'rgba(238,29,82,0.25)',
    icon: (
      <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.93a8.14 8.14 0 004.77 1.52V7.01a4.85 4.85 0 01-1-.32z" />
      </svg>
    ),
    cta: 'Follow on TikTok',
    posts: null,
    stats: [
      { label: 'Videos', value: '234' },
      { label: 'Avg Views', value: '89K' },
      { label: 'Likes', value: '1.2M' },
    ],
  },
  {
    name: 'Facebook',
    handle: 'Gloss by Mia',
    followers: '3.2K',
    desc: 'Booking updates, promotions, and nail art community.',
    color: '#1877F2',
    gradient: 'linear-gradient(135deg, #0a1628, #1877F2, #42a5f5)',
    glow: 'rgba(24,119,242,0.25)',
    icon: (
      <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
    cta: 'Like on Facebook',
    posts: null,
    stats: [
      { label: 'Page Likes', value: '3.2K' },
      { label: 'Reviews', value: '89' },
      { label: 'Rating', value: '4.9★' },
    ],
  },
  {
    name: 'Snapchat',
    handle: 'glossbymia',
    followers: '6.1K',
    desc: 'Real-time nail progress, stories, and exclusive snaps.',
    color: '#FFFC00',
    gradient: 'linear-gradient(135deg, #1a1400, #FFFC00, #ffd700)',
    glow: 'rgba(255,252,0,0.2)',
    icon: (
      <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-.016.659-.12 1.033-.301.165-.088.344-.104.464-.104.182 0 .359.029.509.09.45.149.734.479.734.838.015.449-.39.839-1.213 1.168-.089.029-.209.075-.344.119-.45.135-1.139.36-1.333.81-.09.224-.061.524.12.868l.015.015c.06.136 1.526 3.475 4.791 4.014.255.044.435.27.42.509 0 .075-.015.149-.045.225-.24.569-1.273.988-3.146 1.271-.059.091-.12.375-.164.57-.029.179-.074.36-.134.553-.076.271-.27.405-.555.405h-.03c-.135 0-.313-.031-.538-.074-.36-.075-.765-.135-1.273-.135-.3 0-.599.015-.913.074-.6.104-1.123.464-1.723.884-.853.599-1.826 1.288-3.294 1.288-.06 0-.119-.015-.165-.015h-.149c-1.468 0-2.427-.675-3.279-1.288-.599-.42-1.107-.779-1.707-.884-.314-.045-.629-.074-.928-.074-.54 0-.958.089-1.272.149-.211.043-.391.074-.54.074-.374 0-.523-.224-.583-.42-.061-.192-.09-.389-.135-.567-.046-.181-.105-.464-.166-.553-1.872-.285-2.907-.703-3.144-1.271-.033-.076-.048-.15-.048-.226.015-.24.195-.465.45-.509 3.264-.54 4.73-3.879 4.791-4.02l.016-.029c.18-.345.224-.645.119-.869-.195-.434-.884-.658-1.332-.809-.121-.029-.24-.074-.346-.119-1.107-.435-1.257-.93-1.197-1.273.09-.479.674-.793 1.168-.793.146 0 .27.029.383.074.42.194.789.3 1.104.3.234 0 .384-.06.465-.105l-.046-.569c-.098-1.626-.225-3.651.307-4.837C7.392 1.077 10.739.807 11.727.807l.419-.015h.06z" />
      </svg>
    ),
    cta: 'Add on Snapchat',
    posts: null,
    stats: [
      { label: 'Friends', value: '6.1K' },
      { label: 'Story Views', value: '12K' },
      { label: 'Streak', value: '365 🔥' },
    ],
  },
];

function InstagramFeedPreview({ posts }) {
  return (
    <div className="grid grid-cols-3 gap-1.5 mt-4">
      {posts.map((post, i) => (
        <motion.div
          key={i}
          className="aspect-square rounded-xl relative overflow-hidden cursor-pointer group"
          style={{ background: post.gradient }}
          whileHover={{ scale: 1.04 }}
        >
          <div
            className="absolute inset-0 opacity-20"
            style={{
              background: 'linear-gradient(135deg, transparent 30%, rgba(255,255,255,0.4) 50%, transparent 70%)',
              backgroundSize: '200% 200%',
              animation: 'shimmer 3s linear infinite',
            }}
          />
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="text-white text-xs">♥ {post.likes}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default function Social() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="social" className="relative py-28 px-6 overflow-hidden" style={{ background: '#111115' }}>
      {/* Orbs */}
      <div
        className="absolute bottom-0 left-1/3 w-96 h-96 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(245,215,227,0.07) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={ref} className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="section-label mx-auto mb-6"
          >
            ✦ Find Me Online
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
            Follow the{' '}
            <span className="gradient-text italic">Journey</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-muted-gray max-w-md mx-auto"
          >
            Daily nail content, tutorials, and first looks at new designs.
            Come hang with the community 💜
          </motion.p>
        </div>

        {/* Social Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {platforms.map((platform, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="social-card rounded-3xl overflow-hidden"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
              whileHover={{
                y: -6,
                boxShadow: `0 20px 60px ${platform.glow}, 0 0 0 1px ${platform.color}30`,
                transition: { duration: 0.3 },
              }}
            >
              {/* Card header with platform gradient */}
              <div
                className="h-24 relative flex items-center justify-center"
                style={{ background: platform.gradient }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(135deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%)',
                    backgroundSize: '200% 200%',
                    animation: 'shimmer 4s linear infinite',
                  }}
                />
                <div className="relative z-10 p-3 rounded-2xl" style={{ background: 'rgba(0,0,0,0.3)', backdropFilter: 'blur(8px)' }}>
                  {platform.icon}
                </div>
              </div>

              <div className="p-5">
                {/* Platform name + handle */}
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-white text-base">{platform.name}</h3>
                    <p className="text-xs text-muted-gray">{platform.handle}</p>
                  </div>
                  <div className="text-right">
                    <div
                      className="text-lg font-bold"
                      style={{
                        background: platform.gradient,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                    >
                      {platform.followers}
                    </div>
                    <div className="text-xs text-muted-gray">followers</div>
                  </div>
                </div>

                <p className="text-xs text-muted-gray leading-relaxed mb-4">{platform.desc}</p>

                {/* Instagram feed preview or stats */}
                {platform.posts ? (
                  <InstagramFeedPreview posts={platform.posts} />
                ) : platform.stats ? (
                  <div className="grid grid-cols-3 gap-2 mb-0 mt-2">
                    {platform.stats.map((stat, j) => (
                      <div key={j} className="text-center p-2 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)' }}>
                        <div className="text-sm font-bold text-white">{stat.value}</div>
                        <div className="text-xs text-muted-gray mt-0.5">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                ) : null}

                {/* CTA */}
                <motion.a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all"
                  style={{
                    background: platform.gradient,
                    color: '#fff',
                  }}
                  whileHover={{ opacity: 0.9, scale: 1.01 }}
                  whileTap={{ scale: 0.97 }}
                >
                  {platform.cta} →
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-12 rounded-3xl p-8 text-center relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(245,215,227,0.07), rgba(192,132,252,0.07))',
            border: '1px solid rgba(192,132,252,0.15)',
          }}
        >
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background: 'linear-gradient(135deg, transparent 30%, rgba(192,132,252,0.1) 50%, transparent 70%)',
              backgroundSize: '200% 200%',
              animation: 'shimmer 5s linear infinite',
            }}
          />
          <div className="relative z-10">
            <p className="text-2xl font-display mb-2" style={{ fontFamily: "'Bodoni Moda', serif" }}>
              Tag me in your set! 🤳
            </p>
            <p className="text-muted-gray text-sm mb-5">
              Share your Gloss by Mia nails and I might repost you to my 60K+ audience.
            </p>
            <span className="text-xl font-semibold gradient-text">#GlossByMia</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
