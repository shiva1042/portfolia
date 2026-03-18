import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiShield, FiUsers, FiAward, FiBriefcase, FiHome, FiHeart, FiGlobe, FiMapPin, FiPhone, FiMail, FiClock, FiStar, FiCheck, FiArrowRight, FiSend } from 'react-icons/fi';

const colors = { navy: '#0D1B2A', gold: '#B8860B', cream: '#FAF3E0', charcoal: '#333', muted: '#777', lightGold: '#f5ecd7' };
const fonts = { heading: "'Playfair Display', serif", body: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

const practiceAreas = [
  { icon: <FiBriefcase />, title: 'Corporate Law', desc: 'Mergers, acquisitions, compliance, and corporate governance.' },
  { icon: <FiShield />, title: 'Criminal Defense', desc: 'Aggressive defense for federal, state, and white-collar crimes.' },
  { icon: <FiHeart />, title: 'Family Law', desc: 'Divorce, custody, adoption, and prenuptial agreements.' },
  { icon: <FiGlobe />, title: 'Immigration', desc: 'Visas, green cards, naturalization, and deportation defense.' },
  { icon: <FiHome />, title: 'Real Estate', desc: 'Property transactions, disputes, zoning, and development.' },
  { icon: <FiUsers />, title: 'Personal Injury', desc: 'Auto accidents, medical malpractice, and wrongful death.' },
];

const attorneys = [
  { name: 'James Harrison', title: 'Managing Partner', specialty: 'Corporate Law', initials: 'JH' },
  { name: 'Victoria Wells', title: 'Senior Partner', specialty: 'Criminal Defense', initials: 'VW' },
  { name: 'Marcus Chen', title: 'Partner', specialty: 'Immigration Law', initials: 'MC' },
  { name: 'Sarah Blackwood', title: 'Partner', specialty: 'Family Law', initials: 'SB' },
];

const caseResults = [
  { amount: '$12.5M', type: 'Settlement', desc: 'Medical malpractice resulting in permanent disability' },
  { amount: '$8.2M', type: 'Verdict', desc: 'Corporate fraud and securities violation case' },
  { amount: '$5.7M', type: 'Settlement', desc: 'Construction accident workplace injury claim' },
  { amount: '$3.4M', type: 'Verdict', desc: 'Wrongful termination and discrimination lawsuit' },
  { amount: 'Acquitted', type: 'Defense', desc: 'Federal white-collar crime charges dismissed' },
  { amount: '$15M', type: 'Settlement', desc: 'Class action product liability case' },
];

const testimonials = [
  { name: 'Richard K.', text: 'Harrison & Associates secured a settlement that changed my family\'s life. Their dedication is unmatched.', rating: 5 },
  { name: 'Elena M.', text: 'Professional, thorough, and genuinely caring. They fought for me when I needed it most.', rating: 5 },
  { name: 'Corporate Client', text: 'Their corporate team has been our trusted advisors for over a decade. Exceptional counsel.', rating: 5 },
];

const processSteps = [
  { num: '01', title: 'Free Consultation', desc: 'We listen to your case and provide an honest assessment.' },
  { num: '02', title: 'Case Evaluation', desc: 'Our team conducts thorough research and builds strategy.' },
  { num: '03', title: 'Legal Strategy', desc: 'We develop a tailored plan to achieve the best outcome.' },
  { num: '04', title: 'Resolution', desc: 'We fight relentlessly for justice through negotiation or trial.' },
];

export default function LawyerTemplate() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', area: '', message: '' });

  return (
    <div style={{ fontFamily: fonts.body, color: colors.charcoal, background: '#fff' }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', background: `linear-gradient(135deg, ${colors.navy} 0%, #1a2f45 100%)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 20px', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 40%, rgba(184,134,11,0.08) 0%, transparent 60%)' }} />
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={{ position: 'relative', zIndex: 1, maxWidth: '800px' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '50%', border: `2px solid ${colors.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}><FiShield size={28} style={{ color: colors.gold }} /></div>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(40px, 7vw, 72px)', color: colors.cream, fontWeight: 700, lineHeight: 1.1, marginBottom: '16px' }}>Harrison & Associates</h1>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '24px' }}>
            <div style={{ width: '40px', height: '1px', background: colors.gold }} />
            <span style={{ color: colors.gold, fontFamily: fonts.heading, fontSize: '18px', fontStyle: 'italic' }}>Justice. Integrity. Results.</span>
            <div style={{ width: '40px', height: '1px', background: colors.gold }} />
          </div>
          <p style={{ color: 'rgba(250,243,224,0.6)', fontSize: '16px', maxWidth: '600px', margin: '0 auto 40px', lineHeight: 1.7 }}>Trusted attorneys delivering exceptional legal representation for over 30 years</p>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 48px', borderRadius: '4px', background: colors.gold, color: colors.navy, fontFamily: fonts.body, fontSize: '14px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', border: 'none', cursor: 'pointer' }}>Free Consultation</motion.button>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '48px', marginTop: '60px' }}>
            {[{ num: '30+', label: 'Years' }, { num: '5,000+', label: 'Cases Won' }, { num: '$250M+', label: 'Recovered' }, { num: '98%', label: 'Success Rate' }].map((s, i) => (
              <div key={i}><div style={{ fontFamily: fonts.heading, fontSize: '28px', color: colors.gold, fontWeight: 700 }}>{s.num}</div><div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>{s.label}</div></div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Practice Areas */}
      <section style={{ padding: '100px 20px', maxWidth: 1200, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span style={{ color: colors.gold, fontSize: '13px', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: 600 }}>Expertise</span>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.navy, margin: '12px 0' }}>Practice Areas</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '24px' }}>
          {practiceAreas.map((area, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -8, borderColor: colors.gold }} style={{ padding: '36px', borderRadius: '4px', border: '1px solid #e8e8e8', background: '#fff', transition: 'all 0.3s' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '4px', background: colors.lightGold, display: 'flex', alignItems: 'center', justifyContent: 'center', color: colors.gold, fontSize: '24px', marginBottom: '20px' }}>{area.icon}</div>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '22px', color: colors.navy, marginBottom: '10px' }}>{area.title}</h3>
              <p style={{ color: colors.muted, fontSize: '14px', lineHeight: 1.7 }}>{area.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Attorneys */}
      <section style={{ padding: '100px 20px', background: colors.cream }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.navy }}>Our Attorneys</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '24px' }}>
            {attorneys.map((att, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -8 }} style={{ borderRadius: '4px', overflow: 'hidden', background: '#fff', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', textAlign: 'center' }}>
                <div style={{ height: '200px', background: `linear-gradient(135deg, ${colors.navy}, #2a4060)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: `${colors.gold}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: fonts.heading, fontSize: '28px', color: colors.gold }}>{att.initials}</div>
                </div>
                <div style={{ padding: '24px' }}>
                  <h3 style={{ fontFamily: fonts.heading, fontSize: '20px', color: colors.navy, marginBottom: '4px' }}>{att.name}</h3>
                  <div style={{ color: colors.gold, fontSize: '13px', fontWeight: 600, marginBottom: '4px' }}>{att.title}</div>
                  <div style={{ color: colors.muted, fontSize: '13px' }}>{att.specialty}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Results */}
      <section style={{ padding: '100px 20px', background: colors.navy }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.cream }}>Notable Case Results</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
            {caseResults.map((c, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ padding: '32px', borderRadius: '4px', background: 'rgba(255,255,255,0.05)', borderLeft: `4px solid ${colors.gold}` }}>
                <div style={{ fontFamily: fonts.heading, fontSize: '32px', color: colors.gold, fontWeight: 700, marginBottom: '8px' }}>{c.amount}</div>
                <div style={{ fontSize: '12px', color: colors.gold, fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '12px' }}>{c.type}</div>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px', lineHeight: 1.6 }}>{c.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section style={{ padding: '100px 20px', maxWidth: 1100, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.navy }}>How It Works</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '32px' }}>
          {processSteps.map((step, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', padding: '24px' }}>
              <div style={{ fontFamily: fonts.heading, fontSize: '48px', color: `${colors.gold}30`, fontWeight: 700, marginBottom: '16px' }}>{step.num}</div>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '20px', color: colors.navy, marginBottom: '10px' }}>{step.title}</h3>
              <p style={{ color: colors.muted, fontSize: '14px', lineHeight: 1.7 }}>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '100px 20px', background: colors.cream }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.navy }}>Client Testimonials</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {testimonials.map((t, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ padding: '36px', background: '#fff', borderRadius: '4px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', borderTop: `3px solid ${colors.gold}` }}>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>{[...Array(t.rating)].map((_, j) => <FiStar key={j} size={14} style={{ color: colors.gold, fill: colors.gold }} />)}</div>
                <p style={{ color: colors.charcoal, lineHeight: 1.8, fontStyle: 'italic', marginBottom: '20px' }}>"{t.text}"</p>
                <div style={{ fontFamily: fonts.heading, color: colors.navy, fontWeight: 600 }}>{t.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section style={{ padding: '100px 20px', maxWidth: 700, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.navy }}>Request a Consultation</h2>
        </motion.div>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <input placeholder="Full Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ padding: '14px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px' }} />
            <input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} style={{ padding: '14px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px' }} />
          </div>
          <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ padding: '14px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px' }} />
          <select value={form.area} onChange={e => setForm({ ...form, area: e.target.value })} style={{ padding: '14px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px', color: form.area ? colors.charcoal : '#999' }}>
            <option value="">Select Practice Area</option>
            {practiceAreas.map(a => <option key={a.title} value={a.title}>{a.title}</option>)}
          </select>
          <textarea placeholder="Describe your case..." rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ padding: '14px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px', resize: 'vertical' }} />
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ padding: '16px', background: colors.navy, color: colors.cream, fontFamily: fonts.body, fontSize: '15px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>Submit Request</motion.button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', background: colors.navy, textAlign: 'center' }}>
        <div style={{ fontFamily: fonts.heading, fontSize: '24px', color: colors.gold, marginBottom: '12px' }}>Harrison & Associates</div>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px', marginBottom: '8px' }}>100 Legal Plaza, Suite 500 · New York, NY 10001</p>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px' }}>© 2024 Harrison & Associates. All rights reserved.</p>
      </footer>
    </div>
  );
}
