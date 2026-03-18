import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiBook, FiAward, FiUsers, FiCalendar, FiMail, FiMapPin, FiStar, FiDownload, FiFileText, FiClock, FiSend } from 'react-icons/fi';

const colors = { blue: '#3D5A80', orange: '#EE6C4D', cream: '#FDF0D5', teal: '#457B9D', dark: '#293241', muted: '#777' };
const fonts = { heading: "'Montserrat', sans-serif", body: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

const subjects = [
  { name: 'Mathematics', color: colors.blue, icon: '📐', desc: 'Algebra, Calculus, Statistics, and Applied Mathematics.' },
  { name: 'Science', color: colors.teal, icon: '🔬', desc: 'Physics, Chemistry, and Environmental Science.' },
  { name: 'English', color: colors.orange, icon: '📚', desc: 'Literature, Creative Writing, and Composition.' },
  { name: 'History', color: '#8B6914', icon: '🏛️', desc: 'World History, American History, and Civics.' },
];

const experience = [
  { year: '2024', title: 'Department Head', school: 'Lincoln Academy', desc: 'Leading the STEM department with 12 faculty members.' },
  { year: '2019', title: 'Senior Teacher', school: 'Lincoln Academy', desc: 'Advanced placement courses and curriculum development.' },
  { year: '2015', title: 'Teacher', school: 'Riverside High', desc: 'Mathematics and Science for grades 9-12.' },
  { year: '2012', title: 'Teaching Fellow', school: 'Stanford University', desc: 'Graduate teaching assistant in Applied Mathematics.' },
];

const achievements = [
  { title: 'National Teacher of the Year', year: '2023', org: 'NEA' },
  { title: 'STEM Excellence Award', year: '2022', org: 'State Dept. of Education' },
  { title: 'Published Author', year: '2021', org: '"Making Math Fun" - Penguin Education' },
  { title: 'PhD in Mathematics Education', year: '2018', org: 'Stanford University' },
];

const resources = [
  { title: 'Calculus Study Guide', type: 'PDF', pages: '45 pages' },
  { title: 'Physics Lab Manual', type: 'PDF', pages: '62 pages' },
  { title: 'SAT Math Prep', type: 'PDF', pages: '120 pages' },
  { title: 'Creative Writing Prompts', type: 'PDF', pages: '28 pages' },
];

const testimonials = [
  { name: 'Emma T.', role: 'Former Student', text: 'Ms. Brooks made calculus actually enjoyable. Her passion for teaching is contagious!', rating: 5 },
  { name: 'David & Karen L.', role: 'Parents', text: 'Our son\'s grades improved dramatically. Ms. Brooks goes above and beyond for every student.', rating: 5 },
  { name: 'Principal James H.', role: 'School Admin', text: 'Rachel is the kind of educator every school dreams of having. Truly exceptional.', rating: 5 },
];

export default function TeacherTemplate() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  return (
    <div style={{ fontFamily: fonts.body, color: '#444', background: colors.cream }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', background: `linear-gradient(135deg, ${colors.dark} 0%, ${colors.blue} 100%)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 20px' }}>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div style={{ display: 'inline-flex', gap: '8px', marginBottom: '24px' }}>
            {['STEM', 'AP Certified', 'PhD'].map(tag => (
              <span key={tag} style={{ padding: '6px 16px', borderRadius: '20px', background: `${colors.orange}20`, color: colors.orange, fontSize: '12px', fontWeight: 600 }}>{tag}</span>
            ))}
          </div>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(36px, 7vw, 64px)', color: '#fff', fontWeight: 800, lineHeight: 1.1, marginBottom: '12px' }}>Ms. Rachel Brooks</h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '20px', marginBottom: '8px' }}>Mathematics & Science Educator</p>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '16px', maxWidth: '500px', margin: '0 auto 40px' }}>Inspiring Minds, Shaping Futures</p>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 40px', borderRadius: '50px', background: colors.orange, color: '#fff', fontFamily: fonts.body, fontSize: '15px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>Get In Touch</motion.button>
        </motion.div>
      </section>

      {/* About */}
      <section style={{ padding: '100px 20px', maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span style={{ color: colors.orange, fontSize: '13px', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: 600 }}>About Me</span>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '36px', fontWeight: 800, color: colors.dark, margin: '12px 0 24px' }}>Teaching Philosophy</h2>
          <p style={{ color: colors.muted, lineHeight: 1.9, fontSize: '16px' }}>With over 12 years in education, I believe every student has the potential to excel. My approach combines rigorous academics with creative engagement, making complex subjects accessible and even enjoyable. I'm passionate about creating inclusive classrooms where curiosity thrives and every voice matters.</p>
        </motion.div>
      </section>

      {/* Subjects */}
      <section style={{ padding: '100px 20px', background: '#fff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Subjects</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '24px' }}>
            {subjects.map((s, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -6 }} style={{ padding: '32px', borderRadius: '16px', background: colors.cream, boxShadow: '0 4px 20px rgba(0,0,0,0.04)', borderTop: `4px solid ${s.color}` }}>
                <div style={{ fontSize: '36px', marginBottom: '16px' }}>{s.icon}</div>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '20px', fontWeight: 700, color: colors.dark, marginBottom: '8px' }}>{s.name}</h3>
                <p style={{ color: colors.muted, fontSize: '14px', lineHeight: 1.7 }}>{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section style={{ padding: '100px 20px', maxWidth: 800, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Experience</h2>
        </motion.div>
        {experience.map((e, i) => (
          <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', gap: '24px', marginBottom: '32px' }}>
            <div style={{ minWidth: '70px', padding: '8px 14px', borderRadius: '8px', background: `${colors.blue}12`, color: colors.blue, fontFamily: fonts.heading, fontSize: '14px', fontWeight: 700, textAlign: 'center', height: 'fit-content' }}>{e.year}</div>
            <div style={{ borderLeft: `2px solid ${colors.cream}`, paddingLeft: '24px', paddingBottom: '24px' }}>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '16px', fontWeight: 700, color: colors.dark }}>{e.title}</h3>
              <div style={{ color: colors.orange, fontSize: '13px', fontWeight: 600, marginBottom: '4px' }}>{e.school}</div>
              <p style={{ color: colors.muted, fontSize: '14px' }}>{e.desc}</p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Achievements */}
      <section style={{ padding: '100px 20px', background: colors.dark }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: '#fff' }}>Achievements</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
            {achievements.map((a, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -6 }} style={{ padding: '28px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', borderLeft: `3px solid ${colors.orange}`, textAlign: 'center' }}>
                <FiAward size={24} style={{ color: colors.orange, marginBottom: '12px' }} />
                <h3 style={{ fontFamily: fonts.heading, fontSize: '15px', fontWeight: 700, color: '#fff', marginBottom: '6px' }}>{a.title}</h3>
                <div style={{ color: colors.orange, fontSize: '12px', fontWeight: 600 }}>{a.year}</div>
                <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '12px', marginTop: '4px' }}>{a.org}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section style={{ padding: '100px 20px', maxWidth: 700, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Free Resources</h2>
        </motion.div>
        {resources.map((r, i) => (
          <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ background: '#fff', x: 5 }} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', borderRadius: '12px', marginBottom: '8px', transition: 'all 0.3s', cursor: 'pointer' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <FiFileText size={20} style={{ color: colors.blue }} />
              <div>
                <div style={{ fontWeight: 600, color: colors.dark, fontSize: '15px' }}>{r.title}</div>
                <div style={{ color: colors.muted, fontSize: '12px' }}>{r.type} · {r.pages}</div>
              </div>
            </div>
            <FiDownload size={18} style={{ color: colors.orange }} />
          </motion.div>
        ))}
      </section>

      {/* Testimonials */}
      <section style={{ padding: '100px 20px', background: '#fff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>What People Say</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {testimonials.map((t, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ padding: '32px', borderRadius: '16px', background: colors.cream, borderTop: `3px solid ${colors.orange}` }}>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '12px' }}>{[...Array(t.rating)].map((_, j) => <FiStar key={j} size={14} style={{ color: colors.orange, fill: colors.orange }} />)}</div>
                <p style={{ color: '#555', lineHeight: 1.8, fontStyle: 'italic', marginBottom: '16px' }}>"{t.text}"</p>
                <div style={{ fontWeight: 600, color: colors.dark, fontSize: '14px' }}>{t.name}</div>
                <div style={{ color: colors.muted, fontSize: '12px' }}>{t.role}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section style={{ padding: '100px 20px', background: colors.cream }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Contact Me</h2>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '14px', background: '#fff', padding: '36px', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
            <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ padding: '14px', borderRadius: '10px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px' }} />
            <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ padding: '14px', borderRadius: '10px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px' }} />
            <textarea placeholder="Your message" rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ padding: '14px', borderRadius: '10px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px', resize: 'vertical' }} />
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ padding: '16px', borderRadius: '10px', background: colors.blue, color: '#fff', fontFamily: fonts.body, fontSize: '15px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>Send Message</motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', background: colors.dark, textAlign: 'center' }}>
        <div style={{ fontFamily: fonts.heading, fontSize: '22px', fontWeight: 800, color: '#fff', marginBottom: '8px' }}>Ms. Rachel Brooks</div>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px', marginBottom: '8px' }}>Mathematics & Science Educator · Lincoln Academy</p>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px' }}>© 2024 Rachel Brooks. All rights reserved.</p>
      </footer>
    </div>
  );
}
