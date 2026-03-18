import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiUsers, FiAward, FiMapPin, FiArrowRight, FiStar, FiGlobe, FiHome } from 'react-icons/fi';

const colors = { primary: '#1E3A8A', white: '#FFFFFF', gold: '#D4A843', light: '#F0F4FF' };
const fonts = { heading: "'Montserrat', sans-serif", body: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

const Section = ({ bg, children, style }) => (
  <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
    style={{ padding: '80px 20px', background: bg, fontFamily: fonts.body, ...style }}>
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>{children}</div>
  </motion.section>
);

const SectionTitle = ({ children, color = colors.primary }) => (
  <motion.h2 variants={fadeUp} style={{ fontFamily: fonts.heading, fontSize: 32, color, textAlign: 'center', marginBottom: 40 }}>{children}</motion.h2>
);

const programs = [
  { icon: <FiBookOpen size={28} />, name: 'Liberal Arts', desc: 'Humanities, philosophy, and social sciences' },
  { icon: <FiGlobe size={28} />, name: 'Business & Economics', desc: 'MBA programs and entrepreneurship' },
  { icon: <FiStar size={28} />, name: 'Engineering', desc: 'Civil, mechanical, and software engineering' },
  { icon: <FiUsers size={28} />, name: 'Health Sciences', desc: 'Pre-med, nursing, and public health' },
  { icon: <FiAward size={28} />, name: 'Fine Arts', desc: 'Music, theater, and visual arts' },
  { icon: <FiHome size={28} />, name: 'Education', desc: 'Teaching certifications and pedagogy' },
];

const stats = [
  { value: '15,000+', label: 'Students' },
  { value: '120+', label: 'Programs' },
  { value: '85,000+', label: 'Alumni' },
  { value: '4', label: 'Campuses' },
];

const testimonials = [
  { name: 'Sarah Mitchell', text: 'Westfield gave me the foundation to build a career I love. The faculty truly care about every student.' },
  { name: 'James Chen', text: 'The research opportunities here are unmatched. I published my first paper as a sophomore.' },
  { name: 'Amara Okafor', text: 'From day one, I felt welcomed into a community that celebrates diversity and academic excellence.' },
];

const campusImages = ['Fitzgerald Library', 'Hamilton Science Center', 'Morrison Athletic Complex', 'Westfield Commons'];
const faculty = [
  { name: 'Dr. Eleanor Price', role: 'Dean of Liberal Arts', specialty: 'Renaissance Literature' },
  { name: 'Dr. Marcus Webb', role: 'Chair of Engineering', specialty: 'Sustainable Design' },
  { name: 'Dr. Aisha Patel', role: 'Head of Research', specialty: 'Molecular Biology' },
];

const UniversityTemplate = () => (
  <div style={{ fontFamily: fonts.body, color: '#333' }}>
    {/* Hero */}
    <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}
      style={{ background: `linear-gradient(135deg, ${colors.primary}, #2D4A9E)`, color: colors.white, textAlign: 'center', padding: '120px 20px 100px' }}>
      <motion.h1 initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}
        style={{ fontFamily: fonts.heading, fontSize: 44, marginBottom: 16 }}>Westfield University</motion.h1>
      <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}
        style={{ fontSize: 20, color: colors.gold, marginBottom: 30 }}>Excellence Since 1892</motion.p>
      <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
        style={{ background: colors.gold, color: colors.primary, border: 'none', padding: '14px 36px', borderRadius: 6, fontSize: 16, fontWeight: 600, cursor: 'pointer' }}>
        Apply Now <FiArrowRight style={{ verticalAlign: 'middle', marginLeft: 6 }} />
      </motion.button>
    </motion.section>

    {/* About */}
    <Section bg={colors.white}>
      <SectionTitle>About Westfield</SectionTitle>
      <motion.p variants={fadeUp} style={{ textAlign: 'center', maxWidth: 750, margin: '0 auto', fontSize: 16, lineHeight: 1.8, color: '#555' }}>
        For over 130 years, Westfield University has been a beacon of academic excellence, fostering innovation, critical thinking,
        and leadership. Our vibrant campus community spans four locations, offering world-class education to students from every corner of the globe.
      </motion.p>
    </Section>

    {/* Programs */}
    <Section bg={colors.light}>
      <SectionTitle>Academic Programs</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300, 1fr))', gap: 24 }}>
        {programs.map((p, i) => (
          <motion.div key={i} variants={fadeUp} whileHover={{ y: -4 }}
            style={{ background: colors.white, padding: 28, borderRadius: 10, boxShadow: '0 2px 12px rgba(0,0,0,0.06)', borderLeft: `4px solid ${colors.gold}` }}>
            <div style={{ color: colors.primary, marginBottom: 10 }}>{p.icon}</div>
            <h3 style={{ fontFamily: fonts.heading, fontSize: 18, color: colors.primary, marginBottom: 6 }}>{p.name}</h3>
            <p style={{ fontSize: 14, color: '#666' }}>{p.desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* Campus Life */}
    <Section bg={colors.white}>
      <SectionTitle>Campus Life</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
        {campusImages.map((label, i) => (
          <motion.div key={i} variants={fadeUp} whileHover={{ scale: 1.03 }}
            style={{ background: `linear-gradient(135deg, ${colors.primary}22, ${colors.gold}33)`, borderRadius: 10, height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: fonts.heading, fontSize: 15, color: colors.primary, fontWeight: 600 }}>{label}</span>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* Faculty */}
    <Section bg={colors.light}>
      <SectionTitle>Distinguished Faculty</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
        {faculty.map((f, i) => (
          <motion.div key={i} variants={fadeUp} style={{ textAlign: 'center', background: colors.white, padding: 30, borderRadius: 10, boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
            <div style={{ width: 70, height: 70, borderRadius: '50%', background: colors.primary, margin: '0 auto 14px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <FiUsers size={28} color={colors.gold} />
            </div>
            <h3 style={{ fontFamily: fonts.heading, fontSize: 17, color: colors.primary }}>{f.name}</h3>
            <p style={{ fontSize: 14, color: colors.gold, fontWeight: 600, margin: '4px 0' }}>{f.role}</p>
            <p style={{ fontSize: 13, color: '#666' }}>{f.specialty}</p>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* Admissions */}
    <Section bg={colors.white}>
      <SectionTitle>Admissions</SectionTitle>
      <motion.div variants={fadeUp} style={{ textAlign: 'center', maxWidth: 650, margin: '0 auto' }}>
        <p style={{ fontSize: 16, lineHeight: 1.8, color: '#555', marginBottom: 24 }}>
          We welcome applications from ambitious students worldwide. Financial aid and merit-based scholarships are available
          to ensure every talented student has the opportunity to join the Westfield family.
        </p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          {['Fall Deadline: Jan 15', 'Spring Deadline: Oct 1', 'Early Decision: Nov 1'].map((d, i) => (
            <span key={i} style={{ background: colors.light, padding: '10px 20px', borderRadius: 20, fontSize: 14, color: colors.primary, fontWeight: 600 }}>{d}</span>
          ))}
        </div>
      </motion.div>
    </Section>

    {/* Stats */}
    <Section bg={colors.primary}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 30, textAlign: 'center' }}>
        {stats.map((s, i) => (
          <motion.div key={i} variants={fadeUp}>
            <div style={{ fontSize: 38, fontWeight: 700, color: colors.gold, fontFamily: fonts.heading }}>{s.value}</div>
            <div style={{ fontSize: 15, color: colors.white, marginTop: 6 }}>{s.label}</div>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* Testimonials */}
    <Section bg={colors.light}>
      <SectionTitle>What Our Students Say</SectionTitle>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
        {testimonials.map((t, i) => (
          <motion.div key={i} variants={fadeUp}
            style={{ background: colors.white, padding: 28, borderRadius: 10, boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
            <p style={{ fontSize: 14, color: '#555', lineHeight: 1.7, marginBottom: 14, fontStyle: 'italic' }}>"{t.text}"</p>
            <p style={{ fontWeight: 600, color: colors.primary, fontSize: 15 }}>{t.name}</p>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* CTA */}
    <Section bg={`linear-gradient(135deg, ${colors.primary}, #2D4A9E)`} style={{ textAlign: 'center' }}>
      <motion.h2 variants={fadeUp} style={{ fontFamily: fonts.heading, fontSize: 32, color: colors.white, marginBottom: 16 }}>Begin Your Journey at Westfield</motion.h2>
      <motion.p variants={fadeUp} style={{ fontSize: 16, color: '#CBD5E1', marginBottom: 28 }}>Applications are now open for the upcoming academic year.</motion.p>
      <motion.button variants={fadeUp} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
        style={{ background: colors.gold, color: colors.primary, border: 'none', padding: '14px 40px', borderRadius: 6, fontSize: 16, fontWeight: 700, cursor: 'pointer' }}>
        Apply Now
      </motion.button>
    </Section>

    {/* Footer */}
    <footer style={{ background: '#0F1D45', color: '#94A3B8', padding: '40px 20px', textAlign: 'center', fontFamily: fonts.body, fontSize: 14 }}>
      <p style={{ color: colors.gold, fontFamily: fonts.heading, fontSize: 18, marginBottom: 10 }}>Westfield University</p>
      <p>1892 Academic Drive, Westfield, MA 01085</p>
      <p style={{ marginTop: 6 }}>admissions@westfield.edu | (413) 555-1892</p>
      <p style={{ marginTop: 16, fontSize: 12 }}>&copy; {new Date().getFullYear()} Westfield University. All rights reserved.</p>
    </footer>
  </div>
);

export default UniversityTemplate;
