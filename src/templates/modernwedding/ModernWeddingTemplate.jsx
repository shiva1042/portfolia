import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiMapPin, FiCalendar, FiClock, FiMail, FiUser, FiUsers, FiGift, FiSend, FiCamera, FiChevronDown } from 'react-icons/fi';

const COLORS = {
  black: '#111111',
  white: '#FFFFFF',
  gold: '#C9A96E',
  blush: '#F5E6E0',
  gray: '#888888',
  lightGray: '#F5F5F5',
  text: '#333333',
  textLight: '#777777',
};

const FONTS = {
  heading: "'Oswald', sans-serif",
  body: "'Raleway', sans-serif",
};

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

const Section = ({ children, style }) => (
  <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={stagger} style={{ padding: '100px 20px', maxWidth: 1000, margin: '0 auto', ...style }}>
    {children}
  </motion.section>
);

const SectionTitle = ({ children, color = COLORS.black, sub }) => (
  <motion.div variants={fadeUp} style={{ textAlign: 'center', marginBottom: 50 }}>
    <h2 style={{ fontFamily: FONTS.heading, fontSize: '2rem', color, textTransform: 'uppercase', letterSpacing: 6, margin: 0 }}>{children}</h2>
    <div style={{ width: 60, height: 2, background: COLORS.gold, margin: '14px auto 0' }} />
    {sub && <p style={{ color: COLORS.textLight, marginTop: 12, fontStyle: 'italic' }}>{sub}</p>}
  </motion.div>
);

const storyItems = [
  { title: 'First Glance', desc: 'An art gallery opening. Two strangers drawn to the same painting. One conversation that lasted until dawn.' },
  { title: 'The Journey', desc: 'Two years of building something beautiful. A partnership of equals, a balance of contrasts.' },
  { title: 'Forever', desc: 'A quiet moment at home. A simple question. The clearest answer either of us has ever given.' },
];

const partyMembers = [
  { name: 'Alex Chen', role: 'Best Person' },
  { name: 'Morgan Ellis', role: 'Maid of Honor' },
  { name: 'Riley Park', role: 'Attendant' },
  { name: 'Jordan West', role: 'Attendant' },
];

const galleryGradients = [
  `linear-gradient(135deg, ${COLORS.black}, ${COLORS.gold})`,
  `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.blush})`,
  `linear-gradient(135deg, ${COLORS.blush}, ${COLORS.black})`,
  `linear-gradient(135deg, ${COLORS.black}, ${COLORS.blush})`,
  `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.black})`,
  `linear-gradient(135deg, ${COLORS.blush}, ${COLORS.gold})`,
];

