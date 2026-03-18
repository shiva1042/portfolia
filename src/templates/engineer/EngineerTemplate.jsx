import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiGithub, FiExternalLink, FiMail, FiSend, FiMapPin, FiLinkedin,
  FiTwitter, FiCode, FiTerminal, FiCpu, FiDatabase, FiGlobe,
  FiStar, FiGitBranch, FiGitPullRequest, FiArrowRight, FiPhone,
  FiBriefcase, FiCalendar, FiChevronRight
} from 'react-icons/fi';

const colors = {
  dark: '#0F172A',
  darkCard: '#1E293B',
  cyan: '#22D3EE',
  purple: '#A855F7',
  white: '#FFFFFF',
  gray: '#94A3B8',
  lightGray: '#CBD5E1',
  border: '#334155',
};

const fonts = {
  heading: "'Montserrat', sans-serif",
  body: "'Poppins', sans-serif",
  mono: "'Fira Code', 'Courier New', monospace",
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const Section = ({ children, style, id }) => (
  <section id={id} style={{ padding: '100px 20px', maxWidth: 1200, margin: '0 auto', ...style }}>
    {children}
  </section>
);

const SectionTitle = ({ title, subtitle }) => (
  <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 60 }}>
    <h2 style={{ fontFamily: fonts.heading, fontSize: 36, fontWeight: 700, color: colors.white, marginBottom: 12 }}>{title}</h2>
    <div style={{ width: 60, height: 4, background: `linear-gradient(90deg, ${colors.cyan}, ${colors.purple})`, margin: '0 auto 16px', borderRadius: 2 }} />
    {subtitle && <p style={{ fontFamily: fonts.body, fontSize: 16, color: colors.gray, maxWidth: 600, margin: '0 auto' }}>{subtitle}</p>}
  </motion.div>
);

const techStack = ['React', 'TypeScript', 'Node.js', 'Python', 'Go', 'PostgreSQL', 'Redis', 'Docker', 'AWS', 'GraphQL', 'Next.js', 'Tailwind CSS'];

const projects = [
  { title: 'CloudSync API', desc: 'High-performance REST/GraphQL API handling 10K req/s with auto-scaling.', tags: ['Go', 'gRPC', 'K8s'], stars: 342 },
  { title: 'DevBoard', desc: 'Real-time developer dashboard with CI/CD monitoring and alerts.', tags: ['React', 'WebSocket', 'D3'], stars: 218 },
  { title: 'ML Pipeline', desc: 'End-to-end machine learning pipeline with automated retraining.', tags: ['Python', 'TensorFlow', 'Airflow'], stars: 156 },
  { title: 'SecureVault', desc: 'Zero-knowledge encrypted file storage with client-side encryption.', tags: ['Rust', 'WebAssembly', 'AES-256'], stars: 489 },
  { title: 'QueryForge', desc: 'Visual SQL query builder with schema introspection and optimization.', tags: ['TypeScript', 'PostgreSQL', 'React'], stars: 127 },
  { title: 'NetMesh', desc: 'Service mesh implementation with distributed tracing and load balancing.', tags: ['Go', 'Envoy', 'Prometheus'], stars: 276 },
];

const skills = [
  { name: 'JavaScript / TypeScript', level: 95 },
  { name: 'React / Next.js', level: 92 },
  { name: 'Node.js / Express', level: 90 },
  { name: 'Python', level: 85 },
  { name: 'Go', level: 78 },
  { name: 'DevOps / Cloud', level: 82 },
];

const experience = [
  { role: 'Senior Software Engineer', company: 'TechCorp', period: '2022 – Present', desc: 'Lead a team of 6 engineers building microservices handling 50M daily transactions.' },
  { role: 'Software Engineer', company: 'DataFlow Inc.', period: '2019 – 2022', desc: 'Built real-time data processing pipelines and internal tooling for analytics.' },
  { role: 'Junior Developer', company: 'StartupXYZ', period: '2017 – 2019', desc: 'Full-stack development on the core product, growing from 0 to 100K users.' },
];

const openSource = [
  { name: 'react-virtual-table', desc: 'Virtualized table component for large datasets', stars: 1240, prs: 86 },
  { name: 'go-cache-layer', desc: 'Distributed caching middleware with TTL support', stars: 890, prs: 42 },
  { name: 'ts-schema-gen', desc: 'TypeScript type generator from JSON Schema', stars: 567, prs: 31 },
];

