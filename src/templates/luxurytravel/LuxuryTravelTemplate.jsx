import React from 'react';
import { motion } from 'framer-motion';
import { FiStar, FiMapPin, FiAward, FiSend, FiPhone, FiMail, FiUser, FiGlobe, FiKey, FiCalendar } from 'react-icons/fi';

const colors = { navy: '#0A1628', gold: '#C4A265', white: '#FFFFFF', champagne: '#F7E7CE' };
const fonts = { heading: "'Playfair Display', serif", body: "'Raleway', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } };
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

const destinations = [
  { name: 'Maldives', tagline: 'Overwater Paradise', gradient: `linear-gradient(135deg, #0A1628, #1a5276)` },
  { name: 'Santorini', tagline: 'Aegean Elegance', gradient: `linear-gradient(135deg, #1a3c6d, #C4A265)` },
  { name: 'Swiss Alps', tagline: 'Alpine Grandeur', gradient: `linear-gradient(135deg, #2c3e50, #bdc3c7)` },
  { name: 'Bali', tagline: 'Tropical Serenity', gradient: `linear-gradient(135deg, #0A1628, #2A9D8F)` },
  { name: 'Amalfi Coast', tagline: 'Italian Riviera', gradient: `linear-gradient(135deg, #C4A265, #0A1628)` },
  { name: 'Kyoto', tagline: 'Imperial Charm', gradient: `linear-gradient(135deg, #4a0e0e, #C4A265)` },
];

const services = [
  { icon: FiCalendar, title: 'Custom Itineraries', desc: 'Bespoke journeys crafted to your every preference.' },
  { icon: FiKey, title: 'VIP Access', desc: 'Exclusive entry to private experiences worldwide.' },
  { icon: FiGlobe, title: 'Concierge Service', desc: '24/7 dedicated support throughout your journey.' },
];

const testimonials = [
  { text: 'An absolutely flawless experience from start to finish. Every detail was perfection.', author: 'Alexandra M.', role: 'CEO' },
  { text: 'They turned our honeymoon into a fairy tale we will never forget.', author: 'James & Sarah', role: 'Newlyweds' },
];

const hotels = ['The Ritz Paris', 'Aman Tokyo', 'Belmond Caruso', 'Four Seasons Bora Bora'];

const Section = ({ children, bg, style }) => (
  <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={stagger} style={{ padding: '100px 20px', background: bg || colors.white, ...style }}>
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>{children}</div>
  </motion.section>
);

const Heading = ({ children, color, sub }) => (
  <div style={{ textAlign: 'center', marginBottom: 50 }}>
    <motion.p variants={fadeUp} style={{ fontFamily: fonts.body, color: colors.gold, letterSpacing: 4, textTransform: 'uppercase', fontSize: '0.85rem', marginBottom: 10 }}>{sub || ''}</motion.p>
    <motion.h2 variants={fadeUp} style={{ fontFamily: fonts.heading, fontSize: '2.4rem', color: color || colors.navy, fontWeight: 700 }}>{children}</motion.h2>
    <motion.div variants={fadeUp} style={{ width: 60, height: 2, background: colors.gold, margin: '16px auto 0' }} />
  </div>
);

const LuxuryTravelTemplate = () => (
  <div style={{ fontFamily: fonts.body, color: colors.navy, background: colors.white }}>
    {/* Hero */}
    <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: `linear-gradient(180deg, ${colors.navy} 0%, #1a2a4a 100%)`, textAlign: 'center', padding: 20 }}>
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.4 }}><FiAward size={52} color={colors.gold} /></motion.div>
      <motion.h1 initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6 }} style={{ fontFamily: fonts.heading, fontSize: '3.4rem', color: colors.white, marginTop: 20, fontWeight: 700 }}>Curated Luxury Experiences</motion.h1>
      <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.8 }} style={{ color: colors.gold, marginTop: 14, fontSize: '1.15rem', letterSpacing: 2 }}>Where Every Journey Is a Masterpiece</motion.p>
      <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ marginTop: 40, padding: '16px 48px', background: 'transparent', color: colors.gold, border: `2px solid ${colors.gold}`, borderRadius: 0, fontSize: '0.95rem', fontFamily: fonts.body, cursor: 'pointer', letterSpacing: 3, textTransform: 'uppercase' }}>Begin Your Journey</motion.button>
    </motion.section>

    {/* About */}
    <Section bg={colors.champagne}>
      <Heading sub="Our Story">A Legacy of Excellence</Heading>
      <motion.p variants={fadeUp} style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center', lineHeight: 2, fontSize: '1.05rem' }}>For over a decade, we have designed extraordinary travel experiences for the world's most discerning travelers. Our curators blend local expertise with global sophistication to craft journeys that transcend the ordinary.</motion.p>
    </Section>

    {/* Destinations */}
    <Section bg={colors.navy}>
      <Heading color={colors.white} sub="Destinations">The World Awaits</Heading>
      <motion.div variants={stagger} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
        {destinations.map((d, i) => (
          <motion.div key={i} variants={fadeUp} whileHover={{ y: -8 }} style={{ background: d.gradient, borderRadius: 4, padding: 40, color: colors.white, border: `1px solid ${colors.gold}33`, minHeight: 180, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
            <p style={{ color: colors.gold, fontSize: '0.8rem', letterSpacing: 3, textTransform: 'uppercase' }}>{d.tagline}</p>
            <h3 style={{ fontFamily: fonts.heading, fontSize: '1.8rem', marginTop: 8 }}>{d.name}</h3>
          </motion.div>
        ))}
      </motion.div>
    </Section>

    {/* Services */}
    <Section>
      <Heading sub="Services">Tailored to Perfection</Heading>
      <motion.div variants={stagger} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 32 }}>
        {services.map((s, i) => (
          <motion.div key={i} variants={fadeUp} style={{ textAlign: 'center', padding: 40, border: `1px solid ${colors.gold}44`, borderRadius: 4 }}>
            <s.icon size={36} color={colors.gold} />
            <h3 style={{ fontFamily: fonts.heading, fontSize: '1.3rem', marginTop: 20, marginBottom: 12 }}>{s.title}</h3>
            <p style={{ lineHeight: 1.8, opacity: 0.7 }}>{s.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>

    {/* Testimonials */}
    <Section bg={colors.champagne}>
      <Heading sub="Testimonials">Words from Our Guests</Heading>
      <motion.div variants={stagger} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: 30 }}>
        {testimonials.map((t, i) => (
          <motion.div key={i} variants={fadeUp} style={{ background: colors.white, padding: 40, borderRadius: 4, borderLeft: `4px solid ${colors.gold}` }}>
            <div style={{ display: 'flex', gap: 4, marginBottom: 16 }}>{[...Array(5)].map((_, j) => <FiStar key={j} size={16} color={colors.gold} />)}</div>
            <p style={{ fontFamily: fonts.heading, fontSize: '1.1rem', lineHeight: 1.8, fontStyle: 'italic' }}>"{t.text}"</p>
            <p style={{ marginTop: 20, fontWeight: 600, color: colors.gold }}>{t.author}</p>
            <p style={{ fontSize: '0.85rem', opacity: 0.6 }}>{t.role}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>

    {/* Featured Hotels */}
    <Section bg={colors.navy}>
      <Heading color={colors.white} sub="Partners">Featured Hotels</Heading>
      <motion.div variants={stagger} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 20 }}>
        {hotels.map((h, i) => (
          <motion.div key={i} variants={fadeUp} whileHover={{ borderColor: colors.gold }} style={{ padding: 30, border: `1px solid ${colors.gold}33`, borderRadius: 4, textAlign: 'center', color: colors.white, transition: 'border-color 0.3s' }}>
            <FiMapPin size={24} color={colors.gold} />
            <p style={{ fontFamily: fonts.heading, fontSize: '1.1rem', marginTop: 12 }}>{h}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>

    {/* Contact */}
    <Section>
      <Heading sub="Inquire">Plan Your Journey</Heading>
      <motion.form variants={fadeUp} onSubmit={e => e.preventDefault()} style={{ maxWidth: 550, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 18 }}>
        {[{ icon: FiUser, ph: 'Full Name' }, { icon: FiMail, ph: 'Email Address' }, { icon: FiPhone, ph: 'Phone Number' }].map((f, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, borderBottom: `1px solid ${colors.navy}22`, paddingBottom: 12 }}>
            <f.icon color={colors.gold} />
            <input placeholder={f.ph} style={{ flex: 1, border: 'none', outline: 'none', fontFamily: fonts.body, fontSize: '1rem', background: 'transparent' }} />
          </div>
        ))}
        <textarea placeholder="Tell us about your dream journey..." rows={4} style={{ border: `1px solid ${colors.navy}22`, borderRadius: 4, padding: 16, fontFamily: fonts.body, fontSize: '1rem', resize: 'vertical', outline: 'none' }} />
        <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} style={{ padding: '16px', background: colors.navy, color: colors.gold, border: 'none', fontSize: '0.95rem', fontFamily: fonts.body, cursor: 'pointer', letterSpacing: 3, textTransform: 'uppercase', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}><FiSend /> Submit Inquiry</motion.button>
      </motion.form>
    </Section>

    {/* Footer */}
    <footer style={{ background: colors.navy, color: colors.white, textAlign: 'center', padding: '50px 20px', borderTop: `1px solid ${colors.gold}33` }}>
      <FiAward size={28} color={colors.gold} />
      <p style={{ fontFamily: fonts.heading, fontSize: '1.2rem', marginTop: 12 }}>Curated Luxury Experiences</p>
      <p style={{ marginTop: 10, opacity: 0.5, fontSize: '0.85rem', letterSpacing: 2 }}>Redefining the Art of Travel</p>
      <p style={{ marginTop: 20, opacity: 0.3, fontSize: '0.75rem' }}>&copy; 2026 Luxury Travel Advisors. All rights reserved.</p>
    </footer>
  </div>
);

export default LuxuryTravelTemplate;
