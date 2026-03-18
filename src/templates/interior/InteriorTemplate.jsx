import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiHome, FiLayers, FiDroplet, FiGrid, FiStar, FiMapPin, FiPhone, FiMail, FiAward, FiArrowRight, FiSend, FiInstagram, FiLinkedin } from 'react-icons/fi';

const colors = { beige: '#D4C5A9', charcoal: '#2C2C2C', sage: '#9CAF88', blush: '#E8C4B8', ivory: '#FFFFF0', muted: '#888', light: '#f5f3ef' };
const fonts = { heading: "'Playfair Display', serif", body: "'Raleway', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } };

const projectsList = [
  { name: 'Coastal Living Room', style: 'Modern', type: 'Residential', gradient: `linear-gradient(135deg, ${colors.sage}, ${colors.beige})` },
  { name: 'SoHo Loft', style: 'Industrial', type: 'Residential', gradient: `linear-gradient(135deg, ${colors.charcoal}, ${colors.beige}80)` },
  { name: 'Zen Master Suite', style: 'Minimalist', type: 'Residential', gradient: `linear-gradient(135deg, ${colors.blush}, ${colors.sage})` },
  { name: 'Boutique Hotel Lobby', style: 'Contemporary', type: 'Commercial', gradient: `linear-gradient(135deg, ${colors.beige}, ${colors.charcoal})` },
  { name: 'Bohemian Studio', style: 'Bohemian', type: 'Residential', gradient: `linear-gradient(135deg, ${colors.blush}, ${colors.beige})` },
  { name: 'Executive Office', style: 'Modern', type: 'Commercial', gradient: `linear-gradient(135deg, ${colors.charcoal}, ${colors.sage}80)` },
];

const designServices = [
  { icon: <FiHome />, title: 'Full Design', desc: 'Comprehensive design from concept to completion for any space.' },
  { icon: <FiDroplet />, title: 'Color Consultation', desc: 'Expert color palette selection for cohesive, mood-setting spaces.' },
  { icon: <FiGrid />, title: 'Space Planning', desc: 'Optimized layouts that maximize flow and functionality.' },
  { icon: <FiLayers />, title: 'Furniture Selection', desc: 'Curated pieces that blend comfort, style, and quality.' },
  { icon: <FiAward />, title: 'Staging', desc: 'Property staging for real estate that sells faster and higher.' },
  { icon: <FiStar />, title: 'Consultation', desc: 'One-on-one design sessions for guidance and inspiration.' },
];

const processSteps = [
  { num: '01', title: 'Discovery', desc: 'Understanding your lifestyle, taste, and vision for the space.' },
  { num: '02', title: 'Concept', desc: 'Mood boards, color palettes, and initial design direction.' },
  { num: '03', title: 'Design', desc: 'Detailed plans, 3D renders, and material specifications.' },
  { num: '04', title: 'Install', desc: 'Seamless execution bringing the design to life.' },
];

const styles = [
  { name: 'Modern', swatch: '#2C2C2C', desc: 'Clean lines, open spaces, contemporary furnishings' },
  { name: 'Minimalist', swatch: '#E8E4E1', desc: 'Less is more, neutral palettes, purposeful design' },
  { name: 'Bohemian', swatch: '#D4C5A9', desc: 'Eclectic, textured, globally-inspired warmth' },
  { name: 'Scandinavian', swatch: '#F5F0EB', desc: 'Light, airy, functional beauty with organic elements' },
  { name: 'Industrial', swatch: '#666', desc: 'Raw materials, exposed elements, urban character' },
  { name: 'Contemporary', swatch: '#9CAF88', desc: 'Current trends blended with timeless foundations' },
];

const testimonials = [
  { name: 'Jennifer & Michael P.', text: 'Our home feels completely transformed. The design perfectly captures our personality while being incredibly functional.', rating: 5 },
  { name: 'Luxe Hotel Group', text: 'Maison Studio elevated our hotel lobby into a destination. Guests constantly compliment the design.', rating: 5 },
  { name: 'Sarah L.', text: 'The consultation alone was worth it. Such thoughtful, personalized advice. We love every single detail.', rating: 5 },
];

const press = ['Architectural Digest', 'Elle Decor', 'House Beautiful', 'Dwell', 'Veranda'];

export default function InteriorTemplate() {
  const [form, setForm] = useState({ name: '', email: '', type: '', message: '' });

  return (
    <div style={{ fontFamily: fonts.body, color: colors.charcoal, background: colors.ivory }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', background: colors.charcoal, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 20px', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 50%, ${colors.beige}10 0%, transparent 60%)` }} />
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5 }} style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ color: colors.beige, fontSize: '13px', letterSpacing: '6px', textTransform: 'uppercase', marginBottom: '32px' }}>Interior Design Studio</div>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(44px, 8vw, 84px)', color: colors.ivory, fontWeight: 700, lineHeight: 1.1, marginBottom: '16px' }}>Maison Studio</h1>
          <div style={{ width: '60px', height: '1px', background: colors.beige, margin: '0 auto 24px' }} />
          <p style={{ color: `${colors.ivory}80`, fontSize: '18px', fontFamily: fonts.heading, fontStyle: 'italic', maxWidth: '500px', margin: '0 auto 40px' }}>Designing Spaces That Inspire</p>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 48px', background: 'transparent', border: `2px solid ${colors.beige}`, color: colors.beige, fontFamily: fonts.body, fontSize: '13px', fontWeight: 600, letterSpacing: '3px', textTransform: 'uppercase', cursor: 'pointer' }}>View Portfolio</motion.button>
        </motion.div>
      </section>

      {/* About */}
      <section style={{ padding: '100px 20px', maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span style={{ color: colors.sage, fontSize: '13px', letterSpacing: '4px', textTransform: 'uppercase' }}>Our Philosophy</span>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '38px', color: colors.charcoal, margin: '16px 0 24px' }}>Where Beauty Meets Function</h2>
          <p style={{ color: colors.muted, lineHeight: 2, fontSize: '16px' }}>At Maison Studio, we believe your space should tell your story. Led by award-winning designer Claire Beaumont, our team crafts interiors that are as beautiful as they are livable. We blend timeless elegance with modern comfort, creating spaces you never want to leave.</p>
        </motion.div>
      </section>

      {/* Portfolio */}
      <section style={{ padding: '100px 20px', background: colors.light }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.charcoal }}>Portfolio</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '24px' }}>
            {projectsList.map((p, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -8 }} style={{ borderRadius: '4px', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', cursor: 'pointer' }}>
                <div style={{ height: '260px', background: p.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FiHome size={36} style={{ color: 'rgba(255,255,255,0.15)' }} />
                </div>
                <div style={{ padding: '24px', background: '#fff' }}>
                  <h3 style={{ fontFamily: fonts.heading, fontSize: '20px', color: colors.charcoal, marginBottom: '8px' }}>{p.name}</h3>
                  <div style={{ display: 'flex', gap: '12px', fontSize: '13px' }}>
                    <span style={{ color: colors.sage, fontWeight: 600 }}>{p.style}</span>
                    <span style={{ color: colors.muted }}>{p.type}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section style={{ padding: '100px 20px', maxWidth: 1200, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.charcoal }}>Services</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
          {designServices.map((s, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -6 }} style={{ padding: '32px', borderRadius: '4px', background: '#fff', boxShadow: '0 4px 20px rgba(0,0,0,0.04)', borderBottom: `3px solid ${colors.beige}` }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '4px', background: `${colors.sage}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: colors.sage, fontSize: '22px', marginBottom: '16px' }}>{s.icon}</div>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '20px', color: colors.charcoal, marginBottom: '8px' }}>{s.title}</h3>
              <p style={{ color: colors.muted, fontSize: '14px', lineHeight: 1.7 }}>{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section style={{ padding: '100px 20px', background: colors.charcoal }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.ivory }}>Our Process</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '32px' }}>
            {processSteps.map((step, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: fonts.heading, fontSize: '48px', color: `${colors.beige}30`, fontWeight: 700, marginBottom: '16px' }}>{step.num}</div>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '22px', color: colors.ivory, marginBottom: '10px' }}>{step.title}</h3>
                <p style={{ color: `${colors.ivory}60`, fontSize: '14px', lineHeight: 1.7 }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Styles */}
      <section style={{ padding: '100px 20px', maxWidth: 1000, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.charcoal }}>Our Design Styles</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
          {styles.map((s, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ x: 5 }} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '24px', borderRadius: '4px', background: '#fff', boxShadow: '0 2px 12px rgba(0,0,0,0.04)', cursor: 'pointer' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: s.swatch, flexShrink: 0, border: '2px solid #eee' }} />
              <div><h3 style={{ fontFamily: fonts.heading, fontSize: '18px', color: colors.charcoal, marginBottom: '4px' }}>{s.name}</h3><p style={{ color: colors.muted, fontSize: '13px' }}>{s.desc}</p></div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Press */}
      <section style={{ padding: '60px 20px', background: colors.light }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <span style={{ fontSize: '12px', letterSpacing: '4px', textTransform: 'uppercase', color: colors.muted }}>Featured In</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '32px', marginTop: '28px' }}>
            {press.map((p, i) => <span key={i} style={{ fontFamily: fonts.heading, fontSize: '20px', fontStyle: 'italic', color: `${colors.charcoal}30` }}>{p}</span>)}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '100px 20px', maxWidth: 1100, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.charcoal }}>Client Reviews</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {testimonials.map((t, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ padding: '32px', background: '#fff', borderRadius: '4px', borderTop: `3px solid ${colors.sage}`, boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>
              <div style={{ display: 'flex', gap: '4px', marginBottom: '12px' }}>{[...Array(t.rating)].map((_, j) => <FiStar key={j} size={14} style={{ color: colors.beige, fill: colors.beige }} />)}</div>
              <p style={{ color: colors.charcoal, lineHeight: 1.8, fontStyle: 'italic', marginBottom: '16px' }}>"{t.text}"</p>
              <div style={{ fontFamily: fonts.heading, fontWeight: 600, color: colors.charcoal }}>{t.name}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section style={{ padding: '100px 20px', background: colors.light }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.charcoal }}>Start Your Project</h2>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ padding: '16px', border: 'none', borderBottom: `2px solid ${colors.beige}`, background: 'transparent', fontFamily: fonts.body, fontSize: '14px' }} />
            <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ padding: '16px', border: 'none', borderBottom: `2px solid ${colors.beige}`, background: 'transparent', fontFamily: fonts.body, fontSize: '14px' }} />
            <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} style={{ padding: '16px', border: 'none', borderBottom: `2px solid ${colors.beige}`, background: 'transparent', fontFamily: fonts.body, fontSize: '14px' }}>
              <option value="">Project Type</option>
              <option>Full Interior Design</option>
              <option>Consultation</option>
              <option>Space Planning</option>
              <option>Staging</option>
            </select>
            <textarea placeholder="Tell us about your space and vision..." rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ padding: '16px', border: 'none', borderBottom: `2px solid ${colors.beige}`, background: 'transparent', fontFamily: fonts.body, fontSize: '14px', resize: 'vertical' }} />
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ padding: '16px', background: colors.charcoal, color: colors.ivory, fontFamily: fonts.body, fontSize: '13px', fontWeight: 600, letterSpacing: '3px', textTransform: 'uppercase', border: 'none', cursor: 'pointer', marginTop: '8px' }}>Submit Inquiry</motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', background: colors.charcoal, textAlign: 'center' }}>
        <div style={{ fontFamily: fonts.heading, fontSize: '28px', color: colors.ivory, marginBottom: '12px' }}>Maison Studio</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '12px' }}>{[FiInstagram, FiLinkedin].map((Icon, i) => <Icon key={i} size={16} style={{ color: `${colors.ivory}40`, cursor: 'pointer' }} />)}</div>
        <p style={{ color: `${colors.ivory}30`, fontSize: '13px' }}>© 2024 Maison Studio. All rights reserved.</p>
      </footer>
    </div>
  );
}
