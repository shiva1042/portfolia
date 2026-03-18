import React from 'react';
import { motion } from 'framer-motion';
import { FiPhone, FiMail, FiMapPin, FiClock, FiTruck, FiHeart, FiSend } from 'react-icons/fi';

const colors = { rose: '#C9506B', sage: '#A3B18A', cream: '#FFF5F5', brown: '#5C3D2E' };
const fonts = { heading: "'Playfair Display', serif", body: "'Raleway', sans-serif" };
const fade = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

const Section = ({ children, bg, style }) => (
  <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={stagger}
    style={{ padding: '80px 20px', background: bg || colors.cream, ...style }}>
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>{children}</div>
  </motion.section>
);

const Heading = ({ children, color }) => (
  <motion.h2 variants={fade} style={{ fontFamily: fonts.heading, fontSize: '2.2rem', color: color || colors.brown, textAlign: 'center', marginBottom: 40 }}>
    {children}
  </motion.h2>
);

const collections = ['Wedding Bouquets', 'Event Arrangements', 'Sympathy Florals', 'Everyday Blooms', 'Subscriptions', 'Custom Designs'];
const gradients = ['linear-gradient(135deg,#C9506B,#f8b4c8)', 'linear-gradient(135deg,#A3B18A,#dce8d0)', 'linear-gradient(135deg,#5C3D2E,#C9506B)',
  'linear-gradient(135deg,#f8b4c8,#A3B18A)', 'linear-gradient(135deg,#C9506B,#5C3D2E)', 'linear-gradient(135deg,#A3B18A,#C9506B)'];
const testimonials = [
  { name: 'Emily R.', text: 'The wedding bouquet exceeded every expectation. Truly magical artistry.' },
  { name: 'James T.', text: 'Weekly subscriptions have transformed our home. Fresh beauty every Monday.' },
  { name: 'Sarah L.', text: 'Their sympathy arrangements conveyed our feelings when words could not.' },
];

