import React from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiShield, FiDroplet, FiActivity, FiUsers, FiClock, FiPhone, FiMapPin, FiMail, FiTruck, FiCheckCircle, FiArrowRight } from 'react-icons/fi';

const colors = { primary: '#16A34A', blue: '#2563EB', white: '#FFFFFF', light: '#F0FDF4' };
const fonts = { heading: "'Montserrat', sans-serif", body: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

const Section = ({ bg, children, style }) => (
  <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
    style={{ padding: '80px 20px', background: bg, fontFamily: fonts.body, ...style }}>
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>{children}</div>
  </motion.section>
);

const SectionTitle = ({ children, color = '#1A1A1A', sub }) => (
  <div style={{ textAlign: 'center', marginBottom: 40 }}>
    <motion.h2 variants={fadeUp} style={{ fontFamily: fonts.heading, fontSize: 32, color }}>{children}</motion.h2>
    {sub && <motion.p variants={fadeUp} style={{ fontSize: 16, color: '#64748B', marginTop: 10 }}>{sub}</motion.p>}
  </div>
);

const services = [
  { icon: <FiDroplet size={26} />, name: 'Prescriptions', desc: 'Fast, accurate prescription filling with expert review.' },
  { icon: <FiActivity size={26} />, name: 'Compounding', desc: 'Custom-made medications tailored to your needs.' },
  { icon: <FiShield size={26} />, name: 'Vaccinations', desc: 'Flu, COVID-19, shingles, and travel vaccines available.' },
  { icon: <FiHeart size={26} />, name: 'Health Screenings', desc: 'Blood pressure, cholesterol, and glucose testing.' },
  { icon: <FiUsers size={26} />, name: 'Consultations', desc: 'One-on-one pharmacist consultations for medication review.' },
  { icon: <FiTruck size={26} />, name: 'Delivery', desc: 'Free same-day delivery for prescriptions in our service area.' },
];

const healthTips = [
  { title: 'Stay Hydrated', desc: 'Drink at least 8 glasses of water daily to support overall health and medication absorption.' },
  { title: 'Medication Timing', desc: 'Take medications at the same time each day for consistent results and better adherence.' },
  { title: 'Seasonal Wellness', desc: 'Boost your immune system with proper nutrition, exercise, and timely vaccinations.' },
];

const stats = [
  { value: '25+', label: 'Years Serving' },
  { value: '50,000+', label: 'Prescriptions/Year' },
  { value: '12', label: 'Pharmacists' },
  { value: '99.8%', label: 'Accuracy Rate' },
];

const team = [
  { name: 'Dr. Robert Chen', role: 'Lead Pharmacist', specialty: 'Clinical Pharmacy' },
  { name: 'Dr. Maria Santos', role: 'Compounding Specialist', specialty: 'Custom Formulations' },
  { name: 'Dr. David Kim', role: 'Immunization Lead', specialty: 'Travel Medicine' },
];

const hours = [
  { day: 'Monday - Friday', time: '8:00 AM - 9:00 PM' },
  { day: 'Saturday', time: '9:00 AM - 7:00 PM' },
  { day: 'Sunday', time: '10:00 AM - 5:00 PM' },
  { day: 'Holidays', time: '10:00 AM - 3:00 PM' },
];

const PharmacyTemplate = () => (
  <div style={{ fontFamily: fonts.body, color: '#333' }}>
    {/* Hero */}
    <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}
      style={{ background: `linear-gradient(135deg, ${colors.primary}, #15803D)`, color: colors.white, textAlign: 'center', padding: '120px 20px 100px' }}>
      <motion.div initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
        style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.15)', padding: '6px 18px', borderRadius: 20, fontSize: 14, marginBottom: 20 }}>
        <FiShield size={16} /> Trusted Since 1998
      </motion.div>
      <motion.h1 initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
        style={{ fontFamily: fonts.heading, fontSize: 44, marginBottom: 16 }}>Your Trusted Community Pharmacy</motion.h1>
      <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}
        style={{ fontSize: 18, color: '#BBF7D0', marginBottom: 30, maxWidth: 600, margin: '0 auto 30px' }}>
        Expert care, personalized service, and the medications you need -- all in one place.
      </motion.p>
      <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          style={{ background: colors.white, color: colors.primary, border: 'none', padding: '14px 32px', borderRadius: 8, fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>
          Refill Prescription <FiArrowRight style={{ verticalAlign: 'middle', marginLeft: 6 }} />
        </motion.button>
        <motion.button whileHover={{ scale: 1.05 }}
          style={{ background: 'transparent', color: colors.white, border: '1px solid rgba(255,255,255,0.4)', padding: '14px 32px', borderRadius: 8, fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>
          <FiPhone style={{ verticalAlign: 'middle', marginRight: 6 }} /> Call Us
        </motion.button>
      </div>
    </motion.section>

    {/* About */}
    <Section bg={colors.white}>
      <SectionTitle>About GreenLeaf Pharmacy</SectionTitle>
      <motion.p variants={fadeUp} style={{ textAlign: 'center', maxWidth: 750, margin: '0 auto', fontSize: 16, lineHeight: 1.8, color: '#555' }}>
        GreenLeaf Pharmacy has been a cornerstone of our community for over 25 years. We combine the personal touch of a
        neighborhood pharmacy with modern technology and clinical expertise to deliver healthcare you can count on.
      </motion.p>
    </Section>

    {/* Services */}
    <Section bg={colors.light}>
      <SectionTitle sub="Comprehensive pharmacy care for you and your family">Our Services</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>
        {services.map((s, i) => (
          <motion.div key={i} variants={fadeUp} whileHover={{ y: -4 }}
            style={{ background: colors.white, padding: 26, borderRadius: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.05)', display: 'flex', gap: 16, alignItems: 'flex-start' }}>
            <div style={{ background: `${colors.primary}15`, padding: 12, borderRadius: 10, color: colors.primary, flexShrink: 0 }}>{s.icon}</div>
            <div>
              <h3 style={{ fontFamily: fonts.heading, fontSize: 17, color: '#1A1A1A', marginBottom: 6 }}>{s.name}</h3>
              <p style={{ fontSize: 14, color: '#666', lineHeight: 1.6 }}>{s.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* Health Tips */}
    <Section bg={colors.white}>
      <SectionTitle>Health Tips</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
        {healthTips.map((t, i) => (
          <motion.div key={i} variants={fadeUp}
            style={{ padding: 28, borderRadius: 12, border: `1px solid ${colors.primary}30`, borderLeft: `4px solid ${colors.primary}` }}>
            <h3 style={{ fontFamily: fonts.heading, fontSize: 17, color: colors.primary, marginBottom: 8 }}>{t.title}</h3>
            <p style={{ fontSize: 14, color: '#555', lineHeight: 1.7 }}>{t.desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* Stats */}
    <Section bg={colors.primary}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 30, textAlign: 'center' }}>
        {stats.map((s, i) => (
          <motion.div key={i} variants={fadeUp}>
            <div style={{ fontSize: 38, fontWeight: 700, color: colors.white, fontFamily: fonts.heading }}>{s.value}</div>
            <div style={{ fontSize: 15, color: '#BBF7D0', marginTop: 6 }}>{s.label}</div>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* Team */}
    <Section bg={colors.light}>
      <SectionTitle>Our Pharmacists</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
        {team.map((t, i) => (
          <motion.div key={i} variants={fadeUp} style={{ textAlign: 'center', background: colors.white, padding: 30, borderRadius: 12, boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
            <div style={{ width: 70, height: 70, borderRadius: '50%', background: `linear-gradient(135deg, ${colors.primary}, ${colors.blue})`, margin: '0 auto 14px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FiUsers size={28} color={colors.white} />
            </div>
            <h3 style={{ fontFamily: fonts.heading, fontSize: 17, color: '#1A1A1A' }}>{t.name}</h3>
            <p style={{ fontSize: 14, color: colors.primary, fontWeight: 600, margin: '4px 0' }}>{t.role}</p>
            <p style={{ fontSize: 13, color: '#666' }}>{t.specialty}</p>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* Hours & Location */}
    <Section bg={colors.white}>
      <SectionTitle>Hours & Location</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 30 }}>
        <motion.div variants={fadeUp} style={{ background: colors.light, padding: 28, borderRadius: 12 }}>
          <h3 style={{ fontFamily: fonts.heading, fontSize: 18, color: '#1A1A1A', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
            <FiClock size={20} color={colors.primary} /> Store Hours
          </h3>
          {hours.map((h, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: i < hours.length - 1 ? '1px solid #D1FAE5' : 'none', fontSize: 14 }}>
              <span style={{ fontWeight: 600, color: '#333' }}>{h.day}</span>
              <span style={{ color: '#555' }}>{h.time}</span>
            </div>
          ))}
        </motion.div>
        <motion.div variants={fadeUp} style={{ background: colors.light, padding: 28, borderRadius: 12 }}>
          <h3 style={{ fontFamily: fonts.heading, fontSize: 18, color: '#1A1A1A', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
            <FiMapPin size={20} color={colors.primary} /> Find Us
          </h3>
          <p style={{ fontSize: 14, color: '#555', lineHeight: 1.8, marginBottom: 16 }}>
            456 Wellness Avenue<br />Springfield, IL 62701<br />Located next to Springfield Medical Center
          </p>
          <div style={{ background: `linear-gradient(135deg, ${colors.primary}20, ${colors.blue}20)`, borderRadius: 10, height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: 14, color: colors.primary, fontWeight: 600 }}>Map Placeholder</span>
          </div>
        </motion.div>
      </div>
    </Section>

    {/* Contact */}
    <Section bg={colors.light}>
      <SectionTitle>Contact Us</SectionTitle>
      <motion.div variants={fadeUp} style={{ maxWidth: 520, margin: '0 auto', background: colors.white, padding: 32, borderRadius: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
          <div>
            <label style={{ display: 'block', fontSize: 14, fontWeight: 600, marginBottom: 6, color: '#333' }}>Name</label>
            <input type="text" placeholder="Your name" style={{ width: '100%', padding: '10px 14px', border: '1px solid #D1D5DB', borderRadius: 8, fontSize: 14, boxSizing: 'border-box' }} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 14, fontWeight: 600, marginBottom: 6, color: '#333' }}>Phone</label>
            <input type="tel" placeholder="Your phone" style={{ width: '100%', padding: '10px 14px', border: '1px solid #D1D5DB', borderRadius: 8, fontSize: 14, boxSizing: 'border-box' }} />
          </div>
        </div>
        <div style={{ marginBottom: 14 }}>
          <label style={{ display: 'block', fontSize: 14, fontWeight: 600, marginBottom: 6, color: '#333' }}>Message</label>
          <textarea placeholder="How can we help?" rows={4} style={{ width: '100%', padding: '10px 14px', border: '1px solid #D1D5DB', borderRadius: 8, fontSize: 14, resize: 'vertical', boxSizing: 'border-box' }} />
        </div>
        <motion.button whileHover={{ scale: 1.03 }} style={{ background: colors.primary, color: colors.white, border: 'none', padding: '12px 0', borderRadius: 8, fontSize: 16, fontWeight: 600, cursor: 'pointer', width: '100%' }}>
          <FiMail style={{ verticalAlign: 'middle', marginRight: 8 }} />Send Message
        </motion.button>
      </motion.div>
    </Section>

    {/* Footer */}
    <footer style={{ background: '#064E3B', color: '#A7F3D0', padding: '40px 20px', textAlign: 'center', fontFamily: fonts.body, fontSize: 14 }}>
      <p style={{ color: colors.white, fontFamily: fonts.heading, fontSize: 18, marginBottom: 10 }}>GreenLeaf Pharmacy</p>
      <p>Your health is our priority. Serving the community with care and integrity.</p>
      <p style={{ marginTop: 6 }}>info@greenleafrx.com | (217) 555-0456</p>
      <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginTop: 14 }}>
        <FiCheckCircle size={18} /> <span>Licensed & Accredited</span>
      </div>
      <p style={{ marginTop: 16, fontSize: 12, color: '#6EE7B7' }}>&copy; {new Date().getFullYear()} GreenLeaf Pharmacy. All rights reserved.</p>
    </footer>
  </div>
);

export default PharmacyTemplate;
