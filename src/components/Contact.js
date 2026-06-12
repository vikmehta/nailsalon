'use client';

import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const faqs = [
  {
    q: 'How far in advance should I book?',
    a: 'I recommend booking at least 3–5 days in advance, especially for weekends. Custom and complex sets may need 1–2 weeks.',
  },
  {
    q: 'Do you do nail extensions on short nails?',
    a: 'Yes! Acrylic or gel extensions can be applied to any nail length. We can build length or just add a protective overlay.',
  },
  {
    q: 'Can I bring my own nail inspo?',
    a: 'Absolutely! Bring Pinterest pins, TikTok saves, or Instagram screenshots. The more inspo the better — I love a challenge.',
  },
  {
    q: 'How long do acrylic nails last?',
    a: 'Typically 3–4 weeks before a fill is needed. With proper care they can last even longer. I\'ll give you aftercare tips!',
  },
  {
    q: 'Do you offer nail removal services?',
    a: 'Yes, nail removal (soak-off) is available for $20. It\'s included when you book a new full set with me.',
  },
];

function FAQItem({ q, a, index, inView }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: 0.3 + index * 0.08 }}
      className="border-b border-white/5 last:border-0"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-4 text-left group"
      >
        <span className="text-sm font-medium text-white group-hover:text-soft-pink transition-colors pr-4">
          {q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-muted-gray flex-shrink-0 text-lg leading-none"
        >
          +
        </motion.span>
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="overflow-hidden"
      >
        <p className="text-muted-gray text-sm pb-4 leading-relaxed">{a}</p>
      </motion.div>
    </motion.div>
  );
}

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-28 px-6 overflow-hidden" style={{ background: '#110e1b' }}>
      {/* Pink blush orb — bottom right */}
      <div
        className="absolute bottom-0 right-0 w-96 h-96 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(245,215,227,0.1) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
      {/* Purple orb — top left */}
      <div
        className="absolute top-0 left-0 w-80 h-80 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(192,132,252,0.08) 0%, transparent 70%)',
          filter: 'blur(50px)',
        }}
      />
      {/* Abstract ring decoration — top right */}
      <div
        className="absolute top-10 right-10 pointer-events-none abstract-spin"
        style={{ width: '160px', height: '160px', opacity: 0.05 }}
      >
        <svg viewBox="0 0 160 160" fill="none" style={{ width: '100%', height: '100%' }}>
          <circle cx="80" cy="80" r="75" stroke="#F5D7E3" strokeWidth="1"/>
          <circle cx="80" cy="80" r="58" stroke="#C084FC" strokeWidth="0.7" strokeDasharray="4 5"/>
          <circle cx="80" cy="80" r="40" stroke="#F5D7E3" strokeWidth="0.5"/>
          <path d="M80 5L83 77L155 80L83 83L80 155L77 83L5 80L77 77Z" stroke="#F5D7E3" strokeWidth="0.6" opacity="0.5"/>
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
            ✦ Get in Touch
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
            Let&apos;s{' '}
            <span className="gradient-text italic">Connect</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-muted-gray max-w-md mx-auto"
          >
            Questions? Ideas? Just wanna chat nails? I&apos;m always here.
            DM me on Instagram for the fastest response 💜
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-2 gap-14">
          {/* Left: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <div
              className="rounded-3xl p-8"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="mb-4 flex justify-center">
                    <svg className="w-12 h-12" viewBox="0 0 48 48" fill="none">
                      <rect x="4" y="10" width="40" height="28" rx="5" stroke="#F5D7E3" strokeWidth="1.8"/>
                      <path d="M4 15L24 27L44 15" stroke="#C084FC" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M4 38L17 26" stroke="#F5D7E3" strokeWidth="1.3" strokeLinecap="round" opacity="0.4"/>
                      <path d="M44 38L31 26" stroke="#F5D7E3" strokeWidth="1.3" strokeLinecap="round" opacity="0.4"/>
                      <circle cx="36" cy="14" r="7" fill="#1d1022"/>
                      <path d="M32 14l2.5 2.5L39 11" stroke="#C084FC" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">Message Sent!</h3>
                  <p className="text-muted-gray text-sm">
                    I&apos;ll get back to you within 24 hours. Check your DMs too!
                  </p>
                </motion.div>
              ) : (
                <>
                  <h3 className="text-lg font-semibold text-white mb-6">Send a Message</h3>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="text-xs text-muted-gray mb-1.5 block font-medium">Your Name</label>
                      <input
                        className="input-glass"
                        placeholder="Emma Johnson"
                        value={form.name}
                        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-xs text-muted-gray mb-1.5 block font-medium">Email Address</label>
                      <input
                        className="input-glass"
                        placeholder="emma@email.com"
                        type="email"
                        value={form.email}
                        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-xs text-muted-gray mb-1.5 block font-medium">Message</label>
                      <textarea
                        className="input-glass resize-none"
                        placeholder="Tell me about your dream nails, ask about pricing, or just say hi..."
                        rows={5}
                        value={form.message}
                        onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                        required
                      />
                    </div>
                    <motion.button
                      type="submit"
                      className="btn-primary w-full flex items-center justify-center gap-2"
                      disabled={loading}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {loading ? (
                        <>
                          <motion.span
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            className="inline-block w-4 h-4 border-2 border-rich-black/30 border-t-rich-black rounded-full"
                          />
                          Sending...
                        </>
                      ) : 'Send Message ✦'}
                    </motion.button>
                  </form>
                </>
              )}
            </div>

            {/* Quick contact */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                {
                  icon: (
                    <svg className="w-5 h-5 text-soft-pink" viewBox="0 0 24 24" fill="none">
                      <rect x="3" y="4.5" width="18" height="15" rx="4" stroke="currentColor" strokeWidth="1.4"/>
                      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.3"/>
                      <circle cx="12" cy="12" r="1.8" fill="currentColor" opacity="0.35"/>
                      <circle cx="17.5" cy="7.5" r="1.1" fill="currentColor"/>
                      <path d="M7 4.5V3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.5"/>
                      <path d="M17 4.5V3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.5"/>
                    </svg>
                  ),
                  label: 'Instagram DM', sub: '@glossbymia', href: '#',
                },
                {
                  icon: (
                    <svg className="w-5 h-5 text-glossy-purple" viewBox="0 0 24 24" fill="none">
                      <circle cx="8.5" cy="18" r="3.5" stroke="currentColor" strokeWidth="1.3"/>
                      <path d="M12 4.5v11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      <path d="M12 4.5c2 0 5 1.2 5 4.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  ),
                  label: 'TikTok', sub: '@glossbymia', href: '#',
                },
              ].map((c, i) => (
                <motion.a
                  key={i}
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 15 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex items-center gap-3 p-4 rounded-2xl group transition-all"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.07)',
                  }}
                  whileHover={{ y: -2, borderColor: 'rgba(192,132,252,0.25)' }}
                >
                  <span>{c.icon}</span>
                  <div>
                    <p className="text-white text-sm font-medium">{c.label}</p>
                    <p className="text-muted-gray text-xs">{c.sub}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right: FAQ */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold text-white mb-6">Frequently Asked Questions</h3>
            <div
              className="rounded-3xl p-6"
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              {faqs.map((faq, i) => (
                <FAQItem key={i} q={faq.q} a={faq.a} index={i} inView={inView} />
              ))}
            </div>

            {/* Location card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 }}
              className="mt-6 rounded-3xl p-6 relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(245,215,227,0.06), rgba(192,132,252,0.08))',
                border: '1px solid rgba(245,215,227,0.1)',
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(245,215,227,0.08)' }}
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.5 7 13 7 13s7-7.5 7-13c0-3.87-3.13-7-7-7Z" stroke="#F5D7E3" strokeWidth="1.4"/>
                    <circle cx="12" cy="9" r="2.8" stroke="#C084FC" strokeWidth="1.2"/>
                  </svg>
                </div>
                <div>
                  <p className="text-white font-semibold mb-1">Studio Location</p>
                  <p className="text-muted-gray text-sm leading-relaxed">
                    Montréal, Québec, Canada
                    <br />
                    Exact address shared after booking confirmation.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="text-xs px-3 py-1 rounded-full inline-flex items-center gap-1.5" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                      <svg className="w-3 h-3 flex-shrink-0" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="9" stroke="#C084FC" strokeWidth="1.3"/>
                        <path d="M12 7v5l3 3" stroke="#F5D7E3" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      Mon–Sat: 10am–6pm
                    </span>
                    <span className="text-xs px-3 py-1 rounded-full inline-flex items-center gap-1.5" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
                      <svg className="w-3 h-3 flex-shrink-0" viewBox="0 0 24 24" fill="none">
                        <rect x="5" y="2" width="14" height="17" rx="4" stroke="#C084FC" strokeWidth="1.3"/>
                        <path d="M5 10h14" stroke="#F5D7E3" strokeWidth="1.1"/>
                        <circle cx="8.5" cy="15" r="1.5" fill="#C084FC" opacity="0.7"/>
                        <circle cx="15.5" cy="15" r="1.5" fill="#C084FC" opacity="0.7"/>
                        <path d="M8 21l-2-2M16 21l2-2" stroke="#F5D7E3" strokeWidth="1.1" strokeLinecap="round"/>
                      </svg>
                      Metro accessible
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
