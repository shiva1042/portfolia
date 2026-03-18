import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSun, FiMapPin, FiCalendar, FiClock, FiMail, FiUser, FiHeart, FiSend, FiCamera, FiChevronDown, FiNavigation, FiHome, FiPhone } from 'react-icons/fi';

const COLORS = {
  ocean: '#0369A1',
  sand: '#F5DEB3',
  coral: '#FF6B6B',
  white: '#FFFFFF',
  text: '#1E3A5F',
  textLight: '#5A7A9A',
  lightBlue: '#E0F2FE',
  deepOcean: '#024E7A',
};

const FONTS = {
  heading: "'Playfair Display', serif",
  body: "'Raleway', sans-serif",
};

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

const Section = ({ children, style }) => (
  <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={stagger} style={{ padding: '80px 20px', maxWidth: 1100, margin: '0 auto', ...style }}>
    {children}
  </motion.section>
);

const SectionTitle = ({ children, color = COLORS.ocean }) => (
  <motion.h2 variants={fadeUp} style={{ fontFamily: FONTS.heading, fontSize: '2.4rem', color, textAlign: 'center', marginBottom: 40 }}>{children}</motion.h2>
);

const loveStory = [
  { title: 'The Spark', desc: 'A surfing lesson on Maui brought two strangers together under the golden sun.' },
  { title: 'The Adventure', desc: 'From island hopping to midnight swims, every day became an adventure together.' },
  { title: 'The Question', desc: 'At sunset on their favorite beach, Lucas asked the question that changed everything.' },
];

const galleryGradients = [
  `linear-gradient(135deg, ${COLORS.ocean}, ${COLORS.coral})`,
  `linear-gradient(135deg, ${COLORS.sand}, ${COLORS.ocean})`,
  `linear-gradient(135deg, ${COLORS.coral}, ${COLORS.sand})`,
  `linear-gradient(135deg, ${COLORS.ocean}, ${COLORS.sand})`,
  `linear-gradient(135deg, ${COLORS.coral}, ${COLORS.ocean})`,
  `linear-gradient(135deg, ${COLORS.sand}, ${COLORS.coral})`,
];

