import React from 'react';
import { motion } from 'framer-motion';
import { FiClock, FiMapPin, FiPhone, FiMail, FiHeart, FiStar, FiSend } from 'react-icons/fi';

const colors = { pink: '#D4756B', brown: '#5C3D2E', cream: '#FFF5EB', gold: '#DAA520' };
const heading = { fontFamily: "'Playfair Display', serif" };
const body = { fontFamily: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const section = { padding: '80px 20px', maxWidth: 1100, margin: '0 auto' };

const products = ['Bread', 'Pastries', 'Cakes', 'Cookies', 'Wedding Cakes', 'Seasonal'];
const testimonials = [
  { name: 'Sarah M.', text: 'The most incredible sourdough I have ever tasted. Sweet Crumbs is our family favorite!' },
  { name: 'James T.', text: 'Their wedding cake was a masterpiece. Every guest asked for the bakery name.' },
  { name: 'Lina K.', text: 'Fresh pastries every morning make my day. Truly artisan quality.' },
];

const BakeryTemplate = () => (
  <div style={{ ...body, background: colors.cream, color: colors.brown }}>
    {/* Hero */}
    <motion.section
      initial="hidden" whileInView="visible" variants={fadeUp} viewport={{ once: true }}
      style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: `linear-gradient(135deg, ${colors.brown}, ${colors.pink})`, color: '#fff', textAlign: 'center', padding: 40 }}
    >
      <FiHeart size={48} style={{ color: colors.gold, marginBottom: 16 }} />
      <h1 style={{ ...heading, fontSize: '3.5rem', marginBottom: 16 }}>Sweet Crumbs Artisan Bakery</h1>
      <p style={{ fontSize: '1.2rem', maxWidth: 600, opacity: 0.9 }}>Handcrafted with love, baked with tradition. Fresh from our ovens to your table every single day.</p>
    </motion.section>

    {/* About */}
    <motion.section initial="hidden" whileInView="visible" variants={fadeUp} viewport={{ once: true }} style={section}>
      <h2 style={{ ...heading, fontSize: '2.2rem', color: colors.pink, textAlign: 'center', marginBottom: 24 }}>Our Story</h2>
      <p style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto', lineHeight: 1.8 }}>
        Born from a grandmother's recipe book and a passion for authentic baking, Sweet Crumbs has been serving our community since 2008.
        We use only organic flour, farm-fresh eggs, and real butter — never shortcuts.
      </p>
    </motion.section>

    {/* Products */}
    <section style={{ ...section, background: '#fff', borderRadius: 16, padding: 60 }}>
      <h2 style={{ ...heading, fontSize: '2.2rem', color: colors.pink, textAlign: 'center', marginBottom: 40 }}>Our Products</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 24 }}>
        {products.map((p, i) => (
          <motion.div key={p} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}
            style={{ background: colors.cream, borderRadius: 12, padding: 28, textAlign: 'center', border: `2px solid ${colors.gold}` }}>
            <FiStar style={{ color: colors.gold, marginBottom: 8 }} size={24} />
            <h3 style={{ ...heading, fontSize: '1.1rem', color: colors.brown }}>{p}</h3>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Gallery */}
    <motion.section initial="hidden" whileInView="visible" variants={fadeUp} viewport={{ once: true }} style={section}>
      <h2 style={{ ...heading, fontSize: '2.2rem', color: colors.pink, textAlign: 'center', marginBottom: 40 }}>Gallery</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
        {[0, 1, 2, 3, 4, 5].map(i => (
          <div key={i} style={{ height: 200, borderRadius: 12, background: `linear-gradient(${135 + i * 30}deg, ${colors.pink}, ${colors.gold})`, opacity: 0.8 }} />
        ))}
      </div>
    </motion.section>

    {/* Custom Orders */}
    <section style={{ background: colors.brown, padding: '80px 20px', color: '#fff' }}>
      <div style={{ maxWidth: 600, margin: '0 auto' }}>
        <h2 style={{ ...heading, fontSize: '2.2rem', color: colors.gold, textAlign: 'center', marginBottom: 32 }}>Custom Orders</h2>
        {['Your Name', 'Email', 'Phone', 'Describe your order'].map((label, i) => (
          <div key={label} style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', marginBottom: 4, fontSize: '0.9rem' }}>{label}</label>
            {i === 3 ? (
              <textarea rows={4} style={{ width: '100%', padding: 12, borderRadius: 8, border: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }} placeholder={label} />
            ) : (
              <input style={{ width: '100%', padding: 12, borderRadius: 8, border: 'none', fontFamily: 'inherit', boxSizing: 'border-box' }} placeholder={label} />
            )}
          </div>
        ))}
        <button style={{ background: colors.gold, color: colors.brown, border: 'none', padding: '14px 40px', borderRadius: 8, fontWeight: 600, cursor: 'pointer', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: 8 }}>
          <FiSend /> Submit Order
        </button>
      </div>
    </section>

    {/* Hours & Location */}
    <motion.section initial="hidden" whileInView="visible" variants={fadeUp} viewport={{ once: true }} style={section}>
      <h2 style={{ ...heading, fontSize: '2.2rem', color: colors.pink, textAlign: 'center', marginBottom: 32 }}>Hours & Location</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 40, textAlign: 'center' }}>
        <div>
          <FiClock size={28} style={{ color: colors.gold, marginBottom: 8 }} />
          <p style={{ fontWeight: 600 }}>Mon - Sat: 6am - 7pm</p>
          <p>Sunday: 7am - 3pm</p>
        </div>
        <div>
          <FiMapPin size={28} style={{ color: colors.gold, marginBottom: 8 }} />
          <p style={{ fontWeight: 600 }}>42 Flour Lane</p>
          <p>Portland, OR 97201</p>
        </div>
        <div>
          <FiPhone size={28} style={{ color: colors.gold, marginBottom: 8 }} />
          <p>(503) 555-0182</p>
        </div>
      </div>
    </motion.section>

    {/* Testimonials */}
    <section style={{ background: `linear-gradient(to right, ${colors.pink}22, ${colors.gold}22)`, padding: '80px 20px' }}>
      <h2 style={{ ...heading, fontSize: '2.2rem', color: colors.pink, textAlign: 'center', marginBottom: 40 }}>What Our Customers Say</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24, maxWidth: 1100, margin: '0 auto' }}>
        {testimonials.map((t, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }} viewport={{ once: true }}
            style={{ background: '#fff', padding: 28, borderRadius: 12, borderLeft: `4px solid ${colors.gold}` }}>
            <p style={{ fontStyle: 'italic', lineHeight: 1.7, marginBottom: 12 }}>"{t.text}"</p>
            <p style={{ fontWeight: 600, color: colors.pink }}>- {t.name}</p>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Footer */}
    <footer style={{ background: colors.brown, color: '#fff', textAlign: 'center', padding: '40px 20px' }}>
      <FiHeart style={{ color: colors.gold, marginBottom: 8 }} size={24} />
      <p style={{ ...heading, fontSize: '1.3rem', marginBottom: 8 }}>Sweet Crumbs Artisan Bakery</p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 20, marginBottom: 16 }}>
        <FiMail style={{ cursor: 'pointer' }} /> <FiPhone style={{ cursor: 'pointer' }} /> <FiMapPin style={{ cursor: 'pointer' }} />
      </div>
      <p style={{ fontSize: '0.85rem', opacity: 0.7 }}>&copy; {new Date().getFullYear()} Sweet Crumbs. All rights reserved.</p>
    </footer>
  </div>
);

export default BakeryTemplate;