const FloristTemplate = () => (
  <div style={{ fontFamily: fonts.body, color: colors.brown, background: colors.cream }}>
    {/* Hero */}
    <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}
      style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column',
        background: `linear-gradient(135deg, ${colors.cream}, #f8e8ea)`, textAlign: 'center', padding: 20 }}>
      <motion.p initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3, type: 'spring' }} style={{ fontSize: '4rem', marginBottom: 10 }}>🌸</motion.p>
      <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(2.5rem,6vw,4rem)', color: colors.rose, margin: '0 0 16px' }}>Petal & Bloom</h1>
      <p style={{ fontSize: '1.3rem', color: colors.sage, letterSpacing: 3, textTransform: 'uppercase' }}>Artisan Floristry</p>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
        style={{ marginTop: 30, maxWidth: 500, lineHeight: 1.8, color: colors.brown }}>
        Hand-crafted arrangements for life's most meaningful moments, grown with love and arranged with artistry.
      </motion.p>
    </motion.section>

    {/* About */}
    <Section bg="#fff">
      <Heading>Our Story</Heading>
      <motion.p variants={fade} style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto', lineHeight: 1.9, fontSize: '1.05rem' }}>
        For over a decade, Petal & Bloom has been the heart of our community's celebrations. We source seasonal blooms from local growers, craft each arrangement by hand, and pour love into every petal. Our studio is a living garden where creativity and nature intertwine.
      </motion.p>
    </Section>

    {/* Collections */}
    <Section bg={colors.cream}>
      <Heading>Our Collections</Heading>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 20 }}>
        {collections.map((c, i) => (
          <motion.div key={c} variants={fade} whileHover={{ y: -6 }}
            style={{ background: '#fff', borderRadius: 12, padding: 28, textAlign: 'center', border: `1px solid ${colors.sage}44` }}>
            <FiHeart style={{ color: colors.rose, fontSize: '1.5rem', marginBottom: 10 }} />
            <p style={{ fontFamily: fonts.heading, fontSize: '1rem', color: colors.brown }}>{c}</p>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* Gallery */}
    <Section bg="#fff">
      <Heading>Gallery</Heading>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 16 }}>
        {gradients.map((g, i) => (
          <motion.div key={i} variants={fade} whileHover={{ scale: 1.03 }}
            style={{ background: g, borderRadius: 12, height: 220, cursor: 'pointer' }} />
        ))}
      </div>
    </Section>

    {/* Seasonal Specials */}
    <Section bg={`linear-gradient(135deg, ${colors.rose}15, ${colors.sage}20)`}>
      <Heading color={colors.rose}>Seasonal Specials</Heading>
      <motion.div variants={fade} style={{ background: '#fff', borderRadius: 16, padding: 40, textAlign: 'center', maxWidth: 600, margin: '0 auto', border: `2px solid ${colors.rose}33` }}>
        <p style={{ fontSize: '2rem', marginBottom: 10 }}>🌷</p>
        <h3 style={{ fontFamily: fonts.heading, fontSize: '1.5rem', color: colors.rose, marginBottom: 12 }}>Spring Garden Collection</h3>
        <p style={{ lineHeight: 1.8, marginBottom: 16 }}>Tulips, ranunculus, and sweet peas in hand-tied bouquets. Limited availability — order early to secure your arrangement.</p>
        <p style={{ fontFamily: fonts.heading, fontSize: '1.3rem', color: colors.sage }}>From $45</p>
      </motion.div>
    </Section>

    {/* Delivery */}
    <Section bg="#fff">
      <Heading>Delivery Information</Heading>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 24 }}>
        {[{ icon: <FiTruck />, title: 'Same-Day Delivery', desc: 'Order by 12 PM for same-day delivery within the city.' },
          { icon: <FiClock />, title: 'Scheduled Delivery', desc: 'Choose your preferred date and two-hour window.' },
          { icon: <FiMapPin />, title: 'Delivery Area', desc: 'We deliver within a 25-mile radius of our studio.' }].map(d => (
          <motion.div key={d.title} variants={fade} style={{ textAlign: 'center', padding: 20 }}>
            <span style={{ fontSize: '2rem', color: colors.sage }}>{d.icon}</span>
            <h3 style={{ fontFamily: fonts.heading, margin: '12px 0 8px', color: colors.brown }}>{d.title}</h3>
            <p style={{ lineHeight: 1.7, fontSize: '0.95rem' }}>{d.desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* Testimonials */}
    <Section bg={colors.cream}>
      <Heading>Kind Words</Heading>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 24 }}>
        {testimonials.map(t => (
          <motion.div key={t.name} variants={fade} style={{ background: '#fff', borderRadius: 12, padding: 28, borderLeft: `4px solid ${colors.rose}` }}>
            <p style={{ lineHeight: 1.8, fontStyle: 'italic', marginBottom: 12 }}>"{t.text}"</p>
            <p style={{ fontFamily: fonts.heading, color: colors.rose }}>— {t.name}</p>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* Order Form */}
    <Section bg="#fff">
      <Heading>Place an Order</Heading>
      <motion.form variants={fade} onSubmit={e => e.preventDefault()} style={{ maxWidth: 500, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {['Your Name', 'Email Address', 'Phone Number'].map(ph => (
          <input key={ph} placeholder={ph} style={{ padding: 14, borderRadius: 8, border: `1px solid ${colors.sage}88`, fontFamily: fonts.body, fontSize: '1rem', outline: 'none' }} />
        ))}
        <select style={{ padding: 14, borderRadius: 8, border: `1px solid ${colors.sage}88`, fontFamily: fonts.body, fontSize: '1rem', background: '#fff' }}>
          <option>Select Arrangement Type</option>
          {collections.map(c => <option key={c}>{c}</option>)}
        </select>
        <textarea placeholder="Special requests or message for the card..." rows={4}
          style={{ padding: 14, borderRadius: 8, border: `1px solid ${colors.sage}88`, fontFamily: fonts.body, fontSize: '1rem', resize: 'vertical', outline: 'none' }} />
        <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          style={{ padding: 16, background: colors.rose, color: '#fff', border: 'none', borderRadius: 8, fontFamily: fonts.heading, fontSize: '1.1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <FiSend /> Send Order Request
        </motion.button>
      </motion.form>
    </Section>

    {/* Footer */}
    <footer style={{ background: colors.brown, color: colors.cream, padding: '50px 20px', textAlign: 'center' }}>
      <h3 style={{ fontFamily: fonts.heading, fontSize: '1.6rem', marginBottom: 16 }}>Petal & Bloom</h3>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginBottom: 20, flexWrap: 'wrap' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><FiMapPin /> 42 Garden Lane, Rosewood</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><FiPhone /> (555) 012-3456</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><FiMail /> hello@petalandbloom.com</span>
      </div>
      <p style={{ fontSize: '0.85rem', opacity: 0.7 }}>© 2026 Petal & Bloom. Crafted with love and petals.</p>
    </footer>
  </div>
);

export default FloristTemplate;
