import React from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiDollarSign, FiClock, FiCheckSquare, FiSend, FiCompass, FiCamera, FiStar } from 'react-icons/fi';

const colors = { olive: '#556B2F', orange: '#FF6B35', cream: '#FFF8E7', dark: '#2C2C2C' };
const fonts = { heading: "'Montserrat', sans-serif", body: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

const destinations = [
  { name: 'Vietnam', budget: '$25/day', duration: '3 Weeks', gradient: 'linear-gradient(135deg, #556B2F, #FF6B35)' },
  { name: 'Bolivia', budget: '$20/day', duration: '2 Weeks', gradient: 'linear-gradient(135deg, #FF6B35, #FFA500)' },
  { name: 'Nepal', budget: '$18/day', duration: '4 Weeks', gradient: 'linear-gradient(135deg, #2C2C2C, #556B2F)' },
  { name: 'Morocco', budget: '$30/day', duration: '10 Days', gradient: 'linear-gradient(135deg, #C2956B, #FF6B35)' },
  { name: 'Guatemala', budget: '$22/day', duration: '2 Weeks', gradient: 'linear-gradient(135deg, #556B2F, #2A9D8F)' },
  { name: 'Sri Lanka', budget: '$28/day', duration: '3 Weeks', gradient: 'linear-gradient(135deg, #FF6B35, #556B2F)' },
];

const tips = ['Travel in shoulder season', 'Cook your own meals', 'Use local transport', 'Stay in hostels & guesthouses', 'Learn basic local phrases', 'Travel slow, not fast'];
const packingItems = ['40L Backpack', 'Quick-dry towel', 'Headlamp', 'Reusable bottle', 'First aid kit', 'Portable charger', 'Padlock', 'Sarong'];
const budgetRows = [
  { category: 'Accommodation', amount: '$12/night', pct: '35%' },
  { category: 'Food', amount: '$8/day', pct: '25%' },
  { category: 'Transport', amount: '$6/day', pct: '18%' },
  { category: 'Activities', amount: '$5/day', pct: '15%' },
  { category: 'Misc', amount: '$2/day', pct: '7%' },
];

const Section = ({ children, bg, style }) => (
  <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={stagger} style={{ padding: '80px 20px', background: bg || colors.cream, ...style }}>
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>{children}</div>
  </motion.section>
);

const Heading = ({ children, color }) => (
  <motion.h2 variants={fadeUp} style={{ fontFamily: fonts.heading, fontSize: '2rem', color: color || colors.dark, marginBottom: 40, textAlign: 'center', fontWeight: 800 }}>{children}</motion.h2>
);

const BackpackerTemplate = () => (
  <div style={{ fontFamily: fonts.body, color: colors.dark, background: colors.cream }}>
    {/* Hero */}
    <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: `linear-gradient(135deg, ${colors.dark} 0%, ${colors.olive} 100%)`, textAlign: 'center', padding: 20 }}>
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3 }}><FiCompass size={64} color={colors.orange} /></motion.div>
      <motion.h1 initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} style={{ fontFamily: fonts.heading, fontSize: '3.2rem', color: colors.cream, fontWeight: 900, marginTop: 20 }}>The Wandering Soul</motion.h1>
      <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.7 }} style={{ fontSize: '1.3rem', color: colors.orange, marginTop: 10 }}>Budget Travel Blog</motion.p>
      <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ marginTop: 30, padding: '14px 36px', background: colors.orange, color: '#fff', border: 'none', borderRadius: 30, fontSize: '1rem', fontFamily: fonts.body, cursor: 'pointer', fontWeight: 600 }}>Start Exploring</motion.button>
    </motion.section>

    {/* About */}
    <Section>
      <Heading>About the Traveler</Heading>
      <motion.div variants={fadeUp} style={{ display: 'flex', gap: 40, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
        <div style={{ width: 180, height: 180, borderRadius: '50%', background: `linear-gradient(135deg, ${colors.olive}, ${colors.orange})`, flexShrink: 0 }} />
        <p style={{ maxWidth: 550, lineHeight: 1.8, fontSize: '1.05rem' }}>I traded a 9-to-5 for a one-way ticket. Three years, 40+ countries, and a shoestring budget later, I prove every day that you don't need luxury to see the world. Just curiosity, grit, and a good pair of walking shoes.</p>
      </motion.div>
    </Section>

    {/* Destinations */}
    <Section bg={colors.dark}>
      <Heading color={colors.cream}>Destinations</Heading>
      <motion.div variants={stagger} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300, 1fr))', gap: 24 }}>
        {destinations.map((d, i) => (
          <motion.div key={i} variants={fadeUp} whileHover={{ y: -6 }} style={{ background: d.gradient, borderRadius: 16, padding: 30, color: '#fff' }}>
            <h3 style={{ fontFamily: fonts.heading, fontSize: '1.5rem', marginBottom: 12 }}>{d.name}</h3>
            <p style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}><FiDollarSign /> {d.budget}</p>
            <p style={{ display: 'flex', alignItems: 'center', gap: 6 }}><FiClock /> {d.duration}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>

    {/* Travel Tips */}
    <Section>
      <Heading>Travel Tips</Heading>
      <motion.div variants={stagger} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
        {tips.map((t, i) => (
          <motion.div key={i} variants={fadeUp} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 18, background: '#fff', borderRadius: 12, borderLeft: `4px solid ${colors.orange}` }}>
            <FiStar color={colors.orange} /> <span style={{ fontWeight: 500 }}>{t}</span>
          </motion.div>
        ))}
      </motion.div>
    </Section>

    {/* Packing List */}
    <Section bg={colors.olive}>
      <Heading color={colors.cream}>Packing List</Heading>
      <motion.div variants={stagger} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14 }}>
        {packingItems.map((item, i) => (
          <motion.div key={i} variants={fadeUp} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 14, background: 'rgba(255,255,255,0.15)', borderRadius: 10, color: colors.cream }}>
            <FiCheckSquare color={colors.orange} /> {item}
          </motion.div>
        ))}
      </motion.div>
    </Section>

    {/* Budget Breakdown */}
    <Section>
      <Heading>Daily Budget Breakdown</Heading>
      <motion.div variants={stagger} style={{ maxWidth: 600, margin: '0 auto' }}>
        {budgetRows.map((r, i) => (
          <motion.div key={i} variants={fadeUp} style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 0', borderBottom: `1px solid ${colors.olive}33` }}>
            <span style={{ fontWeight: 600 }}>{r.category}</span>
            <span>{r.amount}</span>
            <span style={{ color: colors.orange, fontWeight: 700 }}>{r.pct}</span>
          </motion.div>
        ))}
      </motion.div>
    </Section>

    {/* Gallery */}
    <Section bg={colors.dark}>
      <Heading color={colors.cream}>Gallery</Heading>
      <motion.div variants={stagger} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16 }}>
        {[1, 2, 3, 4, 5, 6].map(n => (
          <motion.div key={n} variants={fadeUp} whileHover={{ scale: 1.03 }} style={{ height: 200, borderRadius: 14, background: `linear-gradient(${n * 45}deg, ${colors.olive}, ${colors.orange})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FiCamera size={32} color={colors.cream} />
          </motion.div>
        ))}
      </motion.div>
    </Section>

    {/* Newsletter */}
    <Section>
      <Heading>Join the Journey</Heading>
      <motion.form variants={fadeUp} onSubmit={e => e.preventDefault()} style={{ display: 'flex', gap: 12, maxWidth: 500, margin: '0 auto', flexWrap: 'wrap', justifyContent: 'center' }}>
        <input placeholder="Your email" style={{ flex: 1, minWidth: 220, padding: '14px 20px', borderRadius: 30, border: `2px solid ${colors.olive}`, fontFamily: fonts.body, fontSize: '1rem', outline: 'none' }} />
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '14px 32px', background: colors.orange, color: '#fff', border: 'none', borderRadius: 30, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8, fontFamily: fonts.body, fontWeight: 600 }}><FiSend /> Subscribe</motion.button>
      </motion.form>
    </Section>

    {/* Footer */}
    <footer style={{ background: colors.dark, color: colors.cream, textAlign: 'center', padding: '40px 20px' }}>
      <FiMapPin size={24} color={colors.orange} />
      <p style={{ marginTop: 10, fontFamily: fonts.heading, fontWeight: 700, fontSize: '1.1rem' }}>The Wandering Soul</p>
      <p style={{ marginTop: 8, opacity: 0.6, fontSize: '0.85rem' }}>Currently somewhere beautiful on a budget.</p>
      <p style={{ marginTop: 16, opacity: 0.4, fontSize: '0.75rem' }}>&copy; 2026 The Wandering Soul. All rights reserved.</p>
    </footer>
  </div>
);

export default BackpackerTemplate;
