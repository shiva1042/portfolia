import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiShield, FiActivity, FiThermometer, FiCalendar, FiClock, FiMapPin, FiPhone, FiMail, FiStar, FiCheck, FiChevronDown, FiChevronUp, FiAward, FiUsers, FiBookOpen, FiSend } from 'react-icons/fi';

const colors = { blue: '#0077B6', teal: '#00B4D8', white: '#FFFFFF', lightBlue: '#E8F4FD', dark: '#1B2A4A', text: '#444', muted: '#888' };
const fonts = { heading: "'Montserrat', sans-serif", body: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

const medServices = [
  { icon: <FiHeart />, title: 'Heart Health', desc: 'Comprehensive cardiac evaluations, stress tests, and ongoing heart disease management.' },
  { icon: <FiShield />, title: 'Preventive Care', desc: 'Annual checkups, screenings, and personalized wellness plans to keep you healthy.' },
  { icon: <FiActivity />, title: 'Cardiac Imaging', desc: 'Advanced echocardiography and cardiac CT for precise diagnosis.' },
  { icon: <FiThermometer />, title: 'Hypertension', desc: 'Expert management of high blood pressure with tailored treatment plans.' },
  { icon: <FiUsers />, title: 'Family Cardiology', desc: 'Genetic screening and family-centered cardiac care for hereditary conditions.' },
  { icon: <FiBookOpen />, title: 'Patient Education', desc: 'Empowering you with knowledge about heart health and lifestyle changes.' },
];

const timeline = [
  { year: '2008', title: 'MD - Harvard Medical School', desc: 'Graduated summa cum laude' },
  { year: '2011', title: 'Residency - Mayo Clinic', desc: 'Internal Medicine residency' },
  { year: '2014', title: 'Fellowship - Cleveland Clinic', desc: 'Cardiovascular Disease fellowship' },
  { year: '2015', title: 'Board Certified Cardiologist', desc: 'American Board of Internal Medicine' },
  { year: '2020', title: 'Chief of Cardiology', desc: 'Metropolitan Heart Center' },
];

const faqs = [
  { q: 'What insurance do you accept?', a: 'We accept most major insurance plans including Blue Cross, Aetna, UnitedHealthcare, Cigna, and Medicare.' },
  { q: 'How do I prepare for my first visit?', a: 'Bring your insurance card, photo ID, list of medications, and any relevant medical records or test results.' },
  { q: 'Do you offer telehealth appointments?', a: 'Yes, we offer virtual consultations for follow-up visits and non-emergency concerns.' },
  { q: 'What should I expect during a cardiac evaluation?', a: 'A thorough exam including medical history review, physical exam, ECG, and potentially echocardiogram or stress test.' },
];

const testimonials = [
  { text: 'Dr. Chen saved my life. Her thorough approach caught an issue other doctors missed. I can\'t thank her enough.', initials: 'R.M.', condition: 'Heart Disease' },
  { text: 'Compassionate, knowledgeable, and always takes time to explain everything. The best cardiologist I\'ve ever seen.', initials: 'S.K.', condition: 'Hypertension' },
  { text: 'After my diagnosis, Dr. Chen created a plan that got me back to full health. Her team is amazing.', initials: 'J.P.', condition: 'Arrhythmia' },
];

export default function MedicalTemplate() {
  const [openFaq, setOpenFaq] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', message: '' });

  return (
    <div style={{ fontFamily: fonts.body, color: colors.text, background: colors.white }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', background: `linear-gradient(135deg, ${colors.dark} 0%, #0d4a6b 100%)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 20px', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 30% 50%, rgba(0,180,216,0.1) 0%, transparent 50%)' }} />
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={{ position: 'relative', zIndex: 1, maxWidth: '700px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 20px', borderRadius: '50px', background: 'rgba(0,180,216,0.15)', border: '1px solid rgba(0,180,216,0.3)', color: colors.teal, fontSize: '13px', fontWeight: 600, marginBottom: '24px' }}><FiShield size={14} /> Board Certified Cardiologist</div>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(36px, 6vw, 60px)', color: '#fff', fontWeight: 800, lineHeight: 1.2, marginBottom: '12px' }}>Dr. Emily Chen, MD</h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '18px', lineHeight: 1.7, marginBottom: '40px' }}>Dedicated to providing compassionate, evidence-based cardiac care with a focus on prevention and patient empowerment.</p>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 40px', borderRadius: '50px', background: colors.teal, color: '#fff', fontFamily: fonts.body, fontSize: '15px', fontWeight: 700, border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px' }}><FiCalendar /> Book Appointment</motion.button>
        </motion.div>
      </section>

      {/* About */}
      <section style={{ padding: '100px 20px', maxWidth: 1100, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '60px', alignItems: 'center' }}>
          <div style={{ height: '450px', borderRadius: '16px', background: `linear-gradient(135deg, ${colors.lightBlue}, ${colors.teal}30)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FiHeart size={80} style={{ color: `${colors.blue}30` }} />
          </div>
          <div>
            <span style={{ color: colors.blue, fontSize: '13px', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: 600 }}>About Me</span>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '36px', fontWeight: 800, color: colors.dark, margin: '12px 0 24px' }}>Your Heart Health Partner</h2>
            <p style={{ color: colors.muted, lineHeight: 1.8, marginBottom: '16px' }}>With over 15 years of experience in cardiovascular medicine, I believe in treating every patient as a whole person, not just a set of symptoms. My approach combines cutting-edge medical science with genuine compassion.</p>
            <p style={{ color: colors.muted, lineHeight: 1.8, marginBottom: '32px' }}>I'm passionate about preventive cardiology and empowering patients with the knowledge they need to live heart-healthy lives.</p>
            <div style={{ display: 'flex', gap: '32px' }}>
              {[{ num: '15+', label: 'Years Practice' }, { num: '10K+', label: 'Patients Treated' }, { num: '50+', label: 'Publications' }].map((s, i) => (
                <div key={i}><div style={{ fontFamily: fonts.heading, fontSize: '28px', color: colors.blue, fontWeight: 800 }}>{s.num}</div><div style={{ fontSize: '12px', color: colors.muted }}>{s.label}</div></div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Services */}
      <section style={{ padding: '100px 20px', background: colors.lightBlue }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Services</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
            {medServices.map((s, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -6 }} style={{ padding: '32px', borderRadius: '16px', background: '#fff', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '14px', background: `${colors.blue}12`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: colors.blue, fontSize: '24px', marginBottom: '20px' }}>{s.icon}</div>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '18px', fontWeight: 700, color: colors.dark, marginBottom: '10px' }}>{s.title}</h3>
                <p style={{ color: colors.muted, fontSize: '14px', lineHeight: 1.7 }}>{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Timeline */}
      <section style={{ padding: '100px 20px', maxWidth: 800, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Education & Credentials</h2>
        </motion.div>
        {timeline.map((item, i) => (
          <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', gap: '24px', marginBottom: '32px', alignItems: 'flex-start' }}>
            <div style={{ minWidth: '80px', padding: '8px 16px', borderRadius: '8px', background: `${colors.blue}12`, color: colors.blue, fontFamily: fonts.heading, fontSize: '14px', fontWeight: 700, textAlign: 'center' }}>{item.year}</div>
            <div style={{ paddingBottom: '32px', borderLeft: `2px solid ${colors.lightBlue}`, paddingLeft: '24px' }}>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '16px', fontWeight: 700, color: colors.dark, marginBottom: '4px' }}>{item.title}</h3>
              <p style={{ color: colors.muted, fontSize: '14px' }}>{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Testimonials */}
      <section style={{ padding: '100px 20px', background: colors.dark }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: '#fff' }}>Patient Stories</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {testimonials.map((t, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ padding: '36px', borderRadius: '16px', background: 'rgba(255,255,255,0.05)', borderLeft: `4px solid ${colors.teal}` }}>
                <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, fontStyle: 'italic', marginBottom: '20px' }}>"{t.text}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: `${colors.teal}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: colors.teal, fontWeight: 700, fontSize: '14px' }}>{t.initials}</div>
                  <div><div style={{ color: '#fff', fontWeight: 600, fontSize: '14px' }}>Patient {t.initials}</div><div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px' }}>{t.condition}</div></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '100px 20px', maxWidth: 800, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Frequently Asked Questions</h2>
        </motion.div>
        {faqs.map((faq, i) => (
          <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ marginBottom: '12px', borderRadius: '12px', border: '1px solid #e8e8e8', overflow: 'hidden' }}>
            <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: '100%', padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: openFaq === i ? colors.lightBlue : '#fff', border: 'none', cursor: 'pointer', fontFamily: fonts.body, fontSize: '15px', fontWeight: 600, color: colors.dark, textAlign: 'left' }}>
              {faq.q}
              {openFaq === i ? <FiChevronUp /> : <FiChevronDown />}
            </button>
            {openFaq === i && <div style={{ padding: '16px 24px 20px', color: colors.muted, fontSize: '14px', lineHeight: 1.7, background: '#fff' }}>{faq.a}</div>}
          </motion.div>
        ))}
      </section>

      {/* Contact */}
      <section style={{ padding: '100px 20px', background: colors.lightBlue }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Book an Appointment</h2>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '16px', background: '#fff', padding: '40px', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <input placeholder="Full Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ padding: '14px', borderRadius: '8px', border: '1px solid #e0e0e0', fontFamily: fonts.body, fontSize: '14px' }} />
              <input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} style={{ padding: '14px', borderRadius: '8px', border: '1px solid #e0e0e0', fontFamily: fonts.body, fontSize: '14px' }} />
            </div>
            <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ padding: '14px', borderRadius: '8px', border: '1px solid #e0e0e0', fontFamily: fonts.body, fontSize: '14px' }} />
            <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} style={{ padding: '14px', borderRadius: '8px', border: '1px solid #e0e0e0', fontFamily: fonts.body, fontSize: '14px' }} />
            <textarea placeholder="Describe your symptoms or reason for visit" rows={3} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ padding: '14px', borderRadius: '8px', border: '1px solid #e0e0e0', fontFamily: fonts.body, fontSize: '14px', resize: 'vertical' }} />
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ padding: '16px', borderRadius: '8px', background: colors.blue, color: '#fff', fontFamily: fonts.body, fontSize: '15px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>Request Appointment</motion.button>
          </motion.div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '40px', marginTop: '40px' }}>
            {[{ icon: <FiMapPin />, text: '500 Medical Center Dr.' }, { icon: <FiPhone />, text: '(555) 123-4567' }, { icon: <FiClock />, text: 'Mon-Fri 8AM-5PM' }].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: colors.dark, fontSize: '14px' }}>{item.icon} {item.text}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', background: colors.dark, textAlign: 'center' }}>
        <div style={{ fontFamily: fonts.heading, fontSize: '20px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>Dr. Emily Chen, MD</div>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px', marginBottom: '8px' }}>Board Certified Cardiologist · Metropolitan Heart Center</p>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px' }}>© 2024 Dr. Emily Chen. All rights reserved.</p>
      </footer>
    </div>
  );
}
