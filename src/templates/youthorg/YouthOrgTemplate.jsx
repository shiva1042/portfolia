import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiBookOpen, FiCode, FiMusic, FiStar, FiActivity, FiCalendar, FiMapPin, FiHeart, FiSend, FiArrowRight, FiAward } from 'react-icons/fi';

const colors = { purple: '#7C3AED', yellow: '#FACC15', white: '#FFFFFF', dark: '#1E1B4B', text: '#444', muted: '#777', cream: '#FAF5FF' };
const fonts = { heading: "'Montserrat', sans-serif", body: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

const programs = [
  { icon: <FiUsers />, title: 'Mentoring', desc: 'One-on-one guidance from professionals who care about youth success.', color: colors.purple },
  { icon: <FiBookOpen />, title: 'After-School', desc: 'Safe, enriching programs with homework help and creative activities.', color: colors.yellow },
  { icon: <FiCode />, title: 'STEM', desc: 'Coding, robotics, and science labs that spark curiosity and innovation.', color: colors.purple },
  { icon: <FiMusic />, title: 'Arts', desc: 'Music, visual arts, and theater programs for creative expression.', color: colors.yellow },
  { icon: <FiStar />, title: 'Leadership', desc: 'Building confident leaders through workshops and community projects.', color: colors.purple },
  { icon: <FiActivity />, title: 'Sports', desc: 'Team sports and fitness programs promoting health and teamwork.', color: colors.yellow },
];

const impactStories = [
  { name: 'Jayden\'s Journey', text: 'From struggling in school to earning a full STEM scholarship, Jayden credits our mentoring program for turning his life around.', gradient: 'linear-gradient(135deg, #7C3AED, #FACC15)' },
  { name: 'Maya\'s Art', text: 'Maya discovered her passion for painting in our arts program and recently had her work featured in a city-wide gallery exhibition.', gradient: 'linear-gradient(135deg, #1E1B4B, #7C3AED)' },
  { name: 'Team Champions', text: 'Our basketball team went from zero wins to regional champions, learning discipline and teamwork along the way.', gradient: 'linear-gradient(135deg, #FACC15, #7C3AED)' },
];

const events = [
  { title: 'Spring Talent Show', date: 'April 12, 2025', location: 'Community Auditorium', type: 'Performance' },
  { title: 'STEM Fair 2025', date: 'May 3, 2025', location: 'Innovation Center', type: 'Competition' },
  { title: 'Youth Leadership Summit', date: 'May 24, 2025', location: 'City Convention Hall', type: 'Conference' },
  { title: 'Summer Camp Kickoff', date: 'June 14, 2025', location: 'Main Campus', type: 'Camp' },
];

const testimonials = [
  { name: 'Sarah M.', role: 'Parent', text: 'BrightFutures has been a game-changer for my daughter. She is more confident and excited about learning than ever before.' },
  { name: 'Coach Davis', role: 'Volunteer Mentor', text: 'Watching these kids grow and believe in themselves is the most rewarding experience of my life.' },
  { name: 'Aisha K.', role: 'Youth Alumni', text: 'This program gave me opportunities I never thought possible. Now I am studying engineering at a top university.' },
];

export default function YouthOrgTemplate() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  return (
    <div style={{ fontFamily: fonts.body, color: colors.text, background: colors.cream }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', background: `linear-gradient(135deg, ${colors.dark} 0%, ${colors.purple} 100%)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 20px', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 70% 30%, rgba(250,204,21,0.15) 0%, transparent 50%)' }} />
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={{ position: 'relative', zIndex: 1, maxWidth: 750 }}>
          <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: `${colors.yellow}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}><FiStar size={28} style={{ color: colors.yellow }} /></div>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(36px, 7vw, 64px)', color: '#fff', fontWeight: 800, lineHeight: 1.1, marginBottom: '16px' }}>BrightFutures</h1>
          <p style={{ color: colors.yellow, fontSize: '20px', fontWeight: 600, fontFamily: fonts.heading, marginBottom: '12px' }}>Empowering the Next Generation</p>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '17px', lineHeight: 1.7, marginBottom: '40px' }}>Inspiring young people to dream big, work hard, and create positive change in their communities.</p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 40px', borderRadius: '50px', background: colors.yellow, color: colors.dark, fontFamily: fonts.body, fontSize: '15px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>Join Our Programs</motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 40px', borderRadius: '50px', background: 'transparent', border: '2px solid rgba(255,255,255,0.3)', color: '#fff', fontFamily: fonts.body, fontSize: '15px', fontWeight: 700, cursor: 'pointer' }}>Become a Mentor</motion.button>
          </div>
        </motion.div>
      </section>

      {/* About */}
      <section style={{ padding: '100px 20px', maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span style={{ color: colors.purple, fontSize: '13px', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: 600 }}>About Us</span>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '36px', fontWeight: 800, color: colors.dark, margin: '12px 0 24px' }}>Where Every Young Person Thrives</h2>
          <p style={{ color: colors.muted, lineHeight: 1.9, fontSize: '16px' }}>BrightFutures has been transforming young lives since 2012. We provide mentoring, education, and enrichment programs that help youth ages 8-18 discover their potential, build essential skills, and become leaders in their communities. Our holistic approach addresses academic, social, and emotional growth.</p>
        </motion.div>
      </section>

      {/* Programs */}
      <section style={{ padding: '100px 20px', background: '#fff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Our Programs</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
            {programs.map((p, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -8 }} style={{ padding: '32px', borderRadius: '16px', background: colors.cream, boxShadow: '0 4px 20px rgba(0,0,0,0.05)', borderLeft: `4px solid ${p.color}` }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: `${p.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: p.color, fontSize: '22px', marginBottom: '18px' }}>{p.icon}</div>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '20px', fontWeight: 700, color: colors.dark, marginBottom: '10px' }}>{p.title}</h3>
                <p style={{ color: colors.muted, fontSize: '14px', lineHeight: 1.7 }}>{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stories */}
      <section style={{ padding: '100px 20px', maxWidth: 1100, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Impact Stories</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {impactStories.map((s, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -6 }} style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
              <div style={{ height: '160px', background: s.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><FiAward size={36} style={{ color: 'rgba(255,255,255,0.25)' }} /></div>
              <div style={{ padding: '24px', background: '#fff' }}>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '18px', fontWeight: 700, color: colors.dark, marginBottom: '10px' }}>{s.name}</h3>
                <p style={{ color: colors.muted, fontSize: '14px', lineHeight: 1.7 }}>{s.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: '60px 20px', background: colors.purple }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', textAlign: 'center' }}>
          {[{ num: '10,000+', label: 'Youth Served' }, { num: '800+', label: 'Active Mentors' }, { num: '25+', label: 'Programs Offered' }].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <div style={{ fontFamily: fonts.heading, fontSize: '40px', fontWeight: 800, color: '#fff' }}>{s.num}</div>
              <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: '14px' }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Events */}
      <section style={{ padding: '100px 20px', maxWidth: 800, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Upcoming Events</h2>
        </motion.div>
        {events.map((e, i) => (
          <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ x: 5 }} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px', borderBottom: '1px solid #eee', cursor: 'pointer' }}>
            <div>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '18px', fontWeight: 700, color: colors.dark, marginBottom: '6px' }}>{e.title}</h3>
              <div style={{ display: 'flex', gap: '16px', color: colors.muted, fontSize: '13px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><FiCalendar size={12} /> {e.date}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><FiMapPin size={12} /> {e.location}</span>
              </div>
            </div>
            <span style={{ padding: '6px 14px', borderRadius: '20px', background: `${colors.purple}15`, color: colors.purple, fontSize: '12px', fontWeight: 600 }}>{e.type}</span>
          </motion.div>
        ))}
      </section>

      {/* Volunteer Signup */}
      <section style={{ padding: '80px 20px', background: `linear-gradient(135deg, ${colors.dark}, ${colors.purple})`, textAlign: 'center' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ maxWidth: 600, margin: '0 auto' }}>
          <FiHeart size={40} style={{ color: colors.yellow, marginBottom: '20px' }} />
          <h2 style={{ fontFamily: fonts.heading, fontSize: '36px', fontWeight: 800, color: '#fff', marginBottom: '16px' }}>Become a Volunteer</h2>
          <p style={{ color: 'rgba(255,255,255,0.65)', marginBottom: '32px', lineHeight: 1.7 }}>Share your time and talent to help shape the leaders of tomorrow. Every hour makes a difference.</p>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '18px 50px', borderRadius: '50px', background: colors.yellow, color: colors.dark, fontFamily: fonts.body, fontSize: '16px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>Sign Up Today</motion.button>
        </motion.div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '100px 20px', background: '#fff' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>What People Say</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {testimonials.map((t, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ padding: '32px', borderRadius: '16px', background: colors.cream, boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
                <p style={{ color: colors.text, fontSize: '14px', lineHeight: 1.8, marginBottom: '20px', fontStyle: 'italic' }}>"{t.text}"</p>
                <div style={{ fontFamily: fonts.heading, fontSize: '15px', fontWeight: 700, color: colors.dark }}>{t.name}</div>
                <div style={{ color: colors.purple, fontSize: '12px', fontWeight: 600 }}>{t.role}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section style={{ padding: '100px 20px', background: colors.cream }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Get In Touch</h2>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ padding: '14px', borderRadius: '10px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px' }} />
            <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ padding: '14px', borderRadius: '10px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px' }} />
            <textarea placeholder="Your message..." rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ padding: '14px', borderRadius: '10px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px', resize: 'vertical' }} />
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ padding: '16px', borderRadius: '10px', background: colors.purple, color: '#fff', fontFamily: fonts.body, fontSize: '15px', fontWeight: 700, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}><FiSend size={16} /> Send Message</motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', background: colors.dark, textAlign: 'center' }}>
        <div style={{ fontFamily: fonts.heading, fontSize: '24px', fontWeight: 800, color: '#fff', marginBottom: '12px' }}>BrightFutures</div>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px', marginBottom: '8px' }}>Empowering youth to build a brighter tomorrow.</p>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px' }}>&copy; 2025 BrightFutures Youth Organization. All rights reserved.</p>
      </footer>
    </div>
  );
}
