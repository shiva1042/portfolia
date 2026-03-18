import React from 'react';
import { motion } from 'framer-motion';
import { FiPlay, FiUsers, FiGlobe, FiClock, FiCheckCircle, FiArrowRight, FiStar, FiBook, FiMonitor, FiCode, FiTrendingUp, FiCamera } from 'react-icons/fi';

const colors = { primary: '#4F46E5', emerald: '#10B981', white: '#FFFFFF', dark: '#0F172A' };
const fonts = { heading: "'Montserrat', sans-serif", body: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

const Section = ({ bg, children, style }) => (
  <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
    style={{ padding: '80px 20px', background: bg, fontFamily: fonts.body, ...style }}>
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>{children}</div>
  </motion.section>
);

const SectionTitle = ({ children, color = colors.dark, sub }) => (
  <div style={{ textAlign: 'center', marginBottom: 40 }}>
    <motion.h2 variants={fadeUp} style={{ fontFamily: fonts.heading, fontSize: 32, color }}>{children}</motion.h2>
    {sub && <motion.p variants={fadeUp} style={{ fontSize: 16, color: '#64748B', marginTop: 10 }}>{sub}</motion.p>}
  </div>
);

const courses = [
  { icon: <FiCode size={24} />, cat: 'Development', title: 'Full-Stack Web Dev', students: '12,400', rating: '4.9' },
  { icon: <FiTrendingUp size={24} />, cat: 'Business', title: 'Digital Marketing Mastery', students: '8,200', rating: '4.8' },
  { icon: <FiMonitor size={24} />, cat: 'Design', title: 'UI/UX Design Bootcamp', students: '9,600', rating: '4.9' },
  { icon: <FiBook size={24} />, cat: 'Data Science', title: 'Python for Data Analysis', students: '11,000', rating: '4.7' },
  { icon: <FiCamera size={24} />, cat: 'Creative', title: 'Photography Fundamentals', students: '6,800', rating: '4.8' },
  { icon: <FiGlobe size={24} />, cat: 'Language', title: 'Business English Pro', students: '7,500', rating: '4.6' },
];

const howItWorks = [
  { num: '01', title: 'Browse & Enroll', desc: 'Explore thousands of courses and enroll in seconds.' },
  { num: '02', title: 'Learn at Your Pace', desc: 'Watch lessons anytime, anywhere, on any device.' },
  { num: '03', title: 'Earn Certificates', desc: 'Complete courses and earn recognized certificates.' },
];

const instructors = [
  { name: 'Alex Rivera', role: 'Full-Stack Developer', courses: 12 },
  { name: 'Sarah Kim', role: 'UX Design Lead', courses: 8 },
  { name: 'Dr. James Obi', role: 'Data Scientist', courses: 15 },
  { name: 'Priya Sharma', role: 'Marketing Strategist', courses: 10 },
];

const stats = [
  { value: '250K+', label: 'Students' },
  { value: '1,200+', label: 'Courses' },
  { value: '180+', label: 'Countries' },
  { value: '5M+', label: 'Hours Watched' },
];

const reviews = [
  { name: 'Tom H.', text: 'This platform transformed my career. I went from zero coding knowledge to landing a dev job in 6 months.' },
  { name: 'Lisa M.', text: 'The courses are incredibly well-structured. Best investment in my professional development.' },
  { name: 'Raj P.', text: 'World-class instructors and a supportive community. I recommend it to everyone I know.' },
];

const plans = [
  { name: 'Free', price: '$0', unit: '/forever', features: ['Access to 100+ free courses', 'Community forums', 'Basic certificates', 'Mobile app access'] },
  { name: 'Pro', price: '$19', unit: '/month', features: ['All 1,200+ courses', 'Verified certificates', 'Offline downloads', 'Priority support'], popular: true },
  { name: 'Team', price: '$49', unit: '/user/mo', features: ['Everything in Pro', 'Team analytics', 'Custom learning paths', 'Dedicated manager'] },
];

const ElearningTemplate = () => (
  <div style={{ fontFamily: fonts.body, color: '#333' }}>
    {/* Hero */}
    <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}
      style={{ background: `linear-gradient(135deg, ${colors.dark}, #1E293B)`, color: colors.white, textAlign: 'center', padding: '120px 20px 100px' }}>
      <motion.h1 initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
        style={{ fontFamily: fonts.heading, fontSize: 46, marginBottom: 16 }}>Learn Without Limits</motion.h1>
      <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}
        style={{ fontSize: 18, color: '#94A3B8', marginBottom: 30, maxWidth: 600, margin: '0 auto 30px' }}>
        Access world-class courses from top instructors. Learn anything, anytime, anywhere.
      </motion.p>
      <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          style={{ background: colors.primary, color: colors.white, border: 'none', padding: '14px 32px', borderRadius: 8, fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>
          Explore Courses <FiArrowRight style={{ verticalAlign: 'middle', marginLeft: 6 }} />
        </motion.button>
        <motion.button whileHover={{ scale: 1.05 }}
          style={{ background: 'transparent', color: colors.white, border: `1px solid ${colors.emerald}`, padding: '14px 32px', borderRadius: 8, fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>
          <FiPlay style={{ verticalAlign: 'middle', marginRight: 6 }} /> Watch Demo
        </motion.button>
      </div>
    </motion.section>

    {/* Featured Courses */}
    <Section bg={colors.white}>
      <SectionTitle sub="Top-rated courses loved by thousands">Featured Courses</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>
        {courses.map((c, i) => (
          <motion.div key={i} variants={fadeUp} whileHover={{ y: -4 }}
            style={{ border: '1px solid #E2E8F0', borderRadius: 12, padding: 24, cursor: 'pointer', transition: 'box-shadow 0.2s', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <span style={{ background: `${colors.primary}15`, color: colors.primary, padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>{c.cat}</span>
              <span style={{ color: colors.primary }}>{c.icon}</span>
            </div>
            <h3 style={{ fontFamily: fonts.heading, fontSize: 17, color: colors.dark, marginBottom: 10 }}>{c.title}</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: '#64748B' }}>
              <span><FiUsers size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />{c.students}</span>
              <span><FiStar size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} color={colors.emerald} />{c.rating}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* How It Works */}
    <Section bg="#F8FAFC">
      <SectionTitle>How It Works</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 30 }}>
        {howItWorks.map((s, i) => (
          <motion.div key={i} variants={fadeUp} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 36, fontWeight: 800, color: colors.primary, fontFamily: fonts.heading, marginBottom: 12, opacity: 0.3 }}>{s.num}</div>
            <h3 style={{ fontFamily: fonts.heading, fontSize: 18, color: colors.dark, marginBottom: 8 }}>{s.title}</h3>
            <p style={{ fontSize: 14, color: '#64748B', lineHeight: 1.7 }}>{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* Instructors */}
    <Section bg={colors.white}>
      <SectionTitle sub="Learn from industry professionals">Our Instructors</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 24 }}>
        {instructors.map((ins, i) => (
          <motion.div key={i} variants={fadeUp} style={{ textAlign: 'center', padding: 24 }}>
            <div style={{ width: 70, height: 70, borderRadius: '50%', background: `linear-gradient(135deg, ${colors.primary}, ${colors.emerald})`, margin: '0 auto 14px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FiUsers size={28} color={colors.white} />
            </div>
            <h3 style={{ fontFamily: fonts.heading, fontSize: 16, color: colors.dark }}>{ins.name}</h3>
            <p style={{ fontSize: 13, color: '#64748B', margin: '4px 0' }}>{ins.role}</p>
            <p style={{ fontSize: 12, color: colors.primary, fontWeight: 600 }}>{ins.courses} Courses</p>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* Stats */}
    <Section bg={colors.dark}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 30, textAlign: 'center' }}>
        {stats.map((s, i) => (
          <motion.div key={i} variants={fadeUp}>
            <div style={{ fontSize: 38, fontWeight: 700, color: colors.emerald, fontFamily: fonts.heading }}>{s.value}</div>
            <div style={{ fontSize: 15, color: '#94A3B8', marginTop: 6 }}>{s.label}</div>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* Reviews */}
    <Section bg="#F8FAFC">
      <SectionTitle>Student Reviews</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
        {reviews.map((r, i) => (
          <motion.div key={i} variants={fadeUp}
            style={{ background: colors.white, padding: 28, borderRadius: 12, boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', gap: 4, marginBottom: 12 }}>{[...Array(5)].map((_, j) => <FiStar key={j} size={14} color={colors.emerald} />)}</div>
            <p style={{ fontSize: 14, color: '#555', lineHeight: 1.7, marginBottom: 14, fontStyle: 'italic' }}>"{r.text}"</p>
            <p style={{ fontWeight: 600, color: colors.dark, fontSize: 15 }}>{r.name}</p>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* Pricing */}
    <Section bg={colors.white}>
      <SectionTitle sub="Start free, upgrade when you are ready">Pricing Plans</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
        {plans.map((p, i) => (
          <motion.div key={i} variants={fadeUp} whileHover={{ y: -4 }}
            style={{ background: p.popular ? `linear-gradient(135deg, ${colors.primary}, #6366F1)` : colors.white, color: p.popular ? colors.white : colors.dark, padding: 32, borderRadius: 14, boxShadow: '0 4px 16px rgba(0,0,0,0.08)', textAlign: 'center', border: p.popular ? 'none' : '1px solid #E2E8F0', position: 'relative' }}>
            {p.popular && <span style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: colors.emerald, color: colors.white, padding: '4px 16px', borderRadius: 20, fontSize: 12, fontWeight: 700 }}>BEST VALUE</span>}
            <h3 style={{ fontFamily: fonts.heading, fontSize: 20, marginBottom: 8 }}>{p.name}</h3>
            <div style={{ fontSize: 38, fontWeight: 700, fontFamily: fonts.heading }}>{p.price}<span style={{ fontSize: 14, fontWeight: 400 }}>{p.unit}</span></div>
            <ul style={{ listStyle: 'none', padding: 0, margin: '20px 0', textAlign: 'left' }}>
              {p.features.map((f, j) => (
                <li key={j} style={{ fontSize: 14, padding: '6px 0', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <FiCheckCircle size={16} color={p.popular ? colors.emerald : colors.primary} /> {f}
                </li>
              ))}
            </ul>
            <motion.button whileHover={{ scale: 1.05 }} style={{ background: p.popular ? colors.white : colors.primary, color: p.popular ? colors.primary : colors.white, border: 'none', padding: '10px 28px', borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: 'pointer', width: '100%' }}>
              {p.name === 'Free' ? 'Get Started' : 'Subscribe'}
            </motion.button>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* Newsletter */}
    <Section bg={`linear-gradient(135deg, ${colors.primary}, #6366F1)`} style={{ textAlign: 'center' }}>
      <motion.h2 variants={fadeUp} style={{ fontFamily: fonts.heading, fontSize: 30, color: colors.white, marginBottom: 12 }}>Stay in the Loop</motion.h2>
      <motion.p variants={fadeUp} style={{ fontSize: 16, color: '#C7D2FE', marginBottom: 24 }}>Get notified about new courses, discounts, and learning tips.</motion.p>
      <motion.div variants={fadeUp} style={{ display: 'flex', gap: 12, justifyContent: 'center', maxWidth: 480, margin: '0 auto', flexWrap: 'wrap' }}>
        <input type="email" placeholder="Enter your email" style={{ flex: 1, minWidth: 220, padding: '12px 16px', borderRadius: 8, border: 'none', fontSize: 14 }} />
        <motion.button whileHover={{ scale: 1.05 }} style={{ background: colors.emerald, color: colors.white, border: 'none', padding: '12px 28px', borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>Subscribe</motion.button>
      </motion.div>
    </Section>

    {/* Footer */}
    <footer style={{ background: colors.dark, color: '#64748B', padding: '40px 20px', textAlign: 'center', fontFamily: fonts.body, fontSize: 14 }}>
      <p style={{ color: colors.white, fontFamily: fonts.heading, fontSize: 18, marginBottom: 10 }}>LearnSphere</p>
      <p>Empowering learners worldwide with accessible, high-quality education.</p>
      <p style={{ marginTop: 6 }}>hello@learnsphere.io | (555) 789-0123</p>
      <p style={{ marginTop: 16, fontSize: 12 }}>&copy; {new Date().getFullYear()} LearnSphere. All rights reserved.</p>
    </footer>
  </div>
);

export default ElearningTemplate;
