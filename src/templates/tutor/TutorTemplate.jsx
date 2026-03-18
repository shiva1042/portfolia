import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiCheckCircle, FiClock, FiStar, FiUsers, FiArrowRight, FiAward, FiTarget, FiCode, FiGlobe } from 'react-icons/fi';

const colors = { primary: '#0D9488', yellow: '#FACC15', white: '#FFFFFF', dark: '#1F2937' };
const fonts = { heading: "'Montserrat', sans-serif", body: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

const Section = ({ bg, children, style }) => (
  <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
    style={{ padding: '80px 20px', background: bg, fontFamily: fonts.body, ...style }}>
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>{children}</div>
  </motion.section>
);

const SectionTitle = ({ children, color = colors.dark }) => (
  <motion.h2 variants={fadeUp} style={{ fontFamily: fonts.heading, fontSize: 32, color, textAlign: 'center', marginBottom: 40 }}>{children}</motion.h2>
);

const subjects = [
  { icon: <FiTarget size={26} />, name: 'Mathematics', desc: 'Algebra, calculus, statistics, and more' },
  { icon: <FiStar size={26} />, name: 'Science', desc: 'Physics, chemistry, and biology' },
  { icon: <FiBookOpen size={26} />, name: 'English', desc: 'Writing, literature, and grammar' },
  { icon: <FiAward size={26} />, name: 'SAT/ACT Prep', desc: 'Test strategies and score improvement' },
  { icon: <FiGlobe size={26} />, name: 'Languages', desc: 'Spanish, French, Mandarin, and more' },
  { icon: <FiCode size={26} />, name: 'Coding', desc: 'Python, JavaScript, and web development' },
];

const steps = [
  { num: '1', title: 'Book a Session', desc: 'Choose your subject, pick a time, and tell us your goals.' },
  { num: '2', title: 'Meet Your Tutor', desc: 'Get matched with an expert tutor tailored to your learning style.' },
  { num: '3', title: 'Achieve Results', desc: 'Watch your grades and confidence soar with personalized support.' },
];

const stats = [
  { value: '2,500+', label: 'Students Helped' },
  { value: '98%', label: 'Satisfaction Rate' },
  { value: '1.5+', label: 'Avg. Grade Increase' },
  { value: '50+', label: 'Expert Tutors' },
];

const testimonials = [
  { name: 'Emily R.', text: 'My SAT score went up 200 points! The personalized approach made all the difference.' },
  { name: 'David L.', text: 'I went from a C to an A in calculus in just two months. Incredible tutors!' },
  { name: 'Maria S.', text: 'My daughter loves her coding sessions. She built her first website at age 12!' },
];

const pricing = [
  { plan: 'Single Session', price: '$45', unit: '/hour', features: ['One-on-one tutoring', 'Any subject', 'Session notes included', 'Flexible scheduling'] },
  { plan: '10-Session Pack', price: '$380', unit: '/10 hrs', features: ['Save 15%', 'Priority booking', 'Progress tracking', 'Parent updates'], popular: true },
  { plan: 'Monthly Unlimited', price: '$599', unit: '/month', features: ['Unlimited sessions', 'Dedicated tutor', 'Custom study plan', '24/7 chat support'] },
];

const TutorTemplate = () => (
  <div style={{ fontFamily: fonts.body, color: '#333' }}>
    {/* Hero */}
    <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}
      style={{ background: `linear-gradient(135deg, ${colors.primary}, #0F766E)`, color: colors.white, textAlign: 'center', padding: '120px 20px 100px' }}>
      <motion.h1 initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
        style={{ fontFamily: fonts.heading, fontSize: 44, marginBottom: 16 }}>Expert Tutoring That Gets Results</motion.h1>
      <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}
        style={{ fontSize: 18, color: '#B2DFDB', marginBottom: 30, maxWidth: 600, margin: '0 auto 30px' }}>
        Personalized one-on-one tutoring to help students of all ages reach their full potential.
      </motion.p>
      <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
        style={{ background: colors.yellow, color: colors.dark, border: 'none', padding: '14px 36px', borderRadius: 30, fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>
        Book a Free Trial <FiArrowRight style={{ verticalAlign: 'middle', marginLeft: 6 }} />
      </motion.button>
    </motion.section>

    {/* About */}
    <Section bg={colors.white}>
      <SectionTitle>Why Choose Us</SectionTitle>
      <motion.p variants={fadeUp} style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto', fontSize: 16, lineHeight: 1.8, color: '#555' }}>
        We believe every student can excel with the right guidance. Our certified tutors combine proven teaching methods with
        genuine care, creating a supportive environment where learning feels natural and confidence grows.
      </motion.p>
    </Section>

    {/* Subjects */}
    <Section bg="#F0FDFA">
      <SectionTitle>Subjects We Offer</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
        {subjects.map((s, i) => (
          <motion.div key={i} variants={fadeUp} whileHover={{ y: -4 }}
            style={{ background: colors.white, padding: 24, borderRadius: 10, boxShadow: '0 2px 12px rgba(0,0,0,0.06)', display: 'flex', gap: 16, alignItems: 'flex-start' }}>
            <div style={{ color: colors.primary, flexShrink: 0, marginTop: 2 }}>{s.icon}</div>
            <div>
              <h3 style={{ fontFamily: fonts.heading, fontSize: 17, color: colors.dark, marginBottom: 4 }}>{s.name}</h3>
              <p style={{ fontSize: 14, color: '#666' }}>{s.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* How It Works */}
    <Section bg={colors.white}>
      <SectionTitle>How It Works</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 30 }}>
        {steps.map((s, i) => (
          <motion.div key={i} variants={fadeUp} style={{ textAlign: 'center' }}>
            <div style={{ width: 60, height: 60, borderRadius: '50%', background: colors.yellow, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: 24, fontWeight: 700, color: colors.dark, fontFamily: fonts.heading }}>{s.num}</div>
            <h3 style={{ fontFamily: fonts.heading, fontSize: 18, color: colors.dark, marginBottom: 8 }}>{s.title}</h3>
            <p style={{ fontSize: 14, color: '#666', lineHeight: 1.7 }}>{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* Stats */}
    <Section bg={colors.primary}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 30, textAlign: 'center' }}>
        {stats.map((s, i) => (
          <motion.div key={i} variants={fadeUp}>
            <div style={{ fontSize: 36, fontWeight: 700, color: colors.yellow, fontFamily: fonts.heading }}>{s.value}</div>
            <div style={{ fontSize: 15, color: colors.white, marginTop: 6 }}>{s.label}</div>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* Testimonials */}
    <Section bg="#F0FDFA">
      <SectionTitle>Student Success Stories</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
        {testimonials.map((t, i) => (
          <motion.div key={i} variants={fadeUp}
            style={{ background: colors.white, padding: 28, borderRadius: 12, boxShadow: '0 2px 10px rgba(0,0,0,0.05)', borderTop: `3px solid ${colors.yellow}` }}>
            <div style={{ display: 'flex', gap: 4, marginBottom: 12 }}>{[...Array(5)].map((_, j) => <FiStar key={j} size={16} color={colors.yellow} />)}</div>
            <p style={{ fontSize: 14, color: '#555', lineHeight: 1.7, marginBottom: 14, fontStyle: 'italic' }}>"{t.text}"</p>
            <p style={{ fontWeight: 600, color: colors.primary, fontSize: 15 }}>{t.name}</p>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* Pricing */}
    <Section bg={colors.white}>
      <SectionTitle>Pricing Plans</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
        {pricing.map((p, i) => (
          <motion.div key={i} variants={fadeUp} whileHover={{ y: -4 }}
            style={{ background: p.popular ? colors.primary : colors.white, color: p.popular ? colors.white : colors.dark, padding: 32, borderRadius: 12, boxShadow: '0 4px 16px rgba(0,0,0,0.08)', textAlign: 'center', border: p.popular ? 'none' : '1px solid #E5E7EB', position: 'relative' }}>
            {p.popular && <span style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: colors.yellow, color: colors.dark, padding: '4px 16px', borderRadius: 20, fontSize: 12, fontWeight: 700 }}>MOST POPULAR</span>}
            <h3 style={{ fontFamily: fonts.heading, fontSize: 18, marginBottom: 8 }}>{p.plan}</h3>
            <div style={{ fontSize: 36, fontWeight: 700, fontFamily: fonts.heading }}>{p.price}<span style={{ fontSize: 14, fontWeight: 400 }}>{p.unit}</span></div>
            <ul style={{ listStyle: 'none', padding: 0, margin: '20px 0', textAlign: 'left' }}>
              {p.features.map((f, j) => (
                <li key={j} style={{ fontSize: 14, padding: '6px 0', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <FiCheckCircle size={16} color={p.popular ? colors.yellow : colors.primary} /> {f}
                </li>
              ))}
            </ul>
            <motion.button whileHover={{ scale: 1.05 }} style={{ background: p.popular ? colors.yellow : colors.primary, color: p.popular ? colors.dark : colors.white, border: 'none', padding: '10px 28px', borderRadius: 24, fontSize: 14, fontWeight: 600, cursor: 'pointer', width: '100%' }}>Get Started</motion.button>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* Booking */}
    <Section bg="#F0FDFA">
      <SectionTitle>Book a Session</SectionTitle>
      <motion.div variants={fadeUp} style={{ maxWidth: 500, margin: '0 auto', background: colors.white, padding: 32, borderRadius: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
        {['Student Name', 'Email Address', 'Subject', 'Preferred Date & Time'].map((label, i) => (
          <div key={i} style={{ marginBottom: 16 }}>
            <label style={{ display: 'block', fontSize: 14, fontWeight: 600, marginBottom: 6, color: colors.dark }}>{label}</label>
            <input type="text" placeholder={label} style={{ width: '100%', padding: '10px 14px', border: '1px solid #D1D5DB', borderRadius: 8, fontSize: 14, boxSizing: 'border-box' }} />
          </div>
        ))}
        <motion.button whileHover={{ scale: 1.03 }} style={{ background: colors.primary, color: colors.white, border: 'none', padding: '12px 0', borderRadius: 8, fontSize: 16, fontWeight: 600, cursor: 'pointer', width: '100%', marginTop: 8 }}>
          <FiClock style={{ verticalAlign: 'middle', marginRight: 8 }} />Book Now
        </motion.button>
      </motion.div>
    </Section>

    {/* Footer */}
    <footer style={{ background: colors.dark, color: '#9CA3AF', padding: '40px 20px', textAlign: 'center', fontFamily: fonts.body, fontSize: 14 }}>
      <p style={{ color: colors.yellow, fontFamily: fonts.heading, fontSize: 18, marginBottom: 10 }}>TutorPro</p>
      <p>Empowering students to achieve their best, one session at a time.</p>
      <p style={{ marginTop: 6 }}>hello@tutorpro.com | (555) 432-1010</p>
      <p style={{ marginTop: 16, fontSize: 12 }}>&copy; {new Date().getFullYear()} TutorPro. All rights reserved.</p>
    </footer>
  </div>
);

export default TutorTemplate;
