'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';

const SERVICES = [
  { id: 'acrylic', name: 'Acrylic Full Set', price: '$65', duration: '90 min', icon: '💎' },
  { id: 'gel', name: 'Gel Nails', price: '$55', duration: '75 min', icon: '✨' },
  { id: 'chrome', name: 'Chrome Finish', price: '+$15', duration: '15 min add-on', icon: '🪞' },
  { id: 'french', name: 'French Tips', price: '$60', duration: '80 min', icon: '🤍' },
  { id: '3d', name: '3D Nail Art', price: 'from $15', duration: '30 min add-on', icon: '🌸' },
  { id: 'custom', name: 'Custom Design', price: 'from $80', duration: '2+ hrs', icon: '🎨' },
  { id: 'press-on', name: 'Press-On Set', price: 'from $35', duration: 'Custom order', icon: '📦' },
  { id: 'repair', name: 'Nail Repair', price: '$10/nail', duration: '15–30 min', icon: '🔧' },
];

const TIME_SLOTS = [
  '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
  '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
  '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM',
];

const UNAVAILABLE_SLOTS = ['10:30 AM', '12:30 PM', '2:00 PM', '4:30 PM'];

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function getCalendarDays(year, month) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let d = 1; d <= daysInMonth; d++) days.push(d);
  return days;
}