const BeachWeddingTemplate = () => {
  const [form, setForm] = useState({ name: '', email: '', guests: '1', attending: 'yes', dietary: '' });

  return (
    <div style={{ fontFamily: FONTS.body, background: COLORS.white, color: COLORS.text, overflowX: 'hidden' }}>
      {/* Hero */}
      <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: `linear-gradient(160deg, ${COLORS.ocean}, ${COLORS.deepOcean} 50%, ${COLORS.sand})`, textAlign: 'center', padding: 40 }}>
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3, type: 'spring' }} style={{ fontSize: 48 }}><FiSun color={COLORS.sand} /></motion.div>
        <motion.h1 initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6 }} style={{ fontFamily: FONTS.heading, fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', color: COLORS.white, margin: '20px 0 10px' }}>Mia & Lucas</motion.h1>
        <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.9 }} style={{ fontFamily: FONTS.heading, fontSize: '1.3rem', color: COLORS.sand, fontStyle: 'italic' }}>Toes in the Sand</motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} style={{ display: 'flex', gap: 24, marginTop: 30, color: COLORS.sand }}>
          <span><FiCalendar style={{ marginRight: 6 }} />June 20, 2026</span>
          <span><FiMapPin style={{ marginRight: 6 }} />Kailua Beach, Hawaii</span>
        </motion.div>
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }} style={{ marginTop: 50, color: COLORS.sand }}><FiChevronDown size={28} /></motion.div>
      </motion.section>

      {/* Love Story */}
      <Section>
        <SectionTitle>Our Love Story</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24 }}>
          {loveStory.map((item, i) => (
            <motion.div key={i} variants={fadeUp} whileHover={{ y: -6 }} style={{ padding: 30, borderRadius: 16, background: COLORS.lightBlue, textAlign: 'center' }}>
              <FiHeart size={28} color={COLORS.coral} style={{ marginBottom: 12 }} />
              <h3 style={{ fontFamily: FONTS.heading, color: COLORS.ocean, marginBottom: 8 }}>{item.title}</h3>
              <p style={{ color: COLORS.textLight, lineHeight: 1.7, fontSize: '0.95rem' }}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Wedding Details */}
      <section style={{ background: `linear-gradient(135deg, ${COLORS.lightBlue}, ${COLORS.white})`, padding: '80px 20px' }}>
        <Section style={{ padding: 0 }}>
          <SectionTitle>Wedding Details</SectionTitle>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 30 }}>
            {[{ icon: FiSun, title: 'Ceremony', lines: ['Kailua Beach', 'Saturday, June 20 at 4:00 PM', 'Barefoot on the sand'] }, { icon: FiHeart, title: 'Reception', lines: ['Seaside Pavilion', 'Cocktails at 5:30 PM', 'Dinner & dancing under the stars'] }].map((d, i) => (
              <motion.div key={i} variants={fadeUp} style={{ background: COLORS.white, borderRadius: 16, padding: 36, textAlign: 'center', boxShadow: '0 8px 30px rgba(3,105,161,0.1)', borderTop: `4px solid ${COLORS.coral}` }}>
                <d.icon size={36} color={COLORS.ocean} />
                <h3 style={{ fontFamily: FONTS.heading, color: COLORS.ocean, margin: '14px 0 10px', fontSize: '1.4rem' }}>{d.title}</h3>
                {d.lines.map((l, j) => <p key={j} style={{ color: COLORS.textLight, margin: '4px 0', fontSize: '0.95rem' }}>{l}</p>)}
              </motion.div>
            ))}
          </div>
        </Section>
      </section>

      {/* Gallery */}
      <Section>
        <SectionTitle color={COLORS.coral}>Gallery</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
          {galleryGradients.map((g, i) => (
            <motion.div key={i} variants={fadeUp} whileHover={{ scale: 1.04 }} style={{ height: 200, borderRadius: 14, background: g, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FiCamera size={30} color={`${COLORS.white}88`} />
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Travel Info */}
      <section style={{ background: COLORS.lightBlue, padding: '80px 20px' }}>
        <Section style={{ padding: 0 }}>
          <SectionTitle>Travel Information</SectionTitle>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 24 }}>
            {[{ icon: FiNavigation, title: 'Getting There', desc: 'Fly into Honolulu International Airport (HNL). Kailua is a 30-minute drive.' }, { icon: FiMapPin, title: 'Local Transport', desc: 'Shuttle service provided from partner hotels. Rental cars recommended.' }, { icon: FiPhone, title: 'Need Help?', desc: 'Contact our wedding coordinator at aloha@miaandlucas.com' }].map((t, i) => (
              <motion.div key={i} variants={fadeUp} style={{ background: COLORS.white, borderRadius: 14, padding: 28, textAlign: 'center' }}>
                <t.icon size={28} color={COLORS.ocean} style={{ marginBottom: 10 }} />
                <h4 style={{ fontFamily: FONTS.heading, color: COLORS.ocean, margin: '0 0 8px' }}>{t.title}</h4>
                <p style={{ color: COLORS.textLight, fontSize: '0.9rem', lineHeight: 1.6 }}>{t.desc}</p>
              </motion.div>
            ))}
          </div>
        </Section>
      </section>

      {/* Accommodation */}
      <Section>
        <SectionTitle>Accommodation</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
          {[{ name: 'Kailua Beach Resort', price: '$189/night', desc: 'Oceanfront rooms with group discount code MIALUCAS26' }, { name: 'Paradise Inn', price: '$129/night', desc: 'Charming boutique hotel, 5-minute walk to ceremony' }, { name: 'Seaside Villas', price: '$249/night', desc: 'Private villas perfect for families, steps from the beach' }].map((h, i) => (
            <motion.div key={i} variants={fadeUp} whileHover={{ y: -4 }} style={{ padding: 28, borderRadius: 14, border: `2px solid ${COLORS.ocean}22`, background: COLORS.white }}>
              <FiHome size={24} color={COLORS.coral} />
              <h4 style={{ fontFamily: FONTS.heading, color: COLORS.ocean, margin: '10px 0 4px' }}>{h.name}</h4>
              <p style={{ color: COLORS.coral, fontWeight: 600, margin: '0 0 8px' }}>{h.price}</p>
              <p style={{ color: COLORS.textLight, fontSize: '0.9rem', lineHeight: 1.6 }}>{h.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* RSVP */}
      <section style={{ background: `linear-gradient(135deg, ${COLORS.ocean}, ${COLORS.deepOcean})`, padding: '80px 20px' }}>
        <Section style={{ padding: 0 }}>
          <SectionTitle color={COLORS.sand}>RSVP</SectionTitle>
          <motion.form variants={fadeUp} onSubmit={e => e.preventDefault()} style={{ maxWidth: 480, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[{ icon: FiUser, name: 'name', placeholder: 'Full Name', type: 'text' }, { icon: FiMail, name: 'email', placeholder: 'Email', type: 'email' }].map((f, i) => (
              <div key={i} style={{ position: 'relative' }}>
                <f.icon style={{ position: 'absolute', left: 14, top: 14, color: COLORS.ocean }} />
                <input type={f.type} placeholder={f.placeholder} value={form[f.name]} onChange={e => setForm({ ...form, [f.name]: e.target.value })} style={{ width: '100%', padding: '12px 12px 12px 40px', borderRadius: 10, border: 'none', fontFamily: FONTS.body, fontSize: '1rem', boxSizing: 'border-box' }} />
              </div>
            ))}
            <select value={form.attending} onChange={e => setForm({ ...form, attending: e.target.value })} style={{ padding: 12, borderRadius: 10, border: 'none', fontFamily: FONTS.body, fontSize: '1rem' }}>
              <option value="yes">Count me in!</option>
              <option value="no">Sorry, can't make it</option>
            </select>
            <textarea placeholder="Dietary restrictions or notes..." value={form.dietary} onChange={e => setForm({ ...form, dietary: e.target.value })} rows={3} style={{ padding: 12, borderRadius: 10, border: 'none', fontFamily: FONTS.body, fontSize: '1rem', resize: 'vertical' }} />
            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} style={{ padding: '14px 32px', background: COLORS.coral, color: COLORS.white, border: 'none', borderRadius: 10, fontFamily: FONTS.heading, fontSize: '1.1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <FiSend /> Send RSVP
            </motion.button>
          </motion.form>
        </Section>
      </section>

      {/* Footer */}
      <footer style={{ background: COLORS.deepOcean, color: COLORS.sand, textAlign: 'center', padding: '40px 20px' }}>
        <FiHeart size={24} style={{ marginBottom: 12 }} />
        <p style={{ fontFamily: FONTS.heading, fontSize: '1.4rem', margin: '0 0 8px' }}>Mia & Lucas</p>
        <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>June 20, 2026 &middot; Kailua Beach, Hawaii</p>
        <p style={{ fontSize: '0.8rem', opacity: 0.5, marginTop: 20 }}>&copy; 2026 All rights reserved</p>
      </footer>
    </div>
  );
};

export default BeachWeddingTemplate;
