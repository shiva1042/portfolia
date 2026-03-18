import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiCode, FiTerminal, FiCpu, FiLayers, FiDatabase, FiGlobe, FiMail, FiSend, FiBookOpen, FiCalendar, FiExternalLink, FiLinkedin, FiTwitter, FiArrowRight } from 'react-icons/fi';

const colors = { dark: '#0D1117', green: '#00E676', blue: '#2196F3', gray: '#8B949E', card: '#161B22', border: '#30363D' };
const fonts = { heading: "'Montserrat', sans-serif", body: "'Poppins', sans-serif", mono: "'Fira Code', 'Courier New', monospace" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

const techStack = [
  { name: 'React', color: '#61DAFB' }, { name: 'Node.js', color: '#68A063' }, { name: 'Python', color: '#3776AB' },
  { name: 'TypeScript', color: '#3178C6' }, { name: 'PostgreSQL', color: '#336791' }, { name: 'Docker', color: '#2496ED' },
  { name: 'AWS', color: '#FF9900' }, { name: 'GraphQL', color: '#E535AB' }, { name: 'Redis', color: '#DC382D' },
  { name: 'MongoDB', color: '#47A248' }, { name: 'Git', color: '#F05032' }, { name: 'Tailwind', color: '#38BDF8' },
];

const projects = [
  { title: 'CloudSync Dashboard', desc: 'Real-time cloud infrastructure monitoring with WebSocket feeds.', tags: ['React', 'Node.js', 'WebSocket'], gradient: `linear-gradient(135deg, ${colors.green}30, ${colors.blue}30)` },
  { title: 'DevFlow CLI', desc: 'CLI toolkit for automating development workflows and deployments.', tags: ['Python', 'Docker', 'Bash'], gradient: `linear-gradient(135deg, ${colors.blue}30, #9C27B0aa)` },
  { title: 'DataVault API', desc: 'High-performance REST API with caching and rate limiting.', tags: ['Node.js', 'Redis', 'PostgreSQL'], gradient: `linear-gradient(135deg, #FF572230, ${colors.green}30)` },
  { title: 'PixelForge', desc: 'Browser-based image editor with AI-powered enhancements.', tags: ['TypeScript', 'Canvas', 'TensorFlow'], gradient: `linear-gradient(135deg, #9C27B030, ${colors.blue}30)` },
];

const experience = [
  { year: '2023 - Present', role: 'Senior Frontend Engineer', company: 'TechNova Inc.', desc: 'Lead a team of 6 building micro-frontend architecture.' },
  { year: '2021 - 2023', role: 'Full Stack Developer', company: 'CodeBase Studios', desc: 'Built scalable APIs serving 2M+ requests/day.' },
  { year: '2019 - 2021', role: 'Junior Developer', company: 'StartupXYZ', desc: 'Developed React SPAs and Node.js microservices.' },
];

const blogPosts = [
  { title: 'Building Performant React Apps in 2024', date: 'Mar 15, 2024', reads: '4.2K reads' },
  { title: 'The Complete Guide to Node.js Streams', date: 'Feb 28, 2024', reads: '3.8K reads' },
  { title: 'Why I Switched to TypeScript (and You Should Too)', date: 'Jan 10, 2024', reads: '6.1K reads' },
];

export default function DevPortfolioTemplate() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  return (
    <div style={{ fontFamily: fonts.body, color: colors.gray, background: colors.dark }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 20px', position: 'relative' }}>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={{ maxWidth: '700px' }}>
          <div style={{ fontFamily: fonts.mono, fontSize: '14px', color: colors.green, marginBottom: '20px', padding: '10px 24px', background: `${colors.green}10`, borderRadius: '8px', border: `1px solid ${colors.green}30`, display: 'inline-block' }}><FiTerminal style={{ marginRight: '8px', verticalAlign: 'middle' }} />console.log('Hello World')</div>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(36px, 6vw, 64px)', color: '#fff', fontWeight: 800, lineHeight: 1.1, marginBottom: '16px' }}>Frontend <span style={{ color: colors.green }}>Developer</span></h1>
          <p style={{ fontSize: '18px', color: colors.gray, maxWidth: '500px', margin: '0 auto 32px', lineHeight: 1.7 }}>I build pixel-perfect, accessible, and performant web experiences.</p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '14px 32px', borderRadius: '8px', background: colors.green, color: colors.dark, fontFamily: fonts.body, fontSize: '14px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>View Projects</motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '14px 32px', borderRadius: '8px', background: 'transparent', color: colors.green, fontFamily: fonts.body, fontSize: '14px', fontWeight: 700, border: `1px solid ${colors.green}`, cursor: 'pointer' }}>Download CV</motion.button>
          </div>
        </motion.div>
      </section>

      {/* About */}
      <section style={{ padding: '80px 20px', maxWidth: 900, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '32px', fontWeight: 800, color: '#fff', marginBottom: '24px' }}><span style={{ color: colors.green }}>~/</span>about</h2>
          <p style={{ fontSize: '16px', lineHeight: 1.8, color: colors.gray }}>Passionate developer with 5+ years of experience building web applications. I specialize in React ecosystems, performant UIs, and developer tooling. When not coding, I contribute to open-source and write technical articles.</p>
        </motion.div>
      </section>

      {/* Tech Stack */}
      <section style={{ padding: '80px 20px', background: colors.card }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ fontFamily: fonts.heading, fontSize: '32px', fontWeight: 800, color: '#fff', marginBottom: '40px' }}><span style={{ color: colors.green }}>~/</span>tech-stack</motion.h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            {techStack.map((t, i) => (
              <motion.span key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ padding: '8px 20px', borderRadius: '6px', background: `${t.color}15`, border: `1px solid ${t.color}40`, color: t.color, fontFamily: fonts.mono, fontSize: '13px', fontWeight: 500 }}>{t.name}</motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section style={{ padding: '80px 20px', maxWidth: 1100, margin: '0 auto' }}>
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ fontFamily: fonts.heading, fontSize: '32px', fontWeight: 800, color: '#fff', marginBottom: '40px' }}><span style={{ color: colors.green }}>~/</span>projects</motion.h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
          {projects.map((p, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -6 }} style={{ borderRadius: '12px', background: colors.card, border: `1px solid ${colors.border}`, overflow: 'hidden' }}>
              <div style={{ height: '140px', background: p.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><FiCode size={36} style={{ color: 'rgba(255,255,255,0.3)' }} /></div>
              <div style={{ padding: '20px' }}>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '16px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>{p.title}</h3>
                <p style={{ fontSize: '13px', color: colors.gray, lineHeight: 1.6, marginBottom: '12px' }}>{p.desc}</p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>{p.tags.map((tag, j) => <span key={j} style={{ padding: '3px 10px', borderRadius: '4px', background: `${colors.blue}15`, color: colors.blue, fontSize: '11px', fontFamily: fonts.mono }}>{tag}</span>)}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* GitHub Stats */}
      <section style={{ padding: '60px 20px', background: colors.card }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '24px', textAlign: 'center' }}>
          {[{ num: '1,247', label: 'Contributions' }, { num: '86', label: 'Repositories' }, { num: '520', label: 'Stars Earned' }, { num: '142', label: 'Pull Requests' }].map((s, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div style={{ fontFamily: fonts.mono, fontSize: '32px', fontWeight: 800, color: colors.green }}>{s.num}</div>
              <div style={{ color: colors.gray, fontSize: '13px' }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section style={{ padding: '80px 20px', maxWidth: 800, margin: '0 auto' }}>
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ fontFamily: fonts.heading, fontSize: '32px', fontWeight: 800, color: '#fff', marginBottom: '40px' }}><span style={{ color: colors.green }}>~/</span>experience</motion.h2>
        {experience.map((e, i) => (
          <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', gap: '24px', marginBottom: '32px', paddingBottom: '32px', borderBottom: i < experience.length - 1 ? `1px solid ${colors.border}` : 'none' }}>
            <div style={{ fontFamily: fonts.mono, fontSize: '12px', color: colors.green, minWidth: '130px', paddingTop: '4px' }}>{e.year}</div>
            <div>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '16px', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>{e.role}</h3>
              <div style={{ color: colors.blue, fontSize: '13px', marginBottom: '8px' }}>{e.company}</div>
              <p style={{ fontSize: '13px', color: colors.gray, lineHeight: 1.6 }}>{e.desc}</p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Blog */}
      <section style={{ padding: '80px 20px', background: colors.card }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ fontFamily: fonts.heading, fontSize: '32px', fontWeight: 800, color: '#fff', marginBottom: '40px' }}><span style={{ color: colors.green }}>~/</span>blog</motion.h2>
          {blogPosts.map((post, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ x: 8 }} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 0', borderBottom: `1px solid ${colors.border}`, cursor: 'pointer' }}>
              <div>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '15px', fontWeight: 600, color: '#fff', marginBottom: '4px' }}>{post.title}</h3>
                <span style={{ fontSize: '12px', color: colors.gray }}>{post.date} · {post.reads}</span>
              </div>
              <FiArrowRight style={{ color: colors.green, flexShrink: 0 }} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section style={{ padding: '80px 20px', maxWidth: 600, margin: '0 auto' }}>
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ fontFamily: fonts.heading, fontSize: '32px', fontWeight: 800, color: '#fff', marginBottom: '40px' }}><span style={{ color: colors.green }}>~/</span>contact</motion.h2>
        <motion.form variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {['name', 'email'].map(field => (
            <input key={field} type={field === 'email' ? 'email' : 'text'} placeholder={field.charAt(0).toUpperCase() + field.slice(1)} value={formData[field]} onChange={e => setFormData({ ...formData, [field]: e.target.value })} style={{ padding: '14px', borderRadius: '8px', background: colors.card, border: `1px solid ${colors.border}`, color: '#fff', fontFamily: fonts.mono, fontSize: '14px' }} />
          ))}
          <textarea placeholder="Message" rows={5} value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} style={{ padding: '14px', borderRadius: '8px', background: colors.card, border: `1px solid ${colors.border}`, color: '#fff', fontFamily: fonts.mono, fontSize: '14px', resize: 'vertical' }} />
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ padding: '14px', borderRadius: '8px', background: colors.green, color: colors.dark, fontFamily: fonts.body, fontSize: '14px', fontWeight: 700, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}><FiSend size={14} /> Send Message</motion.button>
        </motion.form>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', background: colors.card, textAlign: 'center', borderTop: `1px solid ${colors.border}` }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '16px' }}>{[FiGithub, FiLinkedin, FiTwitter].map((Icon, i) => <Icon key={i} size={18} style={{ color: colors.gray, cursor: 'pointer' }} />)}</div>
        <p style={{ fontFamily: fonts.mono, color: 'rgba(255,255,255,0.3)', fontSize: '12px' }}>// Built with React · &copy; 2024</p>
      </footer>
    </div>
  );
}
