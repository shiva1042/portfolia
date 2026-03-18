import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiDroplet, FiSun, FiFeather, FiWind, FiGlobe, FiUsers, FiHeart, FiCalendar, FiMapPin, FiMail, FiSend, FiArrowRight, FiAward } from 'react-icons/fi';

const colors = { forest: '#1B4332', sky: '#0EA5E9', earth: '#8B6914', white: '#FFFFFF', cream: '#F0FDF4', text: '#444', muted: '#777', dark: '#0F2419' };
const fonts = { heading: "'Montserrat', sans-serif", body: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

const programs = [
  { icon: <FiDroplet />, title: 'Ocean Cleanup', desc: 'Removing plastic waste from coastlines and waterways across 20 countries.', color: colors.sky },
  { icon: <FiSun />, title: 'Reforestation', desc: 'Planting native trees to restore ecosystems and fight climate change.', color: colors.forest },
  { icon: <FiFeather />, title: 'Wildlife Protection', desc: 'Safeguarding endangered species and their natural habitats worldwide.', color: colors.earth },
  { icon: <FiWind />, title: 'Climate Action', desc: 'Advocating for renewable energy policies and carbon reduction strategies.', color: colors.sky },
];

const gallery = [
  { title: 'Amazon Reforestation', gradient: 'linear-gradient(135deg, #1B4332, #0EA5E9)' },
  { title: 'Coral Reef Restoration', gradient: 'linear-gradient(135deg, #0EA5E9, #8B6914)' },
  { title: 'Wildlife Sanctuary', gradient: 'linear-gradient(135deg, #8B6914, #1B4332)' },
  { title: 'Beach Cleanup Drive', gradient: 'linear-gradient(135deg, #0EA5E9, #1B4332)' },
  { title: 'Solar Energy Project', gradient: 'linear-gradient(135deg, #1B4332, #8B6914)' },
  { title: 'Wetland Conservation', gradient: 'linear-gradient(135deg, #8B6914, #0EA5E9)' },
];

const partners = [
  { name: 'United Nations', initials: 'UN' },
  { name: 'Green Alliance', initials: 'GA' },
  { name: 'Ocean Trust', initials: 'OT' },
  { name: 'Wildlife Fund', initials: 'WF' },
  { name: 'Earth Corp', initials: 'EC' },
];

export default function EnvironmentalTemplate() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  return (
    <div style={{ fontFamily: fonts.body, color: colors.text, background: colors.cream }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', background: `linear-gradient(135deg, ${colors.dark} 0%, ${colors.forest} 50%, ${colors.sky}33 100%)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 20px', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 30% 60%, rgba(14,165,233,0.1) 0%, transparent 50%)' }} />
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={{ position: 'relative', zIndex: 1, maxWidth: 750 }}>
          <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: `${colors.sky}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}><FiGlobe size={28} style={{ color: colors.sky }} /></div>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(36px, 7vw, 64px)', color: '#fff', fontWeight: 800, lineHeight: 1.1, marginBottom: '16px' }}>EcoWatch</h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '20px', fontWeight: 600, fontFamily: fonts.heading, marginBottom: '12px' }}>Protecting Our Planet</p>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '17px', lineHeight: 1.7, marginBottom: '40px' }}>Dedicated to preserving ecosystems, protecting wildlife, and building a sustainable future for generations to come.</p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 40px', borderRadius: '50px', background: colors.sky, color: '#fff', fontFamily: fonts.body, fontSize: '15px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>Get Involved</motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 40px', borderRadius: '50px', background: 'transparent', border: '2px solid rgba(255,255,255,0.3)', color: '#fff', fontFamily: fonts.body, fontSize: '15px', fontWeight: 700, cursor: 'pointer' }}>Our Mission</motion.button>
          </div>
        </motion.div>
      </section>

      {/* About / Mission */}
      <section style={{ padding: '100px 20px', maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span style={{ color: colors.forest, fontSize: '13px', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: 600 }}>Our Mission</span>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '36px', fontWeight: 800, color: colors.dark, margin: '12px 0 24px' }}>Guardians of the Natural World</h2>
          <p style={{ color: colors.muted, lineHeight: 1.9, fontSize: '16px' }}>EcoWatch unites scientists, activists, and communities to tackle the planet's most urgent environmental challenges. From ocean conservation to reforestation, we implement evidence-based solutions that create measurable impact. Our work spans 40 countries, driven by the belief that a thriving planet is everyone's responsibility.</p>
        </motion.div>
      </section>

      {/* Programs */}
      <section style={{ padding: '100px 20px', background: '#fff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Our Programs</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '24px' }}>
            {programs.map((p, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -8 }} style={{ padding: '36px', borderRadius: '16px', background: colors.cream, boxShadow: '0 4px 20px rgba(0,0,0,0.05)', borderTop: `4px solid ${p.color}` }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '14px', background: `${p.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: p.color, fontSize: '24px', marginBottom: '20px' }}>{p.icon}</div>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '20px', fontWeight: 700, color: colors.dark, marginBottom: '10px' }}>{p.title}</h3>
                <p style={{ color: colors.muted, fontSize: '14px', lineHeight: 1.7 }}>{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section style={{ padding: '60px 20px', background: colors.forest }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', textAlign: 'center' }}>
          {[{ num: '2M+', label: 'Trees Planted' }, { num: '500K lbs', label: 'Ocean Plastic Removed' }, { num: '120+', label: 'Species Protected' }, { num: '40', label: 'Countries Active' }].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <div style={{ fontFamily: fonts.heading, fontSize: '40px', fontWeight: 800, color: '#fff' }}>{s.num}</div>
              <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section style={{ padding: '100px 20px', maxWidth: 1100, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Our Work in Action</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {gallery.map((g, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ scale: 1.03 }} style={{ height: '220px', borderRadius: '16px', background: g.gradient, display: 'flex', alignItems: 'flex-end', padding: '24px', cursor: 'pointer', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.5), transparent)' }} />
              <span style={{ position: 'relative', color: '#fff', fontFamily: fonts.heading, fontSize: '16px', fontWeight: 700 }}>{g.title}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Partners */}
      <section style={{ padding: '80px 20px', background: '#fff' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '50px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '36px', fontWeight: 800, color: colors.dark }}>Our Partners</h2>
          </motion.div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', flexWrap: 'wrap' }}>
            {partners.map((p, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ width: '100px', height: '100px', borderRadius: '50%', background: `linear-gradient(135deg, ${colors.forest}, ${colors.sky})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonts.heading, fontSize: '22px', fontWeight: 800, color: '#fff' }}>{p.initials}</motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Get Involved */}
      <section style={{ padding: '100px 20px', background: `linear-gradient(135deg, ${colors.dark}, ${colors.forest})` }}>
        <div style={{ maxWidth: 800, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
          {[{ icon: <FiUsers size={32} />, title: 'Volunteer', desc: 'Join our global network of volunteers making a hands-on difference in conservation efforts.', btn: 'Sign Up' },
            { icon: <FiHeart size={32} />, title: 'Donate', desc: 'Your contribution funds critical programs that protect and restore our planet\'s ecosystems.', btn: 'Donate Now' }].map((c, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ padding: '48px', borderRadius: '20px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', textAlign: 'center' }}>
              <div style={{ color: colors.sky, marginBottom: '20px' }}>{c.icon}</div>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '24px', fontWeight: 700, color: '#fff', marginBottom: '12px' }}>{c.title}</h3>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '14px', lineHeight: 1.7, marginBottom: '28px' }}>{c.desc}</p>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '14px 36px', borderRadius: '50px', background: colors.sky, color: '#fff', fontFamily: fonts.body, fontSize: '14px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>{c.btn}</motion.button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section style={{ padding: '100px 20px', background: colors.cream }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Contact Us</h2>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ padding: '14px', borderRadius: '10px', border: '1px solid #d1d5db', fontFamily: fonts.body, fontSize: '14px' }} />
            <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ padding: '14px', borderRadius: '10px', border: '1px solid #d1d5db', fontFamily: fonts.body, fontSize: '14px' }} />
            <textarea placeholder="Your message..." rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ padding: '14px', borderRadius: '10px', border: '1px solid #d1d5db', fontFamily: fonts.body, fontSize: '14px', resize: 'vertical' }} />
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ padding: '16px', borderRadius: '10px', background: colors.forest, color: '#fff', fontFamily: fonts.body, fontSize: '15px', fontWeight: 700, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}><FiSend size={16} /> Send Message</motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', background: colors.dark, textAlign: 'center' }}>
        <div style={{ fontFamily: fonts.heading, fontSize: '24px', fontWeight: 800, color: '#fff', marginBottom: '12px' }}>EcoWatch</div>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px', marginBottom: '8px' }}>Protecting our planet, one initiative at a time.</p>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px' }}>&copy; 2025 EcoWatch Environmental Organization. All rights reserved.</p>
      </footer>
    </div>
  );
}
