import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiMapPin, FiCalendar, FiClock, FiMail, FiUser, FiSend, FiCamera, FiChevronDown, FiStar, FiMusic, FiSun, FiCoffee } from 'react-icons/fi';

const COLORS = {
  dustyRose: '#C9A9A6',
  forest: '#2D5F3A',
  ivory: '#FFFFF0',
  lavender: '#9B8EC0',
  white: '#FFFFFF',
  text: '#3A3A3A',
  textLight: '#7A7A7A',
  lightGreen: '#E8F0E4',
  lightLavender: '#F0ECF5',
};

const FONTS = {
  heading: "'Playfair Display', serif",
  body: "'Raleway', sans-serif",
};

const fadeUp = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

const Section = ({ children, style }) => (
  <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={stagger} style={{ padding: '80px 20px', maxWidth: 1100, margin: '0 auto', ...style }}>
    {children}
  </motion.section>
);

const SectionTitle = ({ children, color = COLORS.forest }) => (
  <motion.div variants={fadeUp} style={{ textAlign: 'center', marginBottom: 44 }}>
    <h2 style={{ fontFamily: FONTS.heading, fontSize: '2.4rem', color, margin: 0 }}>{children}</h2>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: 12 }}>
      <div style={{ width: 40, height: 1, background: COLORS.dustyRose }} />
      <FiHeart size={14} color={COLORS.dustyRose} />
      <div style={{ width: 40, height: 1, background: COLORS.dustyRose }} />
    </div>
  </motion.div>
);

const loveStory = [
  { title: 'Spring 2020', desc: 'A shared umbrella during an unexpected rain shower at the botanical gardens was all it took.' },
  { title: 'Summer 2021', desc: 'Weekend picnics became our thing. Every park bench told a story of laughter and dreams.' },
  { title: 'Autumn 2023', desc: 'Among the falling leaves in our favorite garden, Oliver knelt with a ring and a promise.' },
];

const galleryGradients = [
  `linear-gradient(135deg, ${COLORS.dustyRose}, ${COLORS.forest})`,
  `linear-gradient(135deg, ${COLORS.lavender}, ${COLORS.dustyRose})`,
  `linear-gradient(135deg, ${COLORS.forest}, ${COLORS.lavender})`,
  `linear-gradient(135deg, ${COLORS.dustyRose}, ${COLORS.lavender})`,
  `linear-gradient(135deg, ${COLORS.lavender}, ${COLORS.forest})`,
  `linear-gradient(135deg, ${COLORS.forest}, ${COLORS.dustyRose})`,
];

const menuItems = [
  { course: 'Starter', dish: 'Heirloom Tomato & Burrata Salad', desc: 'with garden basil and aged balsamic' },
  { course: 'Main', dish: 'Herb-Crusted Lamb Rack', desc: 'with rosemary potatoes and seasonal vegetables' },
  { course: 'Dessert', dish: 'Lavender Cr\u00e8me Br\u00fbl\u00e9e', desc: 'with edible flowers and honeycomb' },
];

const activities = [
  { icon: FiMusic, title: 'Live String Quartet', time: '3:00 - 4:00 PM' },
  { icon: FiCoffee, title: 'Garden Tea Service', time: '4:00 - 5:00 PM' },
  { icon: FiStar, title: 'Lawn Games', time: '5:00 - 6:00 PM' },
  { icon: FiSun, title: 'Garden Tour', time: '3:30 - 4:30 PM' },
];

