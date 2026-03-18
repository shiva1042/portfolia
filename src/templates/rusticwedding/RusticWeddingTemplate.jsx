import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiMapPin, FiCalendar, FiClock, FiMail, FiUser, FiUsers, FiGift, FiSend, FiCamera, FiChevronDown } from 'react-icons/fi';

const COLORS = {
  brown: '#8B5E3C',
  sage: '#A3B18A',
  cream: '#FAF0E6',
  burgundy: '#722F37',
  white: '#FFFFFF',
  text: '#4A3728',
  textLight: '#7A6455',
};

const FONTS = {
  heading: "'Playfair Display', serif",
  body: "'Lora', serif",
};

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

const Section = ({ children, style }) => (
  <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={stagger} style={{ padding: '80px 20px', maxWidth: 1100, margin: '0 auto', ...style }}>
    {children}
  </motion.section>
);

const SectionTitle = ({ children, color = COLORS.brown }) => (
  <motion.h2 variants={fadeUp} style={{ fontFamily: FONTS.heading, fontSize: '2.4rem', color, textAlign: 'center', marginBottom: 40 }}>{children}</motion.h2>
);

const timeline = [
  { year: '2019', title: 'First Meeting', desc: 'A chance encounter at the local farmers market changed everything.' },
  { year: '2020', title: 'First Date', desc: 'A cozy dinner at a candlelit barn restaurant sealed the deal.' },
  { year: '2022', title: 'The Proposal', desc: 'Under a canopy of string lights, James got down on one knee.' },
  { year: '2026', title: 'The Wedding', desc: 'Surrounded by nature and loved ones at Willow Creek Farm.' },
];

const weddingParty = [
  { name: 'Emily Rose', role: 'Maid of Honor', side: 'bride' },
  { name: 'Olivia Hart', role: 'Bridesmaid', side: 'bride' },
  { name: 'Sophie Lane', role: 'Bridesmaid', side: 'bride' },
  { name: 'David Brooks', role: 'Best Man', side: 'groom' },
  { name: 'Michael Reed', role: 'Groomsman', side: 'groom' },
  { name: 'Thomas Cole', role: 'Groomsman', side: 'groom' },
];

const galleryGradients = [
  `linear-gradient(135deg, ${COLORS.sage}, ${COLORS.brown})`,
  `linear-gradient(135deg, ${COLORS.burgundy}, ${COLORS.sage})`,
  `linear-gradient(135deg, ${COLORS.brown}, ${COLORS.cream})`,
  `linear-gradient(135deg, ${COLORS.sage}, ${COLORS.burgundy})`,
  `linear-gradient(135deg, ${COLORS.cream}, ${COLORS.sage})`,
  `linear-gradient(135deg, ${COLORS.burgundy}, ${COLORS.brown})`,
];

