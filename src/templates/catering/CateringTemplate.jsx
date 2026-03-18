import React from 'react';
import { motion } from 'framer-motion';
import { FiPhone, FiMail, FiStar, FiAward, FiUsers, FiSend, FiCheck, FiHeart, FiMapPin } from 'react-icons/fi';

const colors = { emerald: '#065F46', gold: '#D4A843', ivory: '#FFFFF0', charcoal: '#2C2C2C' };
const heading = { fontFamily: "'Playfair Display', serif" };
const body = { fontFamily: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const section = { padding: '80px 20px', maxWidth: 1100, margin: '0 auto' };

const services = [
  { icon: FiUsers, title: 'Corporate Events', desc: 'Impress clients and teams with curated menus for meetings, galas, and retreats.' },
  { icon: FiHeart, title: 'Weddings', desc: 'From intimate dinners to grand receptions, we make your day unforgettable.' },
  { icon: FiStar, title: 'Private Dining', desc: 'Chef-led experiences in your home for birthdays, anniversaries, and celebrations.' },
  { icon: FiAward, title: 'Cocktail Parties', desc: 'Elegant canapes, craft cocktails, and seamless service for your soiree.' },
];
const sampleMenus = [
  { course: 'Starters', items: ['Seared Scallops with Citrus Beurre Blanc', 'Wild Mushroom Veloute', 'Heirloom Tomato Tartare'] },
  { course: 'Mains', items: ['Pan-Roasted Duck Breast with Cherry Reduction', 'Herb-Crusted Lamb Rack', 'Saffron Risotto with Truffle Oil'] },
  { course: 'Desserts', items: ['Chocolate Fondant with Gold Leaf', 'Lemon Posset with Shortbread', 'Seasonal Fruit Pavlova'] },
];
const packages = [
  { tier: 'Silver', price: '$75/person', features: ['3-Course Menu', 'Staff & Setup', 'Standard Tableware', 'Up to 50 Guests'] },
  { tier: 'Gold', price: '$120/person', features: ['5-Course Menu', 'Dedicated Chef', 'Premium Tableware', 'Floral Centerpieces', 'Up to 150 Guests'] },
  { tier: 'Platinum', price: '$200/person', features: ['7-Course Tasting Menu', 'Sommelier Pairing', 'Luxury Decor', 'Live Cooking Station', 'Unlimited Guests'] },
];
const testimonials = [
  { name: 'Victoria H.', text: 'Exquisite Catering transformed our wedding into a culinary journey. Every course was perfection.' },
  { name: 'Robert K.', text: 'Our corporate gala received rave reviews. Professional, elegant, and absolutely delicious.' },
  { name: 'Amara J.', text: 'The private dining experience was magical. Chef Laurent is a true artist.' },
];

const CateringTemplate = () => (
  <div style={{ ...body, background: colors.ivory, color: colors.charcoal }}>
    {/* Hero */}
    <motion.section
      initial="hidden" whileInView="visible" variants={fadeUp} viewport={{ once: true }}
      style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: `linear-gradient(150deg, ${colors.charcoal}, ${colors.emerald})`, color: '#fff', textAlign: 'center', padding: 40 }}
    >
      <FiAward size={48} style={{ color: colors.gold, marginBottom: 16 }} />
      <h1 style={{ ...heading, fontSize: '3.2rem', marginBottom: 12, maxWidth: 700 }}>Exquisite Catering</h1>
      <p style={{ fontSize: '1.2rem', color: colors.gold, letterSpacing: 3, marginBottom: 16 }}>Culinary Artistry for Every Occasion</p>
      <p style={{ maxWidth: 550, opacity: 0.9 }}>Where exceptional cuisine meets impeccable service. Elevate your event with world-class catering.</p>
    </motion.section>

    {/* About */}
    <motion.section initial="hidden" whileInView="visible" variants={fadeUp} viewport={{ once: true }} style={section}>
      <h2 style={{ ...heading, fontSize: '2.2rem', color: colors.emerald, textAlign: 'center', marginBottom: 24 }}>Our Philosophy</h2>
      <p style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto', lineHeight: 1.8 }}>
        Led by Chef Laurent Dubois, Exquisite Catering blends French technique with locally sourced ingredients.
        With over 15 years of experience and 2,000+ events, we craft bespoke culinary experiences that leave lasting impressions.
      </p>
    </motion.section>

    {/* Services */}
    <section style={{ background: colors.emerald, padding: '80px 20px', color: '#fff' }}>
      <h2 style={{ ...heading, fontSize: '2.2rem', color: colors.gold, textAlign: 'center', marginBottom: 40 }}>Our Services</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 24, maxWidth: 1100, margin: '0 auto' }}>
        {services.map((s, i) => (
          <motion.div key={s.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}
            style={{ background: '#ffffff12', borderRadius: 12, padding: 28, borderTop: `3px solid ${colors.gold}` }}>
            <s.icon size={28} style={{ color: colors.gold, marginBottom: 12 }} />
            <h3 style={{ ...heading, fontSize: '1.15rem', color: colors.gold, marginBottom: 8 }}>{s.title}</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.9, lineHeight: 1.7 }}>{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Sample Menus */}
    <motion.section initial="hidden" whileInView="visible" variants={fadeUp} viewport={{ once: true }} style={section}>
      <h2 style={{ ...heading, fontSize: '2.2rem', color: colors.emerald, textAlign: 'center', marginBottom: 40 }}>Sample Menus</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 24 }}>
        {sampleMenus.map((m, i) => (
          <div key={m.course} style={{ background: '#fff', borderRadius: 12, padding: 28, boxShadow: '0 4px 20px rgba(0,0,0,0.06)', borderLeft: `4px solid ${colors.gold}` }}>
            <h3 style={{ ...heading, fontSize: '1.2rem', color: colors.emerald, marginBottom: 16 }}>{m.course}</h3>
            {m.items.map(item => (
              <p key={item} style={{ fontSize: '0.9rem', marginBottom: 10, paddingLeft: 16, borderLeft: `2px solid ${colors.gold}33`, lineHeight: 1.5 }}>{item}</p>
            ))}
          </div>
        ))}
      </div>
    </motion.section>

    {/* Gallery */}
    <section style={{ background: colors.charcoal, padding: '80px 20px' }}>
      <h2 style={{ ...heading, fontSize: '2.2rem', color: colors.gold, textAlign: 'center', marginBottom: 40 }}>Gallery</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, maxWidth: 1100, margin: '0 auto' }}>
        {[0, 1, 2, 3, 4, 5].map(i => (
          <div key={i} style={{ height: 200, borderRadius: 12, background: `linear-gradient(${i * 60}deg, ${colors.emerald}, ${colors.gold})`, opacity: 0.8 }} />
        ))}
      </div>
    </section>

    {/* Testimonials */}
    <motion.section initial="hidden" whileInView="visible" variants={fadeUp} viewport={{ once: true }} style={section}>
      <h2 style={{ ...heading, fontSize: '2.2rem', color: colors.emerald, textAlign: 'center', marginBottom: 40 }}>Client Testimonials</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
        {testimonials.map((t, i) => (
          <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: i * 0.15 }} viewport={{ once: true }}
            style={{ background: '#fff', padding: 28, borderRadius: 12, borderBottom: `3px solid ${colors.gold}`, boxShadow: '0 2px 12px rgba(0,0,0,0.05)' }}>
            <FiStar style={{ color: colors.gold, marginBottom: 8 }} />
            <p style={{ fontStyle: 'italic', lineHeight: 1.7, marginBottom: 12 }}>"{t.text}"</p>
            <p style={{ fontWeight: 600, color: colors.emerald }}>- {t.name}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>

    {/* Packages */}
    <section style={{ background: `linear-gradient(to right, ${colors.emerald}08, ${colors.gold}15)`, padding: '80px 20px' }}>
      <h2 style={{ ...heading, fontSize: '2.2rem', color: colors.emerald, textAlign: 'center', marginBottom: 40 }}>Packages</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24, maxWidth: 1000, margin: '0 auto' }}>
        {packages.map((p, i) => (
          <motion.div key={p.tier} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.15 }} viewport={{ once: true }}
            style={{ background: i === 1 ? colors.emerald : '#fff', color: i === 1 ? '#fff' : colors.charcoal, borderRadius: 16, padding: 32, textAlign: 'center', boxShadow: '0 4px 24px rgba(0,0,0,0.08)', border: i === 1 ? 'none' : `1px solid ${colors.gold}44` }}>
            <h3 style={{ ...heading, fontSize: '1.4rem', color: i === 1 ? colors.gold : colors.emerald, marginBottom: 8 }}>{p.tier}</h3>
            <p style={{ fontSize: '2rem', fontWeight: 700, color: colors.gold, marginBottom: 20 }}>{p.price}</p>
            {p.features.map(f => (
              <p key={f} style={{ fontSize: '0.9rem', marginBottom: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <FiCheck style={{ color: colors.gold }} /> {f}
              </p>
            ))}
          </motion.div>
        ))}
      </div>
    </section>

    {/* Contact / Inquiry */}
    <motion.section initial="hidden" whileInView="visible" variants={fadeUp} viewport={{ once: true }} style={section}>
      <h2 style={{ ...heading, fontSize: '2.2rem', color: colors.emerald, textAlign: 'center', marginBottom: 32 }}>Request a Consultation</h2>
      <div style={{ maxWidth: 550, margin: '0 auto' }}>
        {['Full Name', 'Email', 'Phone', 'Event Date', 'Event Type', 'Tell us about your vision'].map((label, i) => (
          <div key={label} style={{ marginBottom: 16 }}>
            {i === 5 ? (
              <textarea rows={4} placeholder={label} style={{ width: '100%', padding: 12, borderRadius: 8, border: `1px solid ${colors.gold}88`, fontFamily: 'inherit', boxSizing: 'border-box' }} />
            ) : (
              <input placeholder={label} style={{ width: '100%', padding: 12, borderRadius: 8, border: `1px solid ${colors.gold}88`, fontFamily: 'inherit', boxSizing: 'border-box' }} />
            )}
          </div>
        ))}
        <button style={{ background: colors.emerald, color: '#fff', border: 'none', padding: '14px 40px', borderRadius: 8, fontWeight: 600, cursor: 'pointer', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: 8 }}>
          <FiSend /> Send Inquiry
        </button>
      </div>
    </motion.section>

    {/* Footer */}
    <footer style={{ background: colors.charcoal, color: '#fff', textAlign: 'center', padding: '40px 20px' }}>
      <FiAward style={{ color: colors.gold, marginBottom: 8 }} size={24} />
      <p style={{ ...heading, fontSize: '1.3rem', marginBottom: 8 }}>Exquisite Catering</p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 20, marginBottom: 16 }}>
        <FiMail style={{ cursor: 'pointer' }} /> <FiPhone style={{ cursor: 'pointer' }} /> <FiMapPin style={{ cursor: 'pointer' }} />
      </div>
      <p style={{ fontSize: '0.85rem', opacity: 0.7 }}>&copy; {new Date().getFullYear()} Exquisite Catering. All rights reserved.</p>
    </footer>
  </div>
);

export default CateringTemplate;
