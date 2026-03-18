import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCalendar, FiUsers, FiMapPin, FiStar, FiHeart, FiCamera, FiMusic, FiGift, FiAward, FiCheck, FiMail, FiPhone, FiSend } from 'react-icons/fi';

const colors = { gold: '#D4AF37', blush: '#F2D7D9', plum: '#3C1053', white: '#FFFFFF', charcoal: '#2B2B2B', muted: '#888' };
const fonts = { heading: "'Playfair Display', serif", body: "'Raleway', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

const eventServices = [
  { icon: <FiHeart />, title: 'Wedding Planning', desc: 'Full-service wedding coordination from proposal to honeymoon.' },
  { icon: <FiUsers />, title: 'Corporate Events', desc: 'Professional conferences, galas, and team-building retreats.' },
  { icon: <FiGift />, title: 'Birthday Parties', desc: 'Milestone celebrations that create unforgettable memories.' },
  { icon: <FiMusic />, title: 'Galas & Soirées', desc: 'Black-tie events with exquisite attention to every detail.' },
  { icon: <FiCamera />, title: 'Brand Launches', desc: 'Product launches and brand activations that make headlines.' },
  { icon: <FiAward />, title: 'Awards Ceremonies', desc: 'Prestigious ceremonies that honor excellence with style.' },
];

const pastEvents = [
  { title: 'Thompson-Chen Wedding', type: 'Wedding', guests: '250', gradient: `linear-gradient(135deg, ${colors.gold}, ${colors.blush})` },
  { title: 'Fortune 500 Gala', type: 'Corporate', guests: '500', gradient: `linear-gradient(135deg, ${colors.plum}, ${colors.gold})` },
  { title: 'Sunset Vineyard Reception', type: 'Wedding', guests: '180', gradient: `linear-gradient(135deg, ${colors.blush}, ${colors.plum})` },
  { title: 'Tech Summit 2024', type: 'Conference', guests: '1,200', gradient: `linear-gradient(135deg, ${colors.charcoal}, ${colors.gold})` },
  { title: 'Charity Ball', type: 'Gala', guests: '400', gradient: `linear-gradient(135deg, ${colors.gold}, ${colors.charcoal})` },
  { title: 'Rooftop Birthday Bash', type: 'Private', guests: '100', gradient: `linear-gradient(135deg, ${colors.plum}, ${colors.blush})` },
];

const processSteps = [
  { num: '01', title: 'Consultation', desc: 'We listen to your vision and understand every detail.' },
  { num: '02', title: 'Design', desc: 'Our team creates a custom concept and mood board.' },
  { num: '03', title: 'Coordination', desc: 'We manage vendors, timelines, and logistics seamlessly.' },
  { num: '04', title: 'Celebration', desc: 'You enjoy every moment while we handle everything.' },
];

const packages = [
  { name: 'Essential', price: '$5,000', features: ['Day-of Coordination', 'Vendor Referrals', 'Timeline Creation', 'Setup & Breakdown'], popular: false },
  { name: 'Premium', price: '$12,000', features: ['Full Planning', 'Design & Décor', 'Vendor Management', 'Rehearsal Coordination', 'Day-of Team (3)'], popular: true },
  { name: 'Luxury', price: '$25,000+', features: ['Everything in Premium', 'Custom Design Concept', 'Destination Events', 'VIP Vendor Access', 'Unlimited Revisions', 'Post-Event Report'], popular: false },
];

const testimonials = [
  { name: 'Jessica & Mark', type: 'Wedding', text: 'Luxe Events turned our dream wedding into reality. Every single detail was perfect.', rating: 5 },
  { name: 'TechCorp Inc.', type: 'Corporate', text: 'The most professionally organized conference we\'ve ever had. Truly world-class.', rating: 5 },
  { name: 'Sarah K.', type: 'Birthday', text: 'My 40th was absolutely magical. The team thought of things I never would have imagined.', rating: 5 },
];

export default function EventTemplate() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', type: '', date: '', guests: '', message: '' });

  return (
    <div style={{ fontFamily: fonts.body, color: colors.charcoal, background: colors.white }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', background: `linear-gradient(135deg, ${colors.plum} 0%, #1a0830 100%)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 20px', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 40%, ${colors.gold}10 0%, transparent 60%)` }} />
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ color: colors.gold, fontSize: '14px', letterSpacing: '6px', textTransform: 'uppercase', marginBottom: '24px' }}>Event Design & Planning</div>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(44px, 8vw, 80px)', color: colors.white, fontWeight: 700, lineHeight: 1.1, marginBottom: '16px' }}>Luxe Events Co.</h1>
          <div style={{ width: '60px', height: '2px', background: colors.gold, margin: '0 auto 20px' }} />
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '18px', maxWidth: '500px', margin: '0 auto 40px', lineHeight: 1.7, fontFamily: fonts.heading, fontStyle: 'italic' }}>Creating Unforgettable Moments</p>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 48px', borderRadius: '0', background: colors.gold, color: colors.plum, fontFamily: fonts.body, fontSize: '13px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', border: 'none', cursor: 'pointer' }}>Start Planning</motion.button>
        </motion.div>
      </section>

      {/* Stats */}
      <section style={{ padding: '60px 20px', background: colors.gold }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', textAlign: 'center' }}>
          {[{ num: '500+', label: 'Events Planned' }, { num: '15K+', label: 'Happy Clients' }, { num: '200+', label: 'Venues' }, { num: '12', label: 'Years Experience' }].map((s, i) => (
            <div key={i}><div style={{ fontFamily: fonts.heading, fontSize: '36px', fontWeight: 700, color: colors.plum }}>{s.num}</div><div style={{ color: `${colors.plum}B0`, fontSize: '14px' }}>{s.label}</div></div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section style={{ padding: '100px 20px', maxWidth: 1200, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 700, color: colors.plum }}>Our Services</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
          {eventServices.map((s, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -6 }} style={{ padding: '32px', borderRadius: '4px', background: '#fff', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', borderBottom: `3px solid ${colors.gold}` }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: `${colors.gold}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: colors.gold, fontSize: '22px', marginBottom: '16px' }}>{s.icon}</div>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '20px', fontWeight: 700, color: colors.plum, marginBottom: '8px' }}>{s.title}</h3>
              <p style={{ color: colors.muted, fontSize: '14px', lineHeight: 1.7 }}>{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Portfolio */}
      <section style={{ padding: '100px 20px', background: colors.blush }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 700, color: colors.plum }}>Our Portfolio</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px' }}>
            {pastEvents.map((e, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -8 }} style={{ borderRadius: '4px', overflow: 'hidden', cursor: 'pointer', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
                <div style={{ height: '220px', background: e.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FiCamera size={36} style={{ color: 'rgba(255,255,255,0.2)' }} />
                </div>
                <div style={{ padding: '20px', background: '#fff' }}>
                  <h3 style={{ fontFamily: fonts.heading, fontSize: '18px', fontWeight: 700, color: colors.plum, marginBottom: '6px' }}>{e.title}</h3>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: colors.muted, fontSize: '13px' }}>
                    <span>{e.type}</span><span>{e.guests} Guests</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section style={{ padding: '100px 20px', maxWidth: 1000, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 700, color: colors.plum }}>Our Process</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '32px' }}>
          {processSteps.map((step, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: fonts.heading, fontSize: '48px', color: `${colors.gold}40`, fontWeight: 700, marginBottom: '16px' }}>{step.num}</div>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '20px', fontWeight: 700, color: colors.plum, marginBottom: '8px' }}>{step.title}</h3>
              <p style={{ color: colors.muted, fontSize: '14px', lineHeight: 1.7 }}>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Packages */}
      <section style={{ padding: '100px 20px', background: colors.plum }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 700, color: colors.white }}>Packages</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
            {packages.map((p, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -8 }} style={{ padding: '36px', borderRadius: '4px', background: p.popular ? colors.gold : 'rgba(255,255,255,0.05)', border: p.popular ? 'none' : '1px solid rgba(255,255,255,0.1)', position: 'relative' }}>
                {p.popular && <div style={{ position: 'absolute', top: '-10px', left: '50%', transform: 'translateX(-50%)', padding: '4px 16px', borderRadius: '20px', background: colors.plum, color: colors.gold, fontSize: '11px', fontWeight: 700, letterSpacing: '1px' }}>MOST POPULAR</div>}
                <h3 style={{ fontFamily: fonts.heading, fontSize: '24px', fontWeight: 700, color: p.popular ? colors.plum : colors.white, marginBottom: '8px' }}>{p.name}</h3>
                <div style={{ fontFamily: fonts.heading, fontSize: '36px', fontWeight: 700, color: p.popular ? colors.plum : colors.gold, marginBottom: '24px' }}>{p.price}</div>
                {p.features.map((f, j) => (
                  <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', color: p.popular ? `${colors.plum}B0` : 'rgba(255,255,255,0.7)', fontSize: '14px' }}><FiCheck size={14} style={{ color: p.popular ? colors.plum : colors.gold }} /> {f}</div>
                ))}
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ width: '100%', padding: '14px', borderRadius: '4px', background: p.popular ? colors.plum : colors.gold, color: p.popular ? colors.gold : colors.plum, fontFamily: fonts.body, fontSize: '13px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', border: 'none', cursor: 'pointer', marginTop: '16px' }}>Choose Plan</motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '100px 20px', maxWidth: 1100, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 700, color: colors.plum }}>Client Love</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {testimonials.map((t, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ padding: '32px', background: colors.blush, borderRadius: '4px', borderTop: `3px solid ${colors.gold}` }}>
              <div style={{ display: 'flex', gap: '4px', marginBottom: '12px' }}>{[...Array(t.rating)].map((_, j) => <FiStar key={j} size={14} style={{ color: colors.gold, fill: colors.gold }} />)}</div>
              <p style={{ color: colors.charcoal, lineHeight: 1.8, fontStyle: 'italic', marginBottom: '16px' }}>"{t.text}"</p>
              <div style={{ fontFamily: fonts.heading, fontWeight: 700, color: colors.plum }}>{t.name}</div>
              <div style={{ color: colors.gold, fontSize: '12px', fontWeight: 600 }}>{t.type}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section style={{ padding: '100px 20px', background: colors.blush }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 700, color: colors.plum }}>Plan Your Event</h2>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '14px', background: '#fff', padding: '36px', borderRadius: '4px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ padding: '14px', border: `1px solid ${colors.blush}`, fontFamily: fonts.body, fontSize: '14px' }} />
              <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ padding: '14px', border: `1px solid ${colors.blush}`, fontFamily: fonts.body, fontSize: '14px' }} />
            </div>
            <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} style={{ padding: '14px', border: `1px solid ${colors.blush}`, fontFamily: fonts.body, fontSize: '14px' }}>
              <option value="">Event Type</option>
              <option>Wedding</option><option>Corporate</option><option>Birthday</option><option>Gala</option><option>Other</option>
            </select>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} style={{ padding: '14px', border: `1px solid ${colors.blush}`, fontFamily: fonts.body, fontSize: '14px' }} />
              <input placeholder="Estimated Guests" value={form.guests} onChange={e => setForm({ ...form, guests: e.target.value })} style={{ padding: '14px', border: `1px solid ${colors.blush}`, fontFamily: fonts.body, fontSize: '14px' }} />
            </div>
            <textarea placeholder="Tell us about your dream event..." rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ padding: '14px', border: `1px solid ${colors.blush}`, fontFamily: fonts.body, fontSize: '14px', resize: 'vertical' }} />
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ padding: '16px', background: colors.plum, color: colors.gold, fontFamily: fonts.body, fontSize: '13px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', border: 'none', cursor: 'pointer' }}>Submit Inquiry</motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', background: colors.plum, textAlign: 'center' }}>
        <div style={{ fontFamily: fonts.heading, fontSize: '28px', color: colors.gold, marginBottom: '12px' }}>Luxe Events Co.</div>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px', marginBottom: '8px' }}>Creating unforgettable moments since 2012</p>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px' }}>© 2024 Luxe Events Co. All rights reserved.</p>
      </footer>
    </div>
  );
}
