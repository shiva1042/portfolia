import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiExternalLink,
  FiDownload, FiAward, FiBook, FiCode, FiUsers, FiStar, FiFileText,
  FiSend, FiChevronRight, FiBookOpen, FiCpu, FiHeart, FiGlobe,
  FiTerminal, FiDatabase, FiLayers, FiTarget,
} from 'react-icons/fi';

const colors = {
  primary: '#1d3557',
  accent: '#457b9d',
  light: '#a8dadc',
  highlight: '#e63946',
  bg: '#f1faee',
  white: '#ffffff',
  text: '#2b2d42',
  muted: '#6c757d',
};

const fonts = {
  heading: "'Montserrat', sans-serif",
  body: "'Poppins', sans-serif",
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: 'easeOut' },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

const projects = [
  {
    title: 'Neural Style Transfer App',
    description:
      'A deep learning application that applies artistic styles to photographs using convolutional neural networks. Built a custom VGG-19 based model with real-time preview capabilities.',
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=500&h=300&fit=crop',
    tech: ['Python', 'PyTorch', 'Flask', 'React'],
    github: '#',
    live: '#',
  },
  {
    title: 'Encrypted Chat Protocol',
    description:
      'End-to-end encrypted messaging system implementing the Signal Protocol. Features perfect forward secrecy, group messaging, and a custom key exchange mechanism.',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500&h=300&fit=crop',
    tech: ['Rust', 'WebSocket', 'Cryptography', 'Docker'],
    github: '#',
    live: '#',
  },
  {
    title: 'IoT Smart Campus System',
    description:
      'Designed and deployed a network of IoT sensors across campus to monitor energy consumption, occupancy, and environmental conditions with a real-time dashboard.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&h=300&fit=crop',
    tech: ['Arduino', 'MQTT', 'Node.js', 'Grafana'],
    github: '#',
    live: '#',
  },
  {
    title: 'Predictive Analytics Dashboard',
    description:
      'Machine learning pipeline for student performance prediction using ensemble methods. Achieved 94% accuracy with interpretable feature importance visualizations.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop',
    tech: ['Python', 'Scikit-learn', 'D3.js', 'PostgreSQL'],
    github: '#',
    live: '#',
  },
];

const technicalSkills = [
  { name: 'Python', level: 92 },
  { name: 'JavaScript / React', level: 88 },
  { name: 'Machine Learning', level: 85 },
  { name: 'Data Structures & Algorithms', level: 90 },
  { name: 'SQL & Databases', level: 80 },
  { name: 'C / C++', level: 75 },
  { name: 'Cloud & DevOps', level: 70 },
];

const softSkills = [
  'Problem Solving', 'Team Leadership', 'Technical Writing',
  'Public Speaking', 'Research Methodology', 'Agile / Scrum',
  'Critical Thinking', 'Time Management',
];

const research = [
  {
    title: 'Attention Mechanisms in Low-Resource NLP: A Comparative Study',
    journal: 'ACL Workshop on Underrepresented Languages',
    status: 'Published',
    year: '2025',
    abstract:
      'This paper presents a comparative analysis of various attention mechanisms applied to NLP tasks in low-resource language settings, demonstrating a 12% improvement in BLEU scores using our proposed hybrid approach.',
  },
  {
    title: 'Federated Learning for Privacy-Preserving Healthcare Analytics',
    journal: 'IEEE International Conference on Big Data',
    status: 'Under Review',
    year: '2026',
    abstract:
      'We propose a novel federated learning framework that enables collaborative model training across hospital systems without sharing patient data, maintaining differential privacy guarantees while achieving near-centralized accuracy.',
  },
];

const extracurriculars = [
  { icon: <FiCode size={22} />, title: 'CS Club President', desc: 'Leading a 150-member club, organizing weekly coding workshops and tech talks with industry professionals.' },
  { icon: <FiUsers size={22} />, title: 'Peer Tutor — Data Structures', desc: 'Tutoring 20+ students per semester in algorithms and data structures, maintaining a 4.8/5 feedback rating.' },
  { icon: <FiHeart size={22} />, title: 'Code for Community', desc: 'Volunteering as a developer for local nonprofits, building websites and automating workflows.' },
  { icon: <FiGlobe size={22} />, title: 'Hackathon Organizer', desc: 'Co-organizing the annual university hackathon with 300+ participants and $10k in prizes.' },
];