const GardenWeddingTemplate = () => {
  const [form, setForm] = useState({ name: '', email: '', guests: '1', attending: 'yes', dietary: '' });

  return (
    <div style={{ fontFamily: FONTS.body, background: COLORS.ivory, color: COLORS.text, overflowX: 'hidden' }}>
      {/* Hero */}
      <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: `linear-gradient(160deg, ${COLORS.lightGreen}, ${COLORS.lightLavender} 50%, ${COLORS.dustyRose}33)`, textAlign: 'center', padding: 40, position: 'relative' }}>
        <motion.p initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }} style={{ fontFamily: FONTS.body, fontSize: '0.9rem', color: COLORS.forest, letterSpacing: 6, textTransform: 'uppercase' }}>Request the pleasure of your company</motion.p>
        <motion.h1 initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.6, duration: 0.8 }} style={{ fontFamily: FONTS.heading, fontSize: 'clamp(2.2rem, 5.5vw, 4rem)', color: COLORS.forest, margin: '20px 0 10px' }}>Emma & Oliver</motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} style={{ fontFamily: FONTS.heading, fontSize: '1.3rem', color: COLORS.lavender, fontStyle: 'italic' }}>A Garden Celebration</motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} style={{ display: 'flex', gap: 24, marginTop: 30, color: COLORS.forest, fontSize: '0.95rem' }}>
          <span><FiCalendar style={{ marginRight: 6 }} />May 24, 2026</span>
          <span><FiMapPin style={{ marginRight: 6 }} />Kensington Gardens</span>
        </motion.div>
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }} style={{ marginTop: 50, color: COLORS.dustyRose }}><FiChevronDown size={28} /></motion.div>
      </motion.section>

      {/* Our Love Story */}
      <Section>
        <SectionTitle>Our Love Story</SectionTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 30, maxWidth: 700, margin: '0 auto' }}>
          {loveStory.map((item, i) => (
            <motion.div key={i} variants={fadeUp} style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
              <div style={{ minWidth: 80, textAlign: 'center' }}>
                <div style={{ width: 12, height: 12, borderRadius: '50%', background: COLORS.lavender, margin: '6px auto' }} />
                <div style={{ width: 1, height: 40, background: COLORS.dustyRose, margin: '0 auto' }} />
              </div>
              <div style={{ background: COLORS.white, borderRadius: 16, padding: 24, boxShadow: '0 4px 20px rgba(0,0,0,0.05)', borderLeft: `3px solid ${COLORS.lavender}` }}>
                <h3 style={{ fontFamily: FONTS.heading, color: COLORS.forest, margin: '0 0 8px' }}>{item.title}</h3>
                <p style={{ color: COLORS.textLight, lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* The Ceremony */}
      <section style={{ background: COLORS.lightGreen, padding: '80px 20px' }}>
        <Section style={{ padding: 0 }}>
          <SectionTitle>The Ceremony</SectionTitle>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
            {[{ icon: FiCalendar, title: 'Date', lines: ['Sunday, May 24, 2026'] }, { icon: FiClock, title: 'Time', lines: ['Ceremony: 2:00 PM', 'Reception: 4:00 PM'] }, { icon: FiMapPin, title: 'Venue', lines: ['The Orangery', 'Kensington Gardens, London'] }].map((d, i) => (
              <motion.div key={i} variants={fadeUp} style={{ background: COLORS.white, borderRadius: 16, padding: 30, textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
                <d.icon size={30} color={COLORS.lavender} />
                <h3 style={{ fontFamily: FONTS.heading, color: COLORS.forest, margin: '12px 0 8px' }}>{d.title}</h3>
                {d.lines.map((l, j) => <p key={j} style={{ color: COLORS.textLight, margin: '4px 0', fontSize: '0.95rem' }}>{l}</p>)}
              </motion.div>
            ))}
          </div>
        </Section>
      </section>

      {/* Gallery */}
      <Section>
        <SectionTitle color={COLORS.lavender}>Gallery</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
          {galleryGradients.map((g, i) => (
            <motion.div key={i} variants={fadeUp} whileHover={{ scale: 1.03 }} style={{ height: 220, borderRadius: 16, background: g, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FiCamera size={30} color={`${COLORS.white}88`} />
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Menu Preview */}
      <section style={{ background: COLORS.lightLavender, padding: '80px 20px' }}>
        <Section style={{ padding: 0 }}>
          <SectionTitle color={COLORS.lavender}>Menu Preview</SectionTitle>
          <div style={{ maxWidth: 600, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 20 }}>
            {menuItems.map((item, i) => (
              <motion.div key={i} variants={fadeUp} style={{ background: COLORS.white, borderRadius: 14, padding: 24, textAlign: 'center', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
                <span style={{ fontFamily: FONTS.body, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: 4, color: COLORS.lavender }}>{item.course}</span>
                <h4 style={{ fontFamily: FONTS.heading, color: COLORS.forest, margin: '8px 0 4px', fontSize: '1.2rem' }}>{item.dish}</h4>
                <p style={{ color: COLORS.textLight, fontStyle: 'italic', margin: 0, fontSize: '0.9rem' }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </Section>
      </section>

      {/* Guest Activities */}
      <Section>
        <SectionTitle>Guest Activities</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
          {activities.map((a, i) => (
            <motion.div key={i} variants={fadeUp} whileHover={{ y: -4 }} style={{ padding: 24, borderRadius: 14, background: COLORS.white, textAlign: 'center', border: `1px solid ${COLORS.dustyRose}44`, boxShadow: '0 2px 10px rgba(0,0,0,0.04)' }}>
              <a.icon size={26} color={COLORS.forest} />
              <h4 style={{ fontFamily: FONTS.heading, color: COLORS.forest, margin: '10px 0 4px' }}>{a.title}</h4>
              <p style={{ color: COLORS.lavender, fontSize: '0.85rem', margin: 0 }}>{a.time}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* RSVP */}
      <section style={{ background: `linear-gradient(135deg, ${COLORS.forest}, ${COLORS.forest}DD)`, padding: '80px 20px' }}>
        <Section style={{ padding: 0 }}>
          <SectionTitle color={COLORS.ivory}>RSVP</SectionTitle>
          <motion.form variants={fadeUp} onSubmit={e => e.preventDefault()} style={{ maxWidth: 480, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[{ icon: FiUser, name: 'name', placeholder: 'Full Name', type: 'text' }, { icon: FiMail, name: 'email', placeholder: 'Email', type: 'email' }].map((f, i) => (
              <div key={i} style={{ position: 'relative' }}>
                <f.icon style={{ position: 'absolute', left: 14, top: 14, color: COLORS.forest }} />
                <input type={f.type} placeholder={f.placeholder} value={form[f.name]} onChange={e => setForm({ ...form, [f.name]: e.target.value })} style={{ width: '100%', padding: '12px 12px 12px 40px', borderRadius: 10, border: 'none', fontFamily: FONTS.body, fontSize: '1rem', boxSizing: 'border-box' }} />
              </div>
            ))}
            <select value={form.attending} onChange={e => setForm({ ...form, attending: e.target.value })} style={{ padding: 12, borderRadius: 10, border: 'none', fontFamily: FONTS.body, fontSize: '1rem' }}>
              <option value="yes">Delighted to attend</option>
              <option value="no">Unable to attend</option>
            </select>
            <input type="number" min="1" max="5" placeholder="Number of guests" value={form.guests} onChange={e => setForm({ ...form, guests: e.target.value })} style={{ padding: 12, borderRadius: 10, border: 'none', fontFamily: FONTS.body, fontSize: '1rem' }} />
            <textarea placeholder="Dietary requirements..." value={form.dietary} onChange={e => setForm({ ...form, dietary: e.target.value })} rows={3} style={{ padding: 12, borderRadius: 10, border: 'none', fontFamily: FONTS.body, fontSize: '1rem', resize: 'vertical' }} />
            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} style={{ padding: '14px 32px', background: COLORS.dustyRose, color: COLORS.white, border: 'none', borderRadius: 10, fontFamily: FONTS.heading, fontSize: '1.1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <FiSend /> Send RSVP
            </motion.button>
          </motion.form>
        </Section>
      </section>

      {/* Footer */}
      <footer style={{ background: COLORS.forest, color: COLORS.ivory, textAlign: 'center', padding: '40px 20px' }}>
        <FiHeart size={22} color={COLORS.dustyRose} style={{ marginBottom: 12 }} />
        <p style={{ fontFamily: FONTS.heading, fontSize: '1.4rem', margin: '0 0 8px' }}>Emma & Oliver</p>
        <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>May 24, 2026 &middot; Kensington Gardens, London</p>
        <p style={{ fontSize: '0.8rem', opacity: 0.4, marginTop: 20 }}>&copy; 2026 All rights reserved</p>
      </footer>
    </div>
  );
};

export default GardenWeddingTemplate;
