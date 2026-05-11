'use client';

import { motion } from 'framer-motion';

const links = {
  Navigate: [
    { label: 'About Mia', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Book Now', href: '#booking' },
    { label: 'Contact', href: '#contact' },
  ],
  Services: [
    { label: 'Acrylic Nails', href: '#services' },
    { label: 'Gel Nails', href: '#services' },
    { label: 'Chrome Finish', href: '#services' },
    { label: '3D Nail Art', href: '#services' },
    { label: 'Press-On Sets', href: '#services' },
  ],
  Social: [
    { label: 'Instagram', href: '#' },
    { label: 'TikTok', href: '#' },
    { label: 'Facebook', href: '#' },
    { label: 'Snapchat', href: '#' },
  ],
};

const socialIcons = [
  {
    name: 'Instagram',
    href: '#',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    href: '#',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.93a8.14 8.14 0 004.77 1.52V7.01a4.85 4.85 0 01-1-.32z" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: '#',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden" style={{ background: '#080809' }}>
      {/* Top glow line */}
      <div className="h-px bg-gradient-to-r from-transparent via-soft-pink/20 to-transparent" />

      {/* Large brand text bg */}
      <div
        className="absolute inset-x-0 bottom-0 flex items-end justify-center pointer-events-none overflow-hidden"
        style={{ height: '200px' }}
      >
        <div
          className="text-white/[0.02] leading-none select-none font-display"
          style={{
            fontSize: 'clamp(5rem, 15vw, 14rem)',
            fontFamily: "'Bodoni Moda', serif",
            fontWeight: 900,
            letterSpacing: '-0.04em',
          }}
        >
          GLOSS
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 mb-16">
          {/* Brand column */}
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-2 mb-4 group">
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-soft-pink to-glossy-purple" />
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-soft-pink to-glossy-purple blur-sm opacity-50" />
              </div>
              <span
                className="text-xl font-bold"
                style={{ fontFamily: "'Bodoni Moda', serif" }}
              >
                <span className="gradient-text">Gloss</span>
                <span className="text-white/50 font-light"> by Mia</span>
              </span>
            </a>
            <p className="text-muted-gray text-sm leading-relaxed mb-6 max-w-xs">
              Premium nail art studio run by a 16-year-old who turned her
              passion into a brand. Serving Montréal with love, creativity,
              and the best nails in the city.
            </p>

            {/* Social icons */}
            <div className="flex gap-3">
              {socialIcons.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-muted-gray hover:text-white transition-colors"
                  style={{ background: 'rgba(255,255,255,0.05)' }}
                  whileHover={{ scale: 1.1, background: 'rgba(192,132,252,0.15)' }}
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Nav links */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-xs uppercase tracking-widest text-muted-gray font-semibold mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-sm text-white/50 hover:text-white transition-colors duration-200"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter strip */}
        <div
          className="rounded-3xl p-6 mb-10 relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(245,215,227,0.06), rgba(192,132,252,0.06))',
            border: '1px solid rgba(255,255,255,0.06)',
          }}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex-1">
              <p className="text-white font-semibold mb-1">Stay in the loop ✦</p>
              <p className="text-muted-gray text-sm">New designs, flash deals, and booking alerts delivered to your inbox.</p>
            </div>
            <div className="flex gap-2 w-full sm:w-auto">
              <input
                className="input-glass flex-1 sm:w-52"
                placeholder="your@email.com"
                type="email"
              />
              <motion.button
                className="btn-primary text-sm whitespace-nowrap"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/5">
          <p className="text-muted-gray text-xs">
            © {year} Gloss by Mia. All rights reserved. Made with 💜 in Montréal.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms', 'Cookie Policy'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs text-muted-gray hover:text-white/60 transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
