import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiAlertCircle, FiHeart, FiGlobe, FiUsers, FiMapPin, FiCalendar, FiSend, FiArrowRight, FiShield, FiDroplet, FiHome, FiStar } from 'react-icons/fi';

const colors = { red: '#DC2626', navy: '#1E3A5F', white: '#FFFFFF', warm: '#FEF3C7', text: '#444', muted: '#777', dark: '#0F1D2F' };
const fonts = { heading: "'Montserrat', sans-serif", body: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

const campaigns = [
  { title: 'Syria Relief Fund', desc: 'Providing emergency shelter, food, and medical aid to displaced families across conflict zones.', raised: '$2.4M', goal: '$5M', gradient: 'linear-gradient(135deg, #DC2626, #1E3A5F)', urgency: 'Critical' },
  { title: 'East Africa Drought', desc: 'Delivering clean water and food supplies to communities facing severe drought and famine.', raised: '$1.8M', goal: '$3M', gradient: 'linear-gradient(135deg, #1E3A5F, #DC2626)', urgency: 'Urgent' },
  { title: 'Earthquake Response', desc: 'Rapid deployment of rescue teams and rebuilding infrastructure in earthquake-affected regions.', raised: '$3.1M', goal: '$4M', gradient: 'linear-gradient(135deg, #DC2626, #0F1D2F)', urgency: 'Active' },
];

const fieldStories = [
  { name: 'Dr. Amara in South Sudan', text: 'Our mobile clinic treated 200 patients in a single week, many of whom had never seen a doctor in their lives.', location: 'South Sudan' },
  { name: 'Rebuilding After the Storm', text: 'Within 72 hours of the cyclone, our team had set up temporary shelters for 1,500 displaced families.', location: 'Bangladesh' },
  { name: 'Water for Aleppo', text: 'Restoring the water treatment plant gave 50,000 people access to clean drinking water for the first time in two years.', location: 'Syria' },
];

const partners = [
  { name: 'Red Cross', initials: 'RC' },
  { name: 'UNICEF', initials: 'UF' },
  { name: 'WHO', initials: 'WH' },
  { name: 'Doctors Without Borders', initials: 'DW' },
  { name: 'UNHCR', initials: 'UN' },
];

export default function HumanitarianTemplate() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  return (
    <div style={{ fontFamily: fonts.body, color: colors.text, background: colors.white }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', background: `linear-gradient(135deg, ${colors.dark} 0%, ${colors.navy} 100%)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 20px', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 50%, rgba(220,38,38,0.1) 0%, transparent 60%)' }} />
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={{ position: 'relative', zIndex: 1, maxWidth: 750 }}>
          <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: `${colors.red}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}><FiShield size={28} style={{ color: colors.red }} /></div>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(36px, 7vw, 64px)', color: '#fff', fontWeight: 800, lineHeight: 1.1, marginBottom: '16px' }}>Global Relief</h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '20px', fontWeight: 600, fontFamily: fonts.heading, marginBottom: '12px' }}>Where Help Is Needed Most</p>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '17px', lineHeight: 1.7, marginBottom: '40px' }}>Delivering life-saving aid to communities in crisis. Fast. Effective. Compassionate.</p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 40px', borderRadius: '50px', background: colors.red, color: '#fff', fontFamily: fonts.body, fontSize: '15px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>Donate Now</motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 40px', borderRadius: '50px', background: 'transparent', border: '2px solid rgba(255,255,255,0.3)', color: '#fff', fontFamily: fonts.body, fontSize: '15px', fontWeight: 700, cursor: 'pointer' }}>Our Mission</motion.button>
          </div>
        </motion.div>
      </section>

      {/* Mission */}
      <section style={{ padding: '100px 20px', maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span style={{ color: colors.red, fontSize: '13px', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: 600 }}>Our Mission</span>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '36px', fontWeight: 800, color: colors.dark, margin: '12px 0 24px' }}>Saving Lives, Restoring Hope</h2>
          <p style={{ color: colors.muted, lineHeight: 1.9, fontSize: '16px' }}>Global Relief responds to humanitarian crises worldwide with speed and compassion. From natural disasters to conflict zones, we deliver essential supplies, medical care, and long-term rebuilding support. For over 20 years, we have been on the ground where help is needed most, reaching millions of people across 60 countries.</p>
        </motion.div>
      </section>

      {/* Active Campaigns */}
      <section style={{ padding: '100px 20px', background: colors.warm }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Active Campaigns</h2>
            <p style={{ color: colors.muted, marginTop: '12px' }}>Crises that need your support right now.</p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {campaigns.map((c, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -8 }} style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', background: '#fff' }}>
                <div style={{ height: '180px', background: c.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                  <FiAlertCircle size={40} style={{ color: 'rgba(255,255,255,0.2)' }} />
                  <span style={{ position: 'absolute', top: '16px', right: '16px', padding: '4px 14px', borderRadius: '20px', background: 'rgba(255,255,255,0.2)', color: '#fff', fontSize: '12px', fontWeight: 700 }}>{c.urgency}</span>
                </div>
                <div style={{ padding: '24px' }}>
                  <h3 style={{ fontFamily: fonts.heading, fontSize: '20px', fontWeight: 700, color: colors.dark, marginBottom: '10px' }}>{c.title}</h3>
                  <p style={{ color: colors.muted, fontSize: '14px', lineHeight: 1.7, marginBottom: '16px' }}>{c.desc}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '10px' }}>
                    <span style={{ color: colors.red, fontWeight: 700 }}>Raised: {c.raised}</span>
                    <span style={{ color: colors.muted }}>Goal: {c.goal}</span>
                  </div>
                  <div style={{ height: '6px', borderRadius: '3px', background: '#eee' }}>
                    <div style={{ height: '100%', borderRadius: '3px', background: colors.red, width: '60%' }} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Map Section */}
      <section style={{ padding: '100px 20px', background: '#fff', textAlign: 'center' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ maxWidth: 900, margin: '0 auto' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark, marginBottom: '20px' }}>Our Global Reach</h2>
          <p style={{ color: colors.muted, lineHeight: 1.8, marginBottom: '40px' }}>Active in over 60 countries, our teams are positioned to respond within 48 hours of any major crisis.</p>
          <div style={{ height: '300px', borderRadius: '20px', background: `linear-gradient(135deg, ${colors.navy}, ${colors.dark})`, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <FiGlobe size={80} style={{ color: 'rgba(255,255,255,0.1)' }} />
            <div style={{ position: 'absolute', display: 'flex', gap: '40px' }}>
              {[{ label: 'Africa', count: '22' }, { label: 'Asia', count: '18' }, { label: 'Americas', count: '12' }, { label: 'Europe', count: '8' }].map((r, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: fonts.heading, fontSize: '28px', fontWeight: 800, color: '#fff' }}>{r.count}</div>
                  <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '12px' }}>{r.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <section style={{ padding: '60px 20px', background: colors.red }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', textAlign: 'center' }}>
          {[{ num: '60+', label: 'Countries' }, { num: '15M+', label: 'People Helped' }, { num: '12,000+', label: 'Volunteers' }, { num: '22', label: 'Years of Service' }].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <div style={{ fontFamily: fonts.heading, fontSize: '40px', fontWeight: 800, color: '#fff' }}>{s.num}</div>
              <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stories from the Field */}
      <section style={{ padding: '100px 20px', maxWidth: 1100, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Stories from the Field</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {fieldStories.map((s, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -6 }} style={{ padding: '32px', borderRadius: '16px', background: colors.warm, boxShadow: '0 4px 20px rgba(0,0,0,0.05)', borderTop: `4px solid ${colors.red}` }}>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '18px', fontWeight: 700, color: colors.dark, marginBottom: '12px' }}>{s.name}</h3>
              <p style={{ color: colors.muted, fontSize: '14px', lineHeight: 1.8, marginBottom: '16px' }}>{s.text}</p>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: colors.navy, fontSize: '13px', fontWeight: 600 }}><FiMapPin size={12} /> {s.location}</span>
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
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ width: '90px', height: '90px', borderRadius: '50%', background: `linear-gradient(135deg, ${colors.navy}, ${colors.red})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonts.heading, fontSize: '20px', fontWeight: 800, color: '#fff' }}>{p.initials}</motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Urgent Donate CTA */}
      <section style={{ padding: '80px 20px', background: `linear-gradient(135deg, ${colors.dark}, ${colors.red})`, textAlign: 'center' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ maxWidth: 650, margin: '0 auto' }}>
          <FiAlertCircle size={44} style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '20px' }} />
          <h2 style={{ fontFamily: fonts.heading, fontSize: '36px', fontWeight: 800, color: '#fff', marginBottom: '16px' }}>Lives Are at Stake Right Now</h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '32px', lineHeight: 1.7, fontSize: '16px' }}>Every minute counts in a crisis. Your urgent donation provides food, water, shelter, and medical care to those who need it most.</p>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '20px 60px', borderRadius: '50px', background: '#fff', color: colors.red, fontFamily: fonts.body, fontSize: '17px', fontWeight: 800, border: 'none', cursor: 'pointer' }}>Donate Urgently</motion.button>
        </motion.div>
      </section>

      {/* Contact */}
      <section style={{ padding: '100px 20px', background: colors.warm }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Contact Us</h2>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ padding: '14px', borderRadius: '10px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px' }} />
            <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ padding: '14px', borderRadius: '10px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px' }} />
            <textarea placeholder="Your message..." rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ padding: '14px', borderRadius: '10px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px', resize: 'vertical' }} />
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ padding: '16px', borderRadius: '10px', background: colors.navy, color: '#fff', fontFamily: fonts.body, fontSize: '15px', fontWeight: 700, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}><FiSend size={16} /> Send Message</motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', background: colors.dark, textAlign: 'center' }}>
        <div style={{ fontFamily: fonts.heading, fontSize: '24px', fontWeight: 800, color: '#fff', marginBottom: '12px' }}>Global Relief</div>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px', marginBottom: '8px' }}>Where help is needed most, we are there.</p>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px' }}>&copy; 2025 Global Relief Humanitarian Organization. All rights reserved.</p>
      </footer>
    </div>
  );
}