const RusticWeddingTemplate = () => {
  const [form, setForm] = useState({ name: '', email: '', guests: '1', attending: 'yes', message: '' });

  return (
    <div style={{ fontFamily: FONTS.body, background: COLORS.cream, color: COLORS.text, overflowX: 'hidden' }}>
      {/* Hero */}
      <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: `linear-gradient(rgba(139,94,60,0.35), rgba(114,47,55,0.3)), linear-gradient(135deg, ${COLORS.sage}, ${COLORS.brown})`, textAlign: 'center', padding: 40 }}>
        <motion.p initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }} style={{ fontFamily: FONTS.heading, fontSize: '1.2rem', color: COLORS.cream, letterSpacing: 4, textTransform: 'uppercase' }}>Together with their families</motion.p>
        <motion.h1 initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.6, duration: 0.8 }} style={{ fontFamily: FONTS.heading, fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', color: COLORS.white, margin: '20px 0' }}>Sarah & James</motion.h1>
        <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.9 }} style={{ fontFamily: FONTS.heading, fontSize: '1.4rem', color: COLORS.cream, fontStyle: 'italic' }}>A Rustic Romance</motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} style={{ marginTop: 30, display: 'flex', gap: 20, color: COLORS.cream, fontSize: '1rem' }}>
          <span><FiCalendar style={{ marginRight: 6 }} />September 12, 2026</span>
          <span><FiMapPin style={{ marginRight: 6 }} />Willow Creek Farm</span>
        </motion.div>
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }} style={{ marginTop: 50, color: COLORS.cream }}><FiChevronDown size={28} /></motion.div>
      </motion.section>

      {/* Our Story */}
      <Section>
        <SectionTitle>Our Story</SectionTitle>
        <div style={{ position: 'relative', maxWidth: 600, margin: '0 auto' }}>
          <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 2, background: COLORS.sage, transform: 'translateX(-50%)' }} />
          {timeline.map((item, i) => (
            <motion.div key={i} variants={fadeUp} style={{ display: 'flex', justifyContent: i % 2 === 0 ? 'flex-start' : 'flex-end', padding: '20px 0', position: 'relative' }}>
              <div style={{ width: '45%', background: COLORS.white, borderRadius: 12, padding: 20, boxShadow: '0 4px 15px rgba(0,0,0,0.08)', border: `1px solid ${COLORS.sage}33` }}>
                <span style={{ fontFamily: FONTS.heading, fontSize: '1.4rem', color: COLORS.burgundy }}>{item.year}</span>
                <h3 style={{ fontFamily: FONTS.heading, margin: '6px 0', color: COLORS.brown }}>{item.title}</h3>
                <p style={{ fontSize: '0.9rem', color: COLORS.textLight, lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Wedding Party */}
      <section style={{ background: COLORS.white, padding: '80px 20px' }}>
        <Section style={{ padding: 0 }}>
          <SectionTitle color={COLORS.burgundy}>Wedding Party</SectionTitle>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 24 }}>
            {weddingParty.map((p, i) => (
              <motion.div key={i} variants={fadeUp} whileHover={{ y: -6 }} style={{ textAlign: 'center', padding: 24, borderRadius: 12, background: COLORS.cream, border: `1px solid ${p.side === 'bride' ? COLORS.sage : COLORS.brown}44` }}>
                <div style={{ width: 70, height: 70, borderRadius: '50%', margin: '0 auto 12px', background: p.side === 'bride' ? COLORS.sage : COLORS.brown, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FiUsers size={28} color={COLORS.white} />
                </div>
                <h4 style={{ fontFamily: FONTS.heading, color: COLORS.brown, margin: '0 0 4px' }}>{p.name}</h4>
                <p style={{ fontSize: '0.85rem', color: COLORS.textLight }}>{p.role}</p>
              </motion.div>
            ))}
          </div>
        </Section>
      </section>

      {/* Gallery */}
      <Section>
        <SectionTitle>Gallery</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
          {galleryGradients.map((g, i) => (
            <motion.div key={i} variants={fadeUp} whileHover={{ scale: 1.03 }} style={{ height: 220, borderRadius: 12, background: g, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FiCamera size={32} color={`${COLORS.white}99`} />
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Venue */}
      <section style={{ background: `linear-gradient(135deg, ${COLORS.brown}11, ${COLORS.sage}22)`, padding: '80px 20px' }}>
        <Section style={{ padding: 0 }}>
          <SectionTitle>Venue Details</SectionTitle>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 30 }}>
            {[{ icon: FiMapPin, title: 'Willow Creek Farm', lines: ['1234 Country Lane', 'Nashville, TN 37201'] }, { icon: FiClock, title: 'Schedule', lines: ['Ceremony: 4:00 PM', 'Reception: 5:30 PM', 'Barn Dance: 8:00 PM'] }, { icon: FiHeart, title: 'Dress Code', lines: ['Garden Formal', 'Boots welcome!'] }].map((v, i) => (
              <motion.div key={i} variants={fadeUp} style={{ background: COLORS.white, borderRadius: 12, padding: 30, textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
                <v.icon size={32} color={COLORS.burgundy} />
                <h3 style={{ fontFamily: FONTS.heading, color: COLORS.brown, margin: '12px 0 8px' }}>{v.title}</h3>
                {v.lines.map((l, j) => <p key={j} style={{ color: COLORS.textLight, fontSize: '0.95rem', margin: '4px 0' }}>{l}</p>)}
              </motion.div>
            ))}
          </div>
        </Section>
      </section>

      {/* RSVP */}
      <Section>
        <SectionTitle color={COLORS.burgundy}>RSVP</SectionTitle>
        <motion.form variants={fadeUp} onSubmit={e => e.preventDefault()} style={{ maxWidth: 500, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[{ icon: FiUser, name: 'name', placeholder: 'Full Name', type: 'text' }, { icon: FiMail, name: 'email', placeholder: 'Email', type: 'email' }].map((f, i) => (
            <div key={i} style={{ position: 'relative' }}>
              <f.icon style={{ position: 'absolute', left: 14, top: 14, color: COLORS.sage }} />
              <input type={f.type} placeholder={f.placeholder} value={form[f.name]} onChange={e => setForm({ ...form, [f.name]: e.target.value })} style={{ width: '100%', padding: '12px 12px 12px 40px', borderRadius: 8, border: `1px solid ${COLORS.sage}88`, fontFamily: FONTS.body, fontSize: '1rem', background: COLORS.white, boxSizing: 'border-box' }} />
            </div>
          ))}
          <select value={form.attending} onChange={e => setForm({ ...form, attending: e.target.value })} style={{ padding: 12, borderRadius: 8, border: `1px solid ${COLORS.sage}88`, fontFamily: FONTS.body, fontSize: '1rem' }}>
            <option value="yes">Joyfully Accept</option>
            <option value="no">Regretfully Decline</option>
          </select>
          <textarea placeholder="Dietary needs or message..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} rows={3} style={{ padding: 12, borderRadius: 8, border: `1px solid ${COLORS.sage}88`, fontFamily: FONTS.body, fontSize: '1rem', resize: 'vertical' }} />
          <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} style={{ padding: '14px 32px', background: COLORS.burgundy, color: COLORS.white, border: 'none', borderRadius: 8, fontFamily: FONTS.heading, fontSize: '1.1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <FiSend /> Send RSVP
          </motion.button>
        </motion.form>
      </Section>

      {/* Registry */}
      <section style={{ background: COLORS.white, padding: '80px 20px' }}>
        <Section style={{ padding: 0 }}>
          <SectionTitle>Registry</SectionTitle>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
            {['Crate & Barrel', 'Williams Sonoma', 'REI Adventures'].map((store, i) => (
              <motion.div key={i} variants={fadeUp} whileHover={{ y: -4 }} style={{ padding: 30, borderRadius: 12, border: `2px solid ${COLORS.sage}55`, textAlign: 'center', cursor: 'pointer' }}>
                <FiGift size={28} color={COLORS.brown} />
                <h4 style={{ fontFamily: FONTS.heading, color: COLORS.brown, margin: '12px 0 0' }}>{store}</h4>
              </motion.div>
            ))}
          </div>
        </Section>
      </section>

      {/* Footer */}
      <footer style={{ background: COLORS.brown, color: COLORS.cream, textAlign: 'center', padding: '40px 20px' }}>
        <FiHeart size={24} style={{ marginBottom: 12 }} />
        <p style={{ fontFamily: FONTS.heading, fontSize: '1.4rem', margin: '0 0 8px' }}>Sarah & James</p>
        <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>September 12, 2026 &middot; Nashville, TN</p>
        <p style={{ fontSize: '0.8rem', opacity: 0.5, marginTop: 20 }}>&copy; 2026 All rights reserved</p>
      </footer>
    </div>
  );
};

export default RusticWeddingTemplate;