const EngineerTemplate = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); alert('Message sent!'); setForm({ name: '', email: '', message: '' }); };

  const inputStyle = { width: '100%', padding: '14px 16px', background: colors.darkCard, border: `1px solid ${colors.border}`, borderRadius: 8, fontFamily: fonts.mono, fontSize: 14, color: colors.white, outline: 'none', boxSizing: 'border-box' };

  return (
    <div style={{ fontFamily: fonts.body, background: colors.dark, color: colors.white, overflowX: 'hidden' }}>
      {/* Hero */}
      <section style={{ padding: '140px 20px 120px', textAlign: 'center', position: 'relative' }}>
        <motion.div variants={fadeUp} initial="hidden" animate="visible" style={{ maxWidth: 800, margin: '0 auto' }}>
          <div style={{ fontFamily: fonts.mono, fontSize: 14, color: colors.cyan, marginBottom: 20 }}>
            <FiTerminal size={16} style={{ verticalAlign: 'middle', marginRight: 8 }} />~/portfolio $<span style={{ animation: 'blink 1s infinite' }}> _</span>
          </div>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 52, fontWeight: 800, lineHeight: 1.2, marginBottom: 20 }}>
            Hi, I'm <span style={{ color: colors.cyan }}>Alex Chen</span>
            <br />Full Stack Developer
          </h1>
          <p style={{ fontSize: 18, color: colors.gray, maxWidth: 560, margin: '0 auto 36px' }}>I build performant, scalable systems and craft intuitive user experiences with modern technologies.</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 16 }}>
            <a href="#projects" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '16px 32px', background: `linear-gradient(135deg, ${colors.cyan}, ${colors.purple})`, color: colors.dark, fontFamily: fonts.heading, fontWeight: 700, fontSize: 15, borderRadius: 8, textDecoration: 'none' }}>View Projects <FiArrowRight /></a>
            <a href="https://github.com" target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '16px 32px', border: `2px solid ${colors.border}`, color: colors.white, fontFamily: fonts.heading, fontWeight: 700, fontSize: 15, borderRadius: 8, textDecoration: 'none' }}><FiGithub /> GitHub</a>
          </div>
        </motion.div>
      </section>

      {/* About + Tech Stack */}
      <Section id="about">
        <SectionTitle title="About Me" subtitle="Passionate about building tools developers love and systems that scale." />
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 40 }}>
          <p style={{ fontSize: 16, color: colors.gray, lineHeight: 1.8, maxWidth: 700, margin: '0 auto' }}>With 7+ years of experience in software engineering, I specialize in distributed systems, API design, and frontend architecture. I contribute to open source and believe in writing clean, well-tested code.</p>
        </motion.div>
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12 }}>
          {techStack.map((t, i) => (
            <motion.span key={i} variants={fadeUp} style={{ padding: '8px 18px', background: colors.darkCard, border: `1px solid ${colors.border}`, borderRadius: 20, fontFamily: fonts.mono, fontSize: 13, color: colors.cyan }}>
              {t}
            </motion.span>
          ))}
        </motion.div>
      </Section>

      {/* Projects */}
      <section id="projects" style={{ background: colors.darkCard, padding: '100px 20px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <SectionTitle title="Projects" subtitle="A selection of things I've built and shipped." />
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
            {projects.map((p, i) => (
              <motion.div key={i} variants={fadeUp} whileHover={{ y: -6, borderColor: colors.cyan }} style={{ background: colors.dark, padding: 32, borderRadius: 12, border: `1px solid ${colors.border}`, transition: 'border-color 0.3s' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <FiCode size={24} color={colors.purple} />
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, color: colors.gray }}><FiStar size={14} /> {p.stars}</span>
                    <a href="#" style={{ color: colors.gray }}><FiGithub size={16} /></a>
                    <a href="#" style={{ color: colors.gray }}><FiExternalLink size={16} /></a>
                  </div>
                </div>
                <h3 style={{ fontFamily: fonts.heading, fontSize: 20, fontWeight: 700, marginBottom: 10 }}>{p.title}</h3>
                <p style={{ fontSize: 14, color: colors.gray, lineHeight: 1.7, marginBottom: 16 }}>{p.desc}</p>
                <div style={{ display: 'flex', gap: 8 }}>
                  {p.tags.map((tag, j) => (
                    <span key={j} style={{ padding: '4px 10px', fontSize: 11, fontFamily: fonts.mono, color: colors.cyan, background: 'rgba(34,211,238,0.1)', borderRadius: 4 }}>{tag}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Skills */}
      <Section id="skills">
        <SectionTitle title="Skills" subtitle="Technologies I work with daily." />
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ maxWidth: 700, margin: '0 auto' }}>
          {skills.map((s, i) => (
            <motion.div key={i} variants={fadeUp} style={{ marginBottom: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontFamily: fonts.mono, fontSize: 14, color: colors.lightGray }}>{s.name}</span>
                <span style={{ fontFamily: fonts.mono, fontSize: 13, color: colors.cyan }}>{s.level}%</span>
              </div>
              <div style={{ height: 8, background: colors.darkCard, borderRadius: 4, overflow: 'hidden' }}>
                <motion.div initial={{ width: 0 }} whileInView={{ width: `${s.level}%` }} transition={{ duration: 1, delay: i * 0.1 }} viewport={{ once: true }} style={{ height: '100%', background: `linear-gradient(90deg, ${colors.cyan}, ${colors.purple})`, borderRadius: 4 }} />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Experience */}
      <section style={{ background: colors.darkCard, padding: '100px 20px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <SectionTitle title="Experience" subtitle="Where I've worked and what I've built." />
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {experience.map((exp, i) => (
              <motion.div key={i} variants={fadeUp} style={{ display: 'flex', gap: 24, marginBottom: 40, paddingLeft: 24, borderLeft: `2px solid ${colors.border}`, position: 'relative' }}>
                <div style={{ position: 'absolute', left: -7, top: 4, width: 12, height: 12, borderRadius: '50%', background: colors.cyan }} />
                <div>
                  <div style={{ fontFamily: fonts.mono, fontSize: 12, color: colors.cyan, marginBottom: 4 }}>{exp.period}</div>
                  <h3 style={{ fontFamily: fonts.heading, fontSize: 20, fontWeight: 700, marginBottom: 4 }}>{exp.role}</h3>
                  <div style={{ fontSize: 14, color: colors.purple, marginBottom: 8 }}>{exp.company}</div>
                  <p style={{ fontSize: 14, color: colors.gray, lineHeight: 1.7 }}>{exp.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Open Source */}
      <Section id="oss">
        <SectionTitle title="Open Source" subtitle="Projects I maintain and contribute to." />
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
          {openSource.map((os, i) => (
            <motion.div key={i} variants={fadeUp} whileHover={{ y: -4 }} style={{ background: colors.darkCard, padding: 28, borderRadius: 12, border: `1px solid ${colors.border}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <FiGitBranch size={18} color={colors.purple} />
                <span style={{ fontFamily: fonts.mono, fontSize: 16, fontWeight: 600, color: colors.cyan }}>{os.name}</span>
              </div>
              <p style={{ fontSize: 14, color: colors.gray, marginBottom: 16, lineHeight: 1.6 }}>{os.desc}</p>
              <div style={{ display: 'flex', gap: 20, fontSize: 13, color: colors.gray }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><FiStar size={14} color={colors.cyan} /> {os.stars}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><FiGitPullRequest size={14} color={colors.purple} /> {os.prs} PRs</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Contact */}
      <section id="contact" style={{ background: colors.darkCard, padding: '100px 20px' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <SectionTitle title="Get in Touch" subtitle="Have a project in mind? Let's build something together." />
          <motion.form variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <input name="name" value={form.name} onChange={handleChange} placeholder="// your name" required style={inputStyle} />
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="// your email" required style={inputStyle} />
            <textarea name="message" value={form.message} onChange={handleChange} placeholder="// your message" rows={5} required style={{ ...inputStyle, resize: 'vertical' }} />
            <button type="submit" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '16px 36px', background: `linear-gradient(135deg, ${colors.cyan}, ${colors.purple})`, color: colors.dark, fontFamily: fonts.heading, fontWeight: 700, fontSize: 15, border: 'none', borderRadius: 8, cursor: 'pointer' }}>Send Message <FiSend size={16} /></button>
          </motion.form>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginTop: 48 }}>
            {[{ icon: <FiGithub size={20} />, href: '#' }, { icon: <FiLinkedin size={20} />, href: '#' }, { icon: <FiTwitter size={20} />, href: '#' }, { icon: <FiMail size={20} />, href: '#' }].map((s, i) => (
              <a key={i} href={s.href} style={{ width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', border: `1px solid ${colors.border}`, color: colors.gray, textDecoration: 'none' }}>{s.icon}</a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: '#0A1120', padding: '40px 20px', textAlign: 'center' }}>
        <p style={{ fontFamily: fonts.mono, fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>
          <FiTerminal size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} />
          &copy; {new Date().getFullYear()} Alex Chen. Built with React &amp; caffeine.
        </p>
      </footer>
    </div>
  );
};

export default EngineerTemplate;