const ModernWeddingTemplate = () => {
  const [form, setForm] = useState({ name: '', email: '', attending: 'yes', message: '' });

  return (
    <div style={{ fontFamily: FONTS.body, background: COLORS.white, color: COLORS.text, overflowX: 'hidden' }}>
      {/* Hero */}
      <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5 }} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: COLORS.black, textAlign: 'center', padding: 40 }}>
        <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.4, duration: 1 }} style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
          <span style={{ fontFamily: FONTS.heading, fontSize: 'clamp(5rem, 14vw, 10rem)', color: COLORS.white, fontWeight: 300 }}>J</span>
          <span style={{ color: COLORS.gold, fontSize: '2rem' }}>+</span>
          <span style={{ fontFamily: FONTS.heading, fontSize: 'clamp(5rem, 14vw, 10rem)', color: COLORS.white, fontWeight: 300 }}>K</span>
        </motion.div>
        <motion.div initial={{ width: 0 }} animate={{ width: 100 }} transition={{ delay: 1, duration: 0.8 }} style={{ height: 1, background: COLORS.gold, margin: '20px 0' }} />
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }} style={{ fontFamily: FONTS.heading, fontSize: '0.9rem', color: COLORS.gray, letterSpacing: 8, textTransform: 'uppercase' }}>October 18, 2026</motion.p>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2.5 }} style={{ marginTop: 60, color: COLORS.gold }}><FiChevronDown size={24} /></motion.div>
      </motion.section>

      {/* Our Story */}
      <Section>
        <SectionTitle sub="How it all began">Our Story</SectionTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
          {storyItems.map((item, i) => (
            <motion.div key={i} variants={fadeUp} style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
              <div style={{ minWidth: 50, height: 50, background: COLORS.black, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: COLORS.gold, fontFamily: FONTS.heading, fontSize: '1.2rem' }}>{String(i + 1).padStart(2, '0')}</div>
              <div>
                <h3 style={{ fontFamily: FONTS.heading, textTransform: 'uppercase', letterSpacing: 3, margin: '0 0 8px', fontSize: '1.1rem' }}>{item.title}</h3>
                <p style={{ color: COLORS.textLight, lineHeight: 1.8, margin: 0 }}>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* The Details */}
      <section style={{ background: COLORS.blush, padding: '100px 20px' }}>
        <Section style={{ padding: 0 }}>
          <SectionTitle>The Details</SectionTitle>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 30, textAlign: 'center' }}>
            {[{ icon: FiCalendar, label: 'Date', value: 'October 18, 2026' }, { icon: FiClock, label: 'Time', value: '5:00 PM' }, { icon: FiMapPin, label: 'Venue', value: 'The Modern Loft, NYC' }].map((d, i) => (
              <motion.div key={i} variants={fadeUp}>
                <d.icon size={28} color={COLORS.gold} />
                <p style={{ fontFamily: FONTS.heading, textTransform: 'uppercase', letterSpacing: 4, fontSize: '0.75rem', color: COLORS.gray, margin: '12px 0 4px' }}>{d.label}</p>
                <p style={{ fontFamily: FONTS.heading, fontSize: '1.1rem', color: COLORS.black }}>{d.value}</p>
              </motion.div>
            ))}
          </div>
        </Section>
      </section>

      {/* Wedding Party */}
      <Section>
        <SectionTitle>Wedding Party</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 20 }}>
          {partyMembers.map((p, i) => (
            <motion.div key={i} variants={fadeUp} style={{ textAlign: 'center', padding: 24 }}>
              <div style={{ width: 80, height: 80, borderRadius: '50%', background: COLORS.black, margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FiUsers size={28} color={COLORS.gold} />
              </div>
              <h4 style={{ fontFamily: FONTS.heading, textTransform: 'uppercase', letterSpacing: 2, fontSize: '0.95rem', margin: '0 0 4px' }}>{p.name}</h4>
              <p style={{ color: COLORS.textLight, fontSize: '0.85rem', margin: 0 }}>{p.role}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Gallery */}
      <section style={{ background: COLORS.lightGray, padding: '100px 20px' }}>
        <Section style={{ padding: 0 }}>
          <SectionTitle>Gallery</SectionTitle>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
            {galleryGradients.map((g, i) => (
              <motion.div key={i} variants={fadeUp} whileHover={{ scale: 1.02 }} style={{ height: 200, background: g, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FiCamera size={28} color={`${COLORS.white}66`} />
              </motion.div>
            ))}
          </div>
        </Section>
      </section>

      {/* Registry */}
      <Section>
        <SectionTitle sub="Your presence is the greatest gift">Registry</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
          {['Zola', 'CB2', 'Charity Fund'].map((store, i) => (
            <motion.div key={i} variants={fadeUp} whileHover={{ y: -4 }} style={{ padding: 28, textAlign: 'center', border: `1px solid ${COLORS.black}22`, cursor: 'pointer' }}>
              <FiGift size={24} color={COLORS.gold} />
              <h4 style={{ fontFamily: FONTS.heading, textTransform: 'uppercase', letterSpacing: 3, fontSize: '0.9rem', marginTop: 12 }}>{store}</h4>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* RSVP */}
      <section style={{ background: COLORS.black, padding: '100px 20px' }}>
        <Section style={{ padding: 0 }}>
          <SectionTitle color={COLORS.white}>RSVP</SectionTitle>
          <motion.form variants={fadeUp} onSubmit={e => e.preventDefault()} style={{ maxWidth: 460, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[{ name: 'name', placeholder: 'Full Name', type: 'text' }, { name: 'email', placeholder: 'Email', type: 'email' }].map((f, i) => (
              <input key={i} type={f.type} placeholder={f.placeholder} value={form[f.name]} onChange={e => setForm({ ...form, [f.name]: e.target.value })} style={{ padding: 14, border: `1px solid ${COLORS.gray}44`, background: 'transparent', color: COLORS.white, fontFamily: FONTS.body, fontSize: '0.95rem', letterSpacing: 1 }} />
            ))}
            <select value={form.attending} onChange={e => setForm({ ...form, attending: e.target.value })} style={{ padding: 14, border: `1px solid ${COLORS.gray}44`, background: COLORS.black, color: COLORS.white, fontFamily: FONTS.body }}>
              <option value="yes">Accepts with pleasure</option>
              <option value="no">Declines with regret</option>
            </select>
            <textarea placeholder="Notes..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} rows={3} style={{ padding: 14, border: `1px solid ${COLORS.gray}44`, background: 'transparent', color: COLORS.white, fontFamily: FONTS.body, resize: 'vertical' }} />
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ padding: '14px 32px', background: COLORS.gold, color: COLORS.black, border: 'none', fontFamily: FONTS.heading, fontSize: '0.95rem', letterSpacing: 4, textTransform: 'uppercase', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <FiSend /> Respond
            </motion.button>
          </motion.form>
        </Section>
      </section>

      {/* Footer */}
      <footer style={{ background: COLORS.black, borderTop: `1px solid ${COLORS.gray}22`, color: COLORS.gray, textAlign: 'center', padding: '40px 20px' }}>
        <p style={{ fontFamily: FONTS.heading, fontSize: '1.8rem', color: COLORS.white, letterSpacing: 8, margin: '0 0 8px' }}>J + K</p>
        <p style={{ fontSize: '0.8rem', letterSpacing: 4, textTransform: 'uppercase' }}>October 18, 2026 &middot; New York City</p>
        <p style={{ fontSize: '0.75rem', opacity: 0.4, marginTop: 20 }}>&copy; 2026 All rights reserved</p>
      </footer>
    </div>
  );
};

export default ModernWeddingTemplate;