function StepIndicator({ step, total }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-8">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={`step-dot transition-all duration-300 ${
            i === step - 1 ? 'active' : i < step - 1 ? 'completed' : 'inactive'
          }`}
        />
      ))}
    </div>
  );
}

function Step1({ selected, onSelect, onNext }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.4 }}
    >
      <h3 className="text-xl font-semibold text-white mb-2">Choose a Service</h3>
      <p className="text-muted-gray text-sm mb-6">What are you getting done today?</p>
      <div className="flex flex-wrap gap-2 mb-8">
        {SERVICES.map((svc) => (
          <button
            key={svc.id}
            onClick={() => onSelect(svc)}
            className={`service-pill flex items-center gap-2 ${selected?.id === svc.id ? 'selected' : ''}`}
          >
            <span>{svc.icon}</span>
            <span>{svc.name}</span>
            <span className="text-xs opacity-60 ml-1">{svc.price}</span>
          </button>
        ))}
      </div>
      {selected && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl p-4 mb-6 flex items-center gap-4"
          style={{ background: 'rgba(192,132,252,0.08)', border: '1px solid rgba(192,132,252,0.2)' }}
        >
          <span className="text-3xl">{selected.icon}</span>
          <div>
            <div className="font-semibold text-white">{selected.name}</div>
            <div className="text-sm text-muted-gray">{selected.price} · {selected.duration}</div>
          </div>
        </motion.div>
      )}
      <motion.button
        onClick={onNext}
        disabled={!selected}
        className="btn-primary w-full text-center"
        style={{ opacity: selected ? 1 : 0.4, cursor: selected ? 'pointer' : 'not-allowed' }}
        whileHover={selected ? { scale: 1.01 } : {}}
        whileTap={selected ? { scale: 0.98 } : {}}
      >
        Continue → Pick a Date
      </motion.button>
    </motion.div>
  );
}

function Step2({ selectedDate, onSelect, onNext, onBack }) {
  const today = new Date();
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [viewYear, setViewYear] = useState(today.getFullYear());

  const days = getCalendarDays(viewYear, viewMonth);

  const prevMonth = () => {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  };

  const nextMonth = () => {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  };

  const isToday = (d) => d === today.getDate() && viewMonth === today.getMonth() && viewYear === today.getFullYear();
  const isPast = (d) => {
    const date = new Date(viewYear, viewMonth, d);
    return date < new Date(today.getFullYear(), today.getMonth(), today.getDate());
  };
  const isSunday = (d) => new Date(viewYear, viewMonth, d).getDay() === 0;
  const isSelected = (d) => {
    if (!selectedDate || !d) return false;
    return d === selectedDate.getDate() && viewMonth === selectedDate.getMonth() && viewYear === selectedDate.getFullYear();
  };

  const handleSelect = (d) => {
    if (!d || isPast(d) || isSunday(d)) return;
    onSelect(new Date(viewYear, viewMonth, d));
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.4 }}
    >
      <h3 className="text-xl font-semibold text-white mb-2">Pick a Date</h3>
      <p className="text-muted-gray text-sm mb-6">Sundays are closed. Book 24hrs in advance.</p>

      {/* Calendar */}
      <div className="rounded-2xl p-5 mb-6" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
        {/* Month nav */}
        <div className="flex items-center justify-between mb-5">
          <button
            onClick={prevMonth}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors text-muted-gray hover:text-white"
          >
            ‹
          </button>
          <span className="text-sm font-semibold text-white">
            {MONTHS[viewMonth]} {viewYear}
          </span>
          <button
            onClick={nextMonth}
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors text-muted-gray hover:text-white"
          >
            ›
          </button>
        </div>

        {/* Day labels */}
        <div className="grid grid-cols-7 mb-2">
          {DAYS.map(d => (
            <div key={d} className="calendar-day text-xs text-muted-gray font-semibold pointer-events-none">
              {d}
            </div>
          ))}
        </div>

        {/* Day grid */}
        <div className="grid grid-cols-7 gap-y-1">
          {days.map((d, i) => (
            <div key={i} className="flex items-center justify-center">
              {d ? (
                <button
                  onClick={() => handleSelect(d)}
                  className={`calendar-day text-sm font-medium transition-all ${
                    isSelected(d)
                      ? 'selected text-rich-black'
                      : isPast(d) || isSunday(d)
                        ? 'disabled text-muted-gray'
                        : 'text-white/80 hover:bg-white/10'
                  } ${isToday(d) && !isSelected(d) ? 'today' : ''}`}
                >
                  {d}
                </button>
              ) : <div className="w-9 h-9" />}
            </div>
          ))}
        </div>
      </div>

      {selectedDate && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm text-glossy-purple mb-4 text-center"
        >
          Selected: {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </motion.p>
      )}

      <div className="flex gap-3">
        <button onClick={onBack} className="btn-secondary flex-1 text-sm">← Back</button>
        <motion.button
          onClick={onNext}
          disabled={!selectedDate}
          className="btn-primary flex-1 text-sm"
          style={{ opacity: selectedDate ? 1 : 0.4, cursor: selectedDate ? 'pointer' : 'not-allowed' }}
        >
          Continue → Time Slot
        </motion.button>
      </div>
    </motion.div>
  );
}

function Step3({ selectedTime, onSelect, onNext, onBack }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.4 }}
    >
      <h3 className="text-xl font-semibold text-white mb-2">Select a Time</h3>
      <p className="text-muted-gray text-sm mb-6">Greyed slots are already booked.</p>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mb-8">
        {TIME_SLOTS.map((slot) => {
          const unavailable = UNAVAILABLE_SLOTS.includes(slot);
          return (
            <button
              key={slot}
              onClick={() => !unavailable && onSelect(slot)}
              className={`time-slot text-sm ${
                selectedTime === slot ? 'selected' : unavailable ? 'unavailable' : ''
              }`}
              disabled={unavailable}
            >
              {slot}
            </button>
          );
        })}
      </div>

      <div className="flex gap-3">
        <button onClick={onBack} className="btn-secondary flex-1 text-sm">← Back</button>
        <motion.button
          onClick={onNext}
          disabled={!selectedTime}
          className="btn-primary flex-1 text-sm"
          style={{ opacity: selectedTime ? 1 : 0.4, cursor: selectedTime ? 'pointer' : 'not-allowed' }}
        >
          Continue → Your Details
        </motion.button>
      </div>
    </motion.div>
  );
}

function Step4({ formData, onChange, onSubmit, onBack, loading }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.4 }}
    >
      <h3 className="text-xl font-semibold text-white mb-2">Your Details</h3>
      <p className="text-muted-gray text-sm mb-6">Almost done! Fill this out and your spot is reserved.</p>

      <div className="space-y-4 mb-6">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-muted-gray mb-1.5 block font-medium">First Name *</label>
            <input
              className="input-glass"
              placeholder="Emma"
              value={formData.firstName}
              onChange={e => onChange('firstName', e.target.value)}
            />
          </div>
          <div>
            <label className="text-xs text-muted-gray mb-1.5 block font-medium">Last Name *</label>
            <input
              className="input-glass"
              placeholder="Johnson"
              value={formData.lastName}
              onChange={e => onChange('lastName', e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="text-xs text-muted-gray mb-1.5 block font-medium">Phone Number *</label>
          <input
            className="input-glass"
            placeholder="+1 (514) 000-0000"
            type="tel"
            value={formData.phone}
            onChange={e => onChange('phone', e.target.value)}
          />
        </div>

        <div>
          <label className="text-xs text-muted-gray mb-1.5 block font-medium">Email Address *</label>
          <input
            className="input-glass"
            placeholder="emma@email.com"
            type="email"
            value={formData.email}
            onChange={e => onChange('email', e.target.value)}
          />
        </div>

        <div>
          <label className="text-xs text-muted-gray mb-1.5 block font-medium">Inspo / Notes (optional)</label>
          <textarea
            className="input-glass resize-none"
            placeholder="Share your inspo pic link or describe your dream nails..."
            rows={3}
            value={formData.notes}
            onChange={e => onChange('notes', e.target.value)}
          />
        </div>
      </div>

      {/* Token payment notice */}
      <div
        className="rounded-2xl p-4 mb-6"
        style={{ background: 'rgba(245,215,227,0.05)', border: '1px solid rgba(245,215,227,0.15)' }}
      >
        <div className="flex items-start gap-3">
          <span className="text-xl mt-0.5">💳</span>
          <div>
            <p className="text-sm font-semibold text-soft-pink mb-1">$10 Booking Deposit</p>
            <p className="text-xs text-muted-gray leading-relaxed">
              A non-refundable $10 deposit is required to confirm your appointment.
              This goes toward your final service cost. You&apos;ll be redirected to
              our secure Stripe payment page.
            </p>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <button onClick={onBack} className="btn-secondary flex-1 text-sm">← Back</button>
        <motion.button
          onClick={onSubmit}
          disabled={loading || !formData.firstName || !formData.email || !formData.phone}
          className="btn-primary flex-1 text-sm flex items-center justify-center gap-2"
          style={{
            opacity: (!loading && formData.firstName && formData.email && formData.phone) ? 1 : 0.5,
            cursor: (!loading && formData.firstName && formData.email && formData.phone) ? 'pointer' : 'not-allowed',
          }}
        >
          {loading ? (
            <>
              <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
              />
              Processing...
            </>
          ) : (
            'Pay Deposit & Confirm ✦'
          )}
        </motion.button>
      </div>
    </motion.div>
  );
}

function Step5({ service, date, time, formData }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, type: 'spring' }}
      className="text-center"
    >
      {/* Celebration */}
      <motion.div
        animate={{ scale: [1, 1.15, 1], rotate: [0, 10, -10, 0] }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="text-6xl mb-6"
      >
        🎉
      </motion.div>

      <h3 className="text-2xl font-display font-bold text-white mb-2" style={{ fontFamily: "'Bodoni Moda', serif" }}>
        You&apos;re{' '}
        <span className="gradient-text italic">Booked!</span>
      </h3>
      <p className="text-muted-gray text-sm mb-8">
        Your appointment is confirmed. Check your email for details.
      </p>

      {/* Booking summary card */}
      <div
        className="rounded-2xl p-5 text-left mb-6 space-y-3"
        style={{ background: 'rgba(192,132,252,0.06)', border: '1px solid rgba(192,132,252,0.2)' }}
      >
        <h4 className="text-xs uppercase tracking-widest text-muted-gray font-semibold mb-4">Booking Summary</h4>
        <div className="flex justify-between items-center py-2 border-b border-white/5">
          <span className="text-muted-gray text-sm">Client</span>
          <span className="text-white text-sm font-medium">{formData.firstName} {formData.lastName}</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-white/5">
          <span className="text-muted-gray text-sm">Service</span>
          <span className="text-white text-sm font-medium">{service?.name}</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-white/5">
          <span className="text-muted-gray text-sm">Date</span>
          <span className="text-white text-sm font-medium">
            {date?.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
          </span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-white/5">
          <span className="text-muted-gray text-sm">Time</span>
          <span className="text-white text-sm font-medium">{time}</span>
        </div>
        <div className="flex justify-between items-center py-2">
          <span className="text-muted-gray text-sm">Deposit Paid</span>
          <span className="text-soft-pink text-sm font-semibold">$10 ✓</span>
        </div>
      </div>

      <p className="text-xs text-muted-gray mb-6">
        📍 Location details will be sent to {formData.email}
        <br />
        📞 Questions? DM @glossbymia on Instagram
      </p>

      <a
        href="#"
        className="btn-secondary text-sm inline-flex items-center gap-2"
      >
        Add to Calendar →
      </a>
    </motion.div>
  );
}

export default function Booking() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const [step, setStep] = useState(1);
  const [service, setService] = useState(null);
  const [date, setDate] = useState(null);
  const [time, setTime] = useState(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    notes: '',
  });

  const handleFormChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    // Simulate API call + Stripe redirect
    await new Promise(r => setTimeout(r, 2000));
    setLoading(false);
    setStep(5);
  };

  const TOTAL_STEPS = 4;

  return (
    <section id="booking" className="relative py-28 px-6 overflow-hidden" style={{ background: '#0d0d11' }}>
      {/* Orbs */}
      <div
        className="absolute top-1/4 left-0 w-96 h-96 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(192,132,252,0.1) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
      <div
        className="absolute bottom-1/4 right-0 w-72 h-72 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(245,215,227,0.08) 0%, transparent 70%)',
          filter: 'blur(50px)',
        }}
      />

      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              className="section-label mb-6"
            >
              ✦ Reserve Your Spot
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="font-display leading-tight mb-6"
              style={{
                fontFamily: "'Bodoni Moda', serif",
                fontSize: 'clamp(2.5rem, 5vw, 3.8rem)',
                fontWeight: 800,
              }}
            >
              Book Your
              <br />
              <span className="gradient-text italic">Dream Nails</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="text-muted-gray leading-relaxed mb-8"
            >
              Pick your service, choose your date & time, and lock in your
              spot with a $10 deposit. I can&apos;t wait to create something
              beautiful for you 💜
            </motion.p>

            {/* Info cards */}
            <div className="space-y-3">
              {[
                { icon: '📍', title: 'Location', desc: 'Montréal, QC · Exact address sent after booking' },
                { icon: '💳', title: 'Payment', desc: '$10 deposit via Stripe · Balance due at appointment' },
                { icon: '📅', title: 'Cancellation', desc: '24hr notice required · Deposits are non-refundable' },
                { icon: '✨', title: 'Prep Tips', desc: 'Come with clean, bare nails for the best results' },
              ].map((info, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex gap-4 p-4 rounded-2xl"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <span className="text-xl">{info.icon}</span>
                  <div>
                    <p className="text-white font-medium text-sm mb-0.5">{info.title}</p>
                    <p className="text-muted-gray text-xs">{info.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Marquee of positive reviews */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
              className="mt-8 overflow-hidden rounded-2xl"
              style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}
            >
              <div className="flex whitespace-nowrap py-3" style={{ animation: 'marqueeReverse 20s linear infinite' }}>
                {[
                  '"Obsessed with my set 😍"',
                  '"She NEVER misses"',
                  '"Best nails in MTL fr fr"',
                  '"Worth every penny"',
                  '"Mia is literally so talented"',
                  '"Obsessed with my set 😍"',
                  '"She NEVER misses"',
                  '"Best nails in MTL fr fr"',
                  '"Worth every penny"',
                  '"Mia is literally so talented"',
                ].map((quote, i) => (
                  <span key={i} className="px-6 text-sm text-muted-gray">{quote}</span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Booking Widget */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="rounded-3xl p-6 sm:p-8 sticky top-24"
            style={{
              background: 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(192,132,252,0.04) 100%)',
              border: '1px solid rgba(255,255,255,0.08)',
              backdropFilter: 'blur(20px)',
            }}
          >
            {/* Widget header */}
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-white/5">
              <div
                className="w-10 h-10 rounded-2xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #F5D7E3, #C084FC)' }}
              >
                <span className="text-rich-black font-bold text-sm">M</span>
              </div>
              <div>
                <p className="text-white font-semibold text-sm">Gloss by Mia</p>
                <p className="text-muted-gray text-xs">Nail Artist · Montréal, QC</p>
              </div>
              <div className="ml-auto">
                <span className="text-xs text-green-400 font-medium px-2 py-1 rounded-full" style={{ background: 'rgba(74,222,128,0.1)' }}>
                  ● Open
                </span>
              </div>
            </div>

            {/* Step indicator (only show when not on success step) */}
            {step < 5 && <StepIndicator step={step} total={TOTAL_STEPS} />}

            {/* Steps */}
            <AnimatePresence mode="wait">
              {step === 1 && (
                <Step1
                  key="step1"
                  selected={service}
                  onSelect={setService}
                  onNext={() => setStep(2)}
                />
              )}
              {step === 2 && (
                <Step2
                  key="step2"
                  selectedDate={date}
                  onSelect={setDate}
                  onNext={() => setStep(3)}
                  onBack={() => setStep(1)}
                />
              )}
              {step === 3 && (
                <Step3
                  key="step3"
                  selectedTime={time}
                  onSelect={setTime}
                  onNext={() => setStep(4)}
                  onBack={() => setStep(2)}
                />
              )}
              {step === 4 && (
                <Step4
                  key="step4"
                  formData={formData}
                  onChange={handleFormChange}
                  onSubmit={handleSubmit}
                  onBack={() => setStep(3)}
                  loading={loading}
                />
              )}
              {step === 5 && (
                <Step5
                  key="step5"
                  service={service}
                  date={date}
                  time={time}
                  formData={formData}
                />
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