const achievements = [
  { icon: <FiAward size={22} />, title: "Dean's List — All Semesters", desc: 'Consistently maintained a GPA above 3.8 throughout the academic career.' },
  { icon: <FiStar size={22} />, title: '1st Place — HackMIT 2025', desc: 'Won first place among 200 teams for an AI-powered accessibility tool.' },
  { icon: <FiFileText size={22} />, title: 'AWS Certified Solutions Architect', desc: 'Earned professional certification demonstrating cloud architecture proficiency.' },
  { icon: <FiTarget size={22} />, title: 'NSF Research Fellowship', desc: 'Awarded the National Science Foundation fellowship for undergraduate research in AI.' },
];

const coursework = [
  'Advanced Algorithms', 'Machine Learning', 'Deep Learning',
  'Computer Vision', 'Distributed Systems', 'Database Systems',
  'Operating Systems', 'Natural Language Processing',
  'Linear Algebra', 'Probability & Statistics',
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */
const StudentTemplate = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); alert('Message sent — thank you!'); };

  /* shared section wrapper */
  const Section = ({ children, bg, id }) => (
    <section id={id} style={{ background: bg || colors.bg, padding: '100px 24px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>{children}</div>
    </section>
  );

  const SectionTitle = ({ children, light }) => (
    <motion.h2
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      style={{
        fontFamily: fonts.heading,
        fontSize: 36,
        fontWeight: 700,
        color: light ? colors.white : colors.primary,
        marginBottom: 12,
        textAlign: 'center',
      }}
    >
      {children}
    </motion.h2>
  );

  const SectionSubtitle = ({ children, light }) => (
    <motion.p
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      style={{
        fontFamily: fonts.body,
        fontSize: 16,
        color: light ? colors.light : colors.muted,
        textAlign: 'center',
        maxWidth: 600,
        margin: '0 auto 60px',
        lineHeight: 1.7,
      }}
    >
      {children}
    </motion.p>
  );

  /* ---- HERO ---- */
  const Hero = () => (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.accent} 100%)`,
        overflow: 'hidden',
        padding: '0 24px',
      }}
    >
      {/* animated geometric shapes */}
      {[120, 200, 80, 160, 100].map((size, i) => (
        <motion.div
          key={i}
          animate={{
            y: [0, -30, 0],
            x: [0, i % 2 === 0 ? 20 : -20, 0],
            rotate: [0, 360],
          }}
          transition={{ duration: 12 + i * 3, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            width: size,
            height: size,
            borderRadius: i % 2 === 0 ? '50%' : '12px',
            border: `2px solid rgba(168,218,220,${0.08 + i * 0.03})`,
            top: `${10 + i * 18}%`,
            left: `${5 + i * 20}%`,
            pointerEvents: 'none',
          }}
        />
      ))}

      <div style={{ textAlign: 'center', position: 'relative', zIndex: 2 }}>
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 120, delay: 0.2 }}
          style={{
            display: 'inline-block',
            background: colors.highlight,
            color: colors.white,
            fontFamily: fonts.body,
            fontSize: 13,
            fontWeight: 600,
            padding: '6px 18px',
            borderRadius: 20,
            marginBottom: 24,
            letterSpacing: 1,
          }}
        >
          GPA 3.92 / 4.0
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          style={{
            fontFamily: fonts.heading,
            fontSize: 'clamp(40px, 7vw, 72px)',
            fontWeight: 800,
            color: colors.white,
            lineHeight: 1.1,
            margin: '0 0 16px',
          }}
        >
          Jordan Mitchell
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          style={{
            fontFamily: fonts.body,
            fontSize: 'clamp(16px, 2.5vw, 22px)',
            color: colors.light,
            marginBottom: 8,
          }}
        >
          Computer Science &amp; Artificial Intelligence
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          style={{
            fontFamily: fonts.body,
            fontSize: 15,
            color: 'rgba(168,218,220,0.75)',
            marginBottom: 40,
          }}
        >
          Massachusetts Institute of Technology — Class of 2027
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <a href="#projects" style={heroBtnStyle}>
            View Projects <FiChevronRight />
          </a>
          <a href="#contact" style={{ ...heroBtnStyle, background: 'transparent', border: `2px solid ${colors.light}` }}>
            Get in Touch
          </a>
        </motion.div>
      </div>
    </section>
  );

  /* ---- ABOUT ---- */
  const About = () => (
    <Section id="about" bg={colors.white}>
      <SectionTitle>About Me</SectionTitle>
      <SectionSubtitle>Passionate about building intelligent systems that make a difference.</SectionSubtitle>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        style={{
          display: 'flex',
          gap: 48,
          alignItems: 'center',
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}
      >
        <motion.img
          variants={fadeUp}
          src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&h=400&fit=crop"
          alt="Jordan Mitchell"
          style={{
            width: 280,
            height: 280,
            borderRadius: 20,
            objectFit: 'cover',
            boxShadow: '0 20px 60px rgba(29,53,87,0.15)',
            flexShrink: 0,
          }}
        />
        <motion.div variants={fadeUp} style={{ flex: 1, minWidth: 280 }}>
          <p style={{ fontFamily: fonts.body, fontSize: 15, lineHeight: 1.85, color: colors.text, marginBottom: 20 }}>
            I am a <strong>junior</strong> at MIT pursuing a double concentration in Computer Science and Artificial Intelligence.
            My research interests lie at the intersection of natural language processing, federated learning, and
            responsible AI. I am driven by the belief that technology should be accessible, ethical, and impactful.
          </p>
          <p style={{ fontFamily: fonts.body, fontSize: 15, lineHeight: 1.85, color: colors.text, marginBottom: 28 }}>
            Outside the lab, I lead the university CS club, mentor first-generation college students, and compete in
            hackathons. My career goal is to pursue a PhD in machine learning and eventually contribute to AI safety
            research at a top lab.
          </p>
          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
            {[
              { label: 'Year', value: 'Junior (3rd)' },
              { label: 'Focus', value: 'AI & NLP' },
              { label: 'GPA', value: '3.92' },
            ].map((item) => (
              <div key={item.label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: fonts.heading, fontSize: 20, fontWeight: 700, color: colors.primary }}>{item.value}</div>
                <div style={{ fontFamily: fonts.body, fontSize: 13, color: colors.muted }}>{item.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </Section>
  );

  /* ---- EDUCATION ---- */
  const Education = () => (
    <Section id="education" bg={colors.bg}>
      <SectionTitle>Education</SectionTitle>
      <SectionSubtitle>Academic foundation in computer science and mathematics.</SectionSubtitle>
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        style={{
          background: colors.white,
          borderRadius: 20,
          padding: 40,
          boxShadow: '0 10px 40px rgba(29,53,87,0.08)',
          maxWidth: 800,
          margin: '0 auto',
        }}
      >
        <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap' }}>
          {/* university logo placeholder */}
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 16,
              background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <FiBookOpen size={32} color={colors.white} />
          </div>
          <div style={{ flex: 1, minWidth: 240 }}>
            <h3 style={{ fontFamily: fonts.heading, fontSize: 22, fontWeight: 700, color: colors.primary, margin: 0 }}>
              Massachusetts Institute of Technology
            </h3>
            <p style={{ fontFamily: fonts.body, fontSize: 15, color: colors.accent, margin: '4px 0 2px' }}>
              B.S. Computer Science &amp; Artificial Intelligence
            </p>
            <p style={{ fontFamily: fonts.body, fontSize: 13, color: colors.muted, margin: '0 0 16px' }}>
              Expected May 2027 &nbsp;|&nbsp; GPA: 3.92 / 4.0
            </p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
              <span style={honorBadge}><FiAward size={13} /> Summa Cum Laude Track</span>
              <span style={honorBadge}><FiStar size={13} /> Dean's List — All Semesters</span>
              <span style={honorBadge}><FiAward size={13} /> Phi Beta Kappa</span>
            </div>
            <p style={{ fontFamily: fonts.heading, fontSize: 13, fontWeight: 600, color: colors.primary, marginBottom: 10 }}>
              Relevant Coursework
            </p>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {coursework.map((c) => (
                <span key={c} style={courseBadge}>{c}</span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </Section>
  );

  /* ---- PROJECTS ---- */
  const Projects = () => (
    <Section id="projects" bg={colors.white}>
      <SectionTitle>Projects</SectionTitle>
      <SectionSubtitle>A selection of academic and personal projects showcasing applied skills.</SectionSubtitle>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: 32,
        }}
      >
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            variants={fadeUp}
            custom={i}
            whileHover={{ y: -8 }}
            style={{
              background: colors.bg,
              borderRadius: 16,
              overflow: 'hidden',
              boxShadow: '0 4px 24px rgba(29,53,87,0.07)',
              transition: 'box-shadow 0.3s',
            }}
          >
            <img src={p.image} alt={p.title} style={{ width: '100%', height: 180, objectFit: 'cover' }} />
            <div style={{ padding: 24 }}>
              <h3 style={{ fontFamily: fonts.heading, fontSize: 18, fontWeight: 700, color: colors.primary, margin: '0 0 8px' }}>
                {p.title}
              </h3>
              <p style={{ fontFamily: fonts.body, fontSize: 13, color: colors.muted, lineHeight: 1.7, marginBottom: 16 }}>
                {p.description}
              </p>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
                {p.tech.map((t) => (
                  <span key={t} style={techTag}>{t}</span>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 16 }}>
                <a href={p.github} style={projectLink}><FiGithub size={15} /> Code</a>
                <a href={p.live} style={projectLink}><FiExternalLink size={15} /> Demo</a>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );

  /* ---- SKILLS ---- */
  const Skills = () => (
    <Section id="skills" bg={colors.primary}>
      <SectionTitle light>Skills</SectionTitle>
      <SectionSubtitle light>Technical proficiencies and interpersonal strengths.</SectionSubtitle>
      <div style={{ display: 'flex', gap: 48, flexWrap: 'wrap', justifyContent: 'center' }}>
        {/* technical */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{ flex: 1, minWidth: 300, maxWidth: 520 }}
        >
          <h3 style={{ fontFamily: fonts.heading, fontSize: 18, fontWeight: 600, color: colors.light, marginBottom: 28 }}>
            <FiTerminal style={{ marginRight: 8, verticalAlign: 'middle' }} />
            Technical Skills
          </h3>
          {technicalSkills.map((s, i) => (
            <motion.div key={s.name} variants={fadeUp} custom={i} style={{ marginBottom: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontFamily: fonts.body, fontSize: 14, color: colors.white }}>{s.name}</span>
                <span style={{ fontFamily: fonts.body, fontSize: 13, color: colors.light }}>{s.level}%</span>
              </div>
              <div style={{ height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.12)' }}>
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.1, ease: 'easeOut' }}
                  style={{
                    height: '100%',
                    borderRadius: 4,
                    background: `linear-gradient(90deg, ${colors.light}, ${colors.accent})`,
                  }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
        {/* soft */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{ flex: 1, minWidth: 260, maxWidth: 420 }}
        >
          <h3 style={{ fontFamily: fonts.heading, fontSize: 18, fontWeight: 600, color: colors.light, marginBottom: 28 }}>
            <FiLayers style={{ marginRight: 8, verticalAlign: 'middle' }} />
            Soft Skills
          </h3>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {softSkills.map((s, i) => (
              <motion.span
                key={s}
                variants={fadeUp}
                custom={i}
                whileHover={{ scale: 1.08 }}
                style={{
                  fontFamily: fonts.body,
                  fontSize: 14,
                  color: colors.white,
                  border: `1.5px solid ${colors.light}`,
                  borderRadius: 24,
                  padding: '8px 20px',
                  cursor: 'default',
                }}
              >
                {s}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );

  /* ---- RESEARCH ---- */
  const Research = () => (
    <Section id="research" bg={colors.white}>
      <SectionTitle>Research &amp; Publications</SectionTitle>
      <SectionSubtitle>Contributing to the academic community through rigorous research.</SectionSubtitle>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        style={{ display: 'flex', flexDirection: 'column', gap: 28, maxWidth: 800, margin: '0 auto' }}
      >
        {research.map((r, i) => (
          <motion.div
            key={r.title}
            variants={fadeUp}
            custom={i}
            style={{
              background: colors.bg,
              borderRadius: 16,
              padding: 32,
              borderLeft: `4px solid ${r.status === 'Published' ? colors.accent : colors.highlight}`,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 8 }}>
              <h3 style={{ fontFamily: fonts.heading, fontSize: 17, fontWeight: 700, color: colors.primary, margin: 0, flex: 1, minWidth: 200 }}>
                {r.title}
              </h3>
              <span
                style={{
                  fontFamily: fonts.body,
                  fontSize: 12,
                  fontWeight: 600,
                  color: r.status === 'Published' ? colors.accent : colors.highlight,
                  background: r.status === 'Published' ? 'rgba(69,123,157,0.1)' : 'rgba(230,57,70,0.1)',
                  padding: '4px 14px',
                  borderRadius: 12,
                  whiteSpace: 'nowrap',
                }}
              >
                {r.status}
              </span>
            </div>
            <p style={{ fontFamily: fonts.body, fontSize: 13, color: colors.accent, margin: '6px 0 12px' }}>
              {r.journal} &nbsp;|&nbsp; {r.year}
            </p>
            <p style={{ fontFamily: fonts.body, fontSize: 14, color: colors.muted, lineHeight: 1.75, margin: 0 }}>
              {r.abstract}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );

  /* ---- EXTRACURRICULARS ---- */
  const Extracurriculars = () => (
    <Section id="extracurriculars" bg={colors.bg}>
      <SectionTitle>Extracurriculars</SectionTitle>
      <SectionSubtitle>Leadership, community, and collaboration beyond the classroom.</SectionSubtitle>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: 24,
        }}
      >
        {extracurriculars.map((item, i) => (
          <motion.div
            key={item.title}
            variants={fadeUp}
            custom={i}
            whileHover={{ y: -6 }}
            style={{
              background: colors.white,
              borderRadius: 16,
              padding: 28,
              boxShadow: '0 4px 20px rgba(29,53,87,0.06)',
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 12,
                background: `linear-gradient(135deg, ${colors.accent}, ${colors.primary})`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: colors.white,
                marginBottom: 16,
              }}
            >
              {item.icon}
            </div>
            <h4 style={{ fontFamily: fonts.heading, fontSize: 16, fontWeight: 700, color: colors.primary, margin: '0 0 8px' }}>
              {item.title}
            </h4>
            <p style={{ fontFamily: fonts.body, fontSize: 13, color: colors.muted, lineHeight: 1.7, margin: 0 }}>
              {item.desc}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );

  /* ---- ACHIEVEMENTS ---- */
  const Achievements = () => (
    <Section id="achievements" bg={colors.white}>
      <SectionTitle>Achievements</SectionTitle>
      <SectionSubtitle>Recognitions and milestones earned along the way.</SectionSubtitle>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: 24,
        }}
      >
        {achievements.map((a, i) => (
          <motion.div
            key={a.title}
            variants={fadeUp}
            custom={i}
            whileHover={{ scale: 1.03 }}
            style={{
              background: colors.bg,
              borderRadius: 16,
              padding: 28,
              textAlign: 'center',
              boxShadow: '0 4px 20px rgba(29,53,87,0.05)',
            }}
          >
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: '50%',
                background: colors.highlight,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: colors.white,
                margin: '0 auto 16px',
              }}
            >
              {a.icon}
            </div>
            <h4 style={{ fontFamily: fonts.heading, fontSize: 15, fontWeight: 700, color: colors.primary, margin: '0 0 8px' }}>
              {a.title}
            </h4>
            <p style={{ fontFamily: fonts.body, fontSize: 13, color: colors.muted, lineHeight: 1.65, margin: 0 }}>
              {a.desc}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );

  /* ---- RESUME DOWNLOAD ---- */
  const ResumeDownload = () => (
    <section
      id="resume"
      style={{
        background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
        padding: '80px 24px',
        textAlign: 'center',
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <FiFileText size={48} color={colors.light} style={{ marginBottom: 20 }} />
        <h2 style={{ fontFamily: fonts.heading, fontSize: 32, fontWeight: 700, color: colors.white, margin: '0 0 12px' }}>
          Download My Resume
        </h2>
        <p style={{ fontFamily: fonts.body, fontSize: 15, color: colors.light, marginBottom: 32, maxWidth: 480, margin: '0 auto 32px' }}>
          Get a comprehensive overview of my education, skills, experience, and achievements in a single document.
        </p>
        <motion.a
          href="/resume.pdf"
          download
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.97 }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            background: colors.highlight,
            color: colors.white,
            fontFamily: fonts.heading,
            fontSize: 16,
            fontWeight: 600,
            padding: '16px 40px',
            borderRadius: 50,
            textDecoration: 'none',
            boxShadow: '0 8px 30px rgba(230,57,70,0.35)',
            cursor: 'pointer',
          }}
        >
          <FiDownload size={20} /> Download Resume (PDF)
        </motion.a>
      </motion.div>
    </section>
  );

  /* ---- CONTACT ---- */
  const Contact = () => (
    <Section id="contact" bg={colors.bg}>
      <SectionTitle>Get in Touch</SectionTitle>
      <SectionSubtitle>Have a question or want to collaborate? Reach out below.</SectionSubtitle>
      <div style={{ display: 'flex', gap: 48, flexWrap: 'wrap', justifyContent: 'center' }}>
        {/* info */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{ flex: 1, minWidth: 260, maxWidth: 340 }}
        >
          {[
            { icon: <FiMail size={20} />, label: 'jordan.mitchell@mit.edu' },
            { icon: <FiPhone size={20} />, label: '+1 (617) 555-0192' },
            { icon: <FiMapPin size={20} />, label: 'Cambridge, MA' },
          ].map((c, i) => (
            <motion.div
              key={c.label}
              variants={fadeUp}
              custom={i}
              style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: colors.white,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: colors.accent,
                  boxShadow: '0 4px 12px rgba(29,53,87,0.08)',
                }}
              >
                {c.icon}
              </div>
              <span style={{ fontFamily: fonts.body, fontSize: 14, color: colors.text }}>{c.label}</span>
            </motion.div>
          ))}
          <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
            {[
              { icon: <FiGithub size={18} />, href: '#' },
              { icon: <FiLinkedin size={18} />, href: '#' },
              { icon: <FiGlobe size={18} />, href: '#' },
            ].map((s, i) => (
              <a
                key={i}
                href={s.href}
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: '50%',
                  background: colors.primary,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: colors.white,
                  textDecoration: 'none',
                  transition: 'background 0.3s',
                }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </motion.div>
        {/* form */}
        <motion.form
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          style={{ flex: 1, minWidth: 300, maxWidth: 500 }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
            <input
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              style={inputStyle}
            />
            <input
              name="email"
              type="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>
          <input
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            required
            style={{ ...inputStyle, marginBottom: 16 }}
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows={5}
            value={formData.message}
            onChange={handleChange}
            required
            style={{ ...inputStyle, resize: 'vertical', marginBottom: 20 }}
          />
          <motion.button
            type="submit"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            style={{
              width: '100%',
              padding: '14px 0',
              background: colors.primary,
              color: colors.white,
              fontFamily: fonts.heading,
              fontSize: 15,
              fontWeight: 600,
              border: 'none',
              borderRadius: 12,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            <FiSend size={16} /> Send Message
          </motion.button>
        </motion.form>
      </div>
    </Section>
  );

  /* ---- RENDER ---- */
  return (
    <div style={{ fontFamily: fonts.body, color: colors.text, background: colors.bg, overflowX: 'hidden' }}>
      <link
        href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800&family=Poppins:wght@400;500;600&display=swap"
        rel="stylesheet"
      />
      <Hero />
      <About />
      <Education />
      <Projects />
      <Skills />
      <Research />
      <Extracurriculars />
      <Achievements />
      <ResumeDownload />
      <Contact />
      <footer
        style={{
          background: colors.primary,
          padding: '28px 24px',
          textAlign: 'center',
          fontFamily: fonts.body,
          fontSize: 13,
          color: 'rgba(168,218,220,0.6)',
        }}
      >
        &copy; {new Date().getFullYear()} Jordan Mitchell. Built with React &amp; Framer Motion.
      </footer>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  Shared inline style objects                                        */
/* ------------------------------------------------------------------ */
const heroBtnStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  background: colors.highlight,
  color: colors.white,
  fontFamily: fonts.heading,
  fontSize: 15,
  fontWeight: 600,
  padding: '14px 32px',
  borderRadius: 50,
  textDecoration: 'none',
  cursor: 'pointer',
  border: 'none',
};

const honorBadge = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 5,
  fontFamily: fonts.body,
  fontSize: 12,
  fontWeight: 500,
  color: colors.accent,
  background: 'rgba(69,123,157,0.1)',
  padding: '5px 14px',
  borderRadius: 20,
};

const courseBadge = {
  fontFamily: fonts.body,
  fontSize: 12,
  color: colors.primary,
  background: colors.bg,
  padding: '5px 14px',
  borderRadius: 8,
};

const techTag = {
  fontFamily: fonts.body,
  fontSize: 11,
  fontWeight: 600,
  color: colors.accent,
  background: 'rgba(69,123,157,0.1)',
  padding: '4px 12px',
  borderRadius: 6,
};

const projectLink = {
  fontFamily: fonts.body,
  fontSize: 13,
  color: colors.primary,
  textDecoration: 'none',
  display: 'inline-flex',
  alignItems: 'center',
  gap: 5,
  fontWeight: 500,
};

const inputStyle = {
  width: '100%',
  padding: '12px 16px',
  fontFamily: fonts.body,
  fontSize: 14,
  color: colors.text,
  background: colors.white,
  border: `1.5px solid ${colors.light}`,
  borderRadius: 10,
  outline: 'none',
  boxSizing: 'border-box',
};

export default StudentTemplate;
