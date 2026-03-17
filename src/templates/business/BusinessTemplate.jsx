import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  FiCloud, FiCpu, FiShield, FiRefreshCw, FiBarChart2, FiCode,
  FiArrowRight, FiMail, FiPhone, FiMapPin, FiLinkedin, FiTwitter,
  FiGithub, FiChevronLeft, FiChevronRight, FiCheckCircle, FiUsers,
  FiDollarSign, FiAward, FiStar, FiClock, FiSend, FiGlobe,
  FiTrendingUp, FiTarget, FiEye, FiHeart
} from 'react-icons/fi';

const colors = {
  dark: '#0c0c1d',
  accent: '#00b4d8',
  secondary: '#0077b6',
  light: '#90e0ef',
  white: '#fff',
  darkAlt: '#12122e',
  gray: '#8892b0',
  darkCard: '#161636',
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
    transition: { duration: 0.6, delay: i * 0.12, ease: 'easeOut' },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: (i = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
};

function SectionWrapper({ children, style, id }) {
  return (
    <section id={id} style={{ padding: '100px 20px', position: 'relative', ...style }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>{children}</div>
    </section>
  );
}

function SectionTitle({ subtitle, title, light }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={fadeUp}
      style={{ textAlign: 'center', marginBottom: 60 }}
    >
      <span style={{
        fontFamily: fonts.body, fontSize: 14, fontWeight: 600,
        color: colors.accent, textTransform: 'uppercase', letterSpacing: 3,
      }}>{subtitle}</span>
      <h2 style={{
        fontFamily: fonts.heading, fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800,
        color: light ? colors.dark : colors.white, marginTop: 10, lineHeight: 1.2,
      }}>{title}</h2>
      <div style={{
        width: 60, height: 4, background: `linear-gradient(90deg, ${colors.accent}, ${colors.secondary})`,
        margin: '18px auto 0', borderRadius: 2,
      }} />
    </motion.div>
  );
}

function AnimatedCounter({ target, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const end = parseInt(target, 10);
    const step = Math.max(1, Math.floor(end / 60));
    const timer = setInterval(() => {
      start += step;
      if (start >= end) { setCount(end); clearInterval(timer); }
      else setCount(start);
    }, 25);
    return () => clearInterval(timer);
  }, [inView, target]);
  return <span ref={ref}>{count}{suffix}</span>;
}

/* ─── HERO ─── */
function Hero() {
  return (
    <section style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      position: 'relative', overflow: 'hidden',
      background: `linear-gradient(135deg, ${colors.dark} 0%, #0a1628 50%, ${colors.dark} 100%)`,
    }}>
      {/* animated blobs */}
      <motion.div
        animate={{ x: [0, 40, -20, 0], y: [0, -30, 20, 0], scale: [1, 1.15, 0.95, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute', width: 600, height: 600, borderRadius: '50%',
          background: `radial-gradient(circle, ${colors.accent}22, transparent 70%)`,
          top: '-10%', right: '-10%',
        }}
      />
      <motion.div
        animate={{ x: [0, -30, 25, 0], y: [0, 25, -15, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute', width: 500, height: 500, borderRadius: '50%',
          background: `radial-gradient(circle, ${colors.secondary}20, transparent 70%)`,
          bottom: '-5%', left: '-8%',
        }}
      />
      {/* grid overlay */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.04,
        backgroundImage: `linear-gradient(${colors.accent} 1px, transparent 1px), linear-gradient(90deg, ${colors.accent} 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
      }} />
      <div style={{ position: 'relative', textAlign: 'center', padding: '0 20px', maxWidth: 900 }}>
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span style={{
            fontFamily: fonts.body, fontSize: 14, fontWeight: 600, color: colors.accent,
            letterSpacing: 4, textTransform: 'uppercase', display: 'inline-block',
            border: `1px solid ${colors.accent}40`, padding: '8px 24px', borderRadius: 30,
          }}>Enterprise Technology Partner</span>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            fontFamily: fonts.heading, fontSize: 'clamp(40px, 7vw, 80px)', fontWeight: 900,
            color: colors.white, marginTop: 28, lineHeight: 1.08, letterSpacing: -1,
          }}
        >
          NexGen{' '}
          <span style={{
            background: `linear-gradient(135deg, ${colors.accent}, ${colors.light})`,
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>Solutions</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{
            fontFamily: fonts.body, fontSize: 'clamp(16px, 2vw, 22px)', color: colors.gray,
            maxWidth: 640, margin: '24px auto 0', lineHeight: 1.7,
          }}
        >Innovating Tomorrow's Technology</motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          style={{ display: 'flex', gap: 18, justifyContent: 'center', marginTop: 44, flexWrap: 'wrap' }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
            style={{
              fontFamily: fonts.body, fontWeight: 600, fontSize: 16, border: 'none', cursor: 'pointer',
              padding: '16px 40px', borderRadius: 50, color: colors.white,
              background: `linear-gradient(135deg, ${colors.accent}, ${colors.secondary})`,
              display: 'flex', alignItems: 'center', gap: 10,
            }}
          >Get Started <FiArrowRight /></motion.button>
          <motion.button
            whileHover={{ scale: 1.05, background: `${colors.accent}18` }} whileTap={{ scale: 0.97 }}
            style={{
              fontFamily: fonts.body, fontWeight: 600, fontSize: 16, cursor: 'pointer',
              padding: '16px 40px', borderRadius: 50, color: colors.white,
              background: 'transparent', border: `2px solid ${colors.accent}60`,
            }}
          >Our Services</motion.button>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── ABOUT ─── */
function About() {
  const cards = [
    { icon: <FiTarget size={28} />, title: 'Our Mission', text: 'To empower businesses with cutting-edge technology solutions that drive growth, efficiency, and competitive advantage in the digital era.' },
    { icon: <FiEye size={28} />, title: 'Our Vision', text: 'To be the world\'s most trusted technology partner, shaping industries through innovation and excellence in every solution we deliver.' },
    { icon: <FiHeart size={28} />, title: 'Our Values', text: 'Integrity, innovation, collaboration, and client success form the pillars of everything we do. We hold ourselves to the highest standards.' },
  ];
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <SectionWrapper id="about" style={{ background: colors.dark }}>
      <SectionTitle subtitle="Who We Are" title="Building the Future of Enterprise Technology" />
      <motion.p
        ref={ref} initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={fadeUp}
        style={{
          fontFamily: fonts.body, fontSize: 17, color: colors.gray, textAlign: 'center',
          maxWidth: 780, margin: '0 auto 50px', lineHeight: 1.8,
        }}
      >
        Founded in 2012, NexGen Solutions has grown from a visionary startup to an industry-leading
        technology firm serving Fortune 500 companies across 30+ countries. We combine deep technical
        expertise with strategic insight to deliver transformative digital solutions.
      </motion.p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 30 }}>
        {cards.map((c, i) => (
          <motion.div
            key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp}
            whileHover={{ y: -8, boxShadow: `0 20px 50px ${colors.accent}15` }}
            style={{
              background: colors.darkCard, borderRadius: 16, padding: 40,
              border: `1px solid ${colors.accent}15`, transition: 'box-shadow .3s',
            }}
          >
            <div style={{
              width: 56, height: 56, borderRadius: 14, display: 'flex', alignItems: 'center',
              justifyContent: 'center', background: `linear-gradient(135deg, ${colors.accent}20, ${colors.secondary}20)`,
              color: colors.accent, marginBottom: 20,
            }}>{c.icon}</div>
            <h3 style={{ fontFamily: fonts.heading, fontSize: 22, fontWeight: 700, color: colors.white, marginBottom: 12 }}>{c.title}</h3>
            <p style={{ fontFamily: fonts.body, fontSize: 15, color: colors.gray, lineHeight: 1.7 }}>{c.text}</p>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}

/* ─── SERVICES ─── */
function Services() {
  const items = [
    { icon: <FiCloud size={30} />, title: 'Cloud Solutions', desc: 'Scalable cloud infrastructure, migration, and management across AWS, Azure, and GCP ecosystems.' },
    { icon: <FiCpu size={30} />, title: 'AI & Machine Learning', desc: 'Custom ML models, NLP pipelines, and intelligent automation to unlock data-driven decisions.' },
    { icon: <FiShield size={30} />, title: 'Cybersecurity', desc: 'Enterprise-grade security audits, threat detection, SOC operations, and compliance frameworks.' },
    { icon: <FiRefreshCw size={30} />, title: 'Digital Transform', desc: 'End-to-end digital transformation strategies that modernize operations and customer experiences.' },
    { icon: <FiBarChart2 size={30} />, title: 'Data Analytics', desc: 'Real-time dashboards, predictive analytics, and big data platforms for actionable intelligence.' },
    { icon: <FiCode size={30} />, title: 'Custom Software', desc: 'Bespoke application development with agile methodology, from concept to production at scale.' },
  ];
  return (
    <SectionWrapper id="services" style={{ background: colors.darkAlt }}>
      <SectionTitle subtitle="What We Do" title="Enterprise Solutions That Drive Results" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 28 }}>
        {items.map((s, i) => (
          <motion.div
            key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={scaleIn}
            whileHover={{ y: -6, borderColor: `${colors.accent}50` }}
            style={{
              background: colors.darkCard, borderRadius: 16, padding: 36,
              border: `1px solid ${colors.accent}10`, cursor: 'pointer', transition: 'border-color .3s',
            }}
          >
            <div style={{
              width: 60, height: 60, borderRadius: 14,
              background: `linear-gradient(135deg, ${colors.accent}, ${colors.secondary})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: colors.white, marginBottom: 22,
            }}>{s.icon}</div>
            <h3 style={{ fontFamily: fonts.heading, fontSize: 20, fontWeight: 700, color: colors.white, marginBottom: 10 }}>{s.title}</h3>
            <p style={{ fontFamily: fonts.body, fontSize: 14, color: colors.gray, lineHeight: 1.75 }}>{s.desc}</p>
            <motion.span
              whileHover={{ x: 6 }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 18, fontFamily: fonts.body, fontSize: 14, fontWeight: 600, color: colors.accent, cursor: 'pointer' }}
            >Learn More <FiArrowRight size={14} /></motion.span>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}

/* ─── TEAM ─── */
function Team() {
  const members = [
    { name: 'Marcus Chen', role: 'Chief Executive Officer', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face' },
    { name: 'Sarah Mitchell', role: 'Chief Technology Officer', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&crop=face' },
    { name: 'David Kowalski', role: 'VP of Engineering', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face' },
    { name: 'Elena Rodriguez', role: 'Head of Product', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face' },
  ];
  return (
    <SectionWrapper id="team" style={{ background: colors.dark }}>
      <SectionTitle subtitle="Leadership" title="Meet Our Executive Team" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 30 }}>
        {members.map((m, i) => (
          <motion.div
            key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp}
            whileHover={{ y: -10 }}
            style={{ textAlign: 'center', background: colors.darkCard, borderRadius: 20, padding: '36px 24px', border: `1px solid ${colors.accent}10` }}
          >
            <div style={{
              width: 130, height: 130, borderRadius: '50%', margin: '0 auto 20px', overflow: 'hidden',
              border: `3px solid ${colors.accent}40`,
            }}>
              <img src={m.img} alt={m.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <h4 style={{ fontFamily: fonts.heading, fontSize: 20, fontWeight: 700, color: colors.white }}>{m.name}</h4>
            <p style={{ fontFamily: fonts.body, fontSize: 14, color: colors.accent, marginTop: 4 }}>{m.role}</p>
            <div style={{ display: 'flex', gap: 14, justifyContent: 'center', marginTop: 16 }}>
              {[FiLinkedin, FiTwitter, FiGithub].map((Icon, j) => (
                <motion.a
                  key={j} href="#" whileHover={{ y: -3, color: colors.accent }}
                  style={{ color: colors.gray, transition: 'color .2s' }}
                ><Icon size={18} /></motion.a>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}

/* ─── CASE STUDIES ─── */
function CaseStudies() {
  const cases = [
    { title: 'Global Bank Digital Overhaul', industry: 'Finance', result: '40% faster transactions', desc: 'Migrated legacy banking infrastructure to a microservices architecture, reducing latency and enabling real-time processing for 12M+ customers.' },
    { title: 'Smart Manufacturing Platform', industry: 'Manufacturing', result: '$8M annual savings', desc: 'Deployed IoT sensor networks and predictive maintenance AI across 14 factories, dramatically reducing downtime and operational costs.' },
    { title: 'Healthcare Data Lake', industry: 'Healthcare', result: '3x faster diagnostics', desc: 'Built a HIPAA-compliant data analytics platform unifying patient records, imaging data, and research datasets for a national hospital network.' },
  ];
  return (
    <SectionWrapper id="cases" style={{ background: colors.darkAlt }}>
      <SectionTitle subtitle="Case Studies" title="Proven Results for Industry Leaders" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 28 }}>
        {cases.map((c, i) => (
          <motion.div
            key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            style={{
              background: colors.darkCard, borderRadius: 16, overflow: 'hidden',
              border: `1px solid ${colors.accent}10`,
            }}
          >
            <div style={{
              height: 6,
              background: `linear-gradient(90deg, ${colors.accent}, ${colors.secondary})`,
            }} />
            <div style={{ padding: 36 }}>
              <span style={{
                fontFamily: fonts.body, fontSize: 12, fontWeight: 600, color: colors.accent,
                background: `${colors.accent}15`, padding: '5px 14px', borderRadius: 20, textTransform: 'uppercase', letterSpacing: 1,
              }}>{c.industry}</span>
              <h3 style={{ fontFamily: fonts.heading, fontSize: 22, fontWeight: 700, color: colors.white, margin: '16px 0 10px' }}>{c.title}</h3>
              <p style={{ fontFamily: fonts.body, fontSize: 14, color: colors.gray, lineHeight: 1.75, marginBottom: 20 }}>{c.desc}</p>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 10, padding: '14px 18px',
                background: `${colors.accent}08`, borderRadius: 12, border: `1px solid ${colors.accent}15`,
              }}>
                <FiTrendingUp size={20} color={colors.accent} />
                <span style={{ fontFamily: fonts.heading, fontSize: 16, fontWeight: 700, color: colors.accent }}>{c.result}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}

/* ─── STATS ─── */
function Stats() {
  const stats = [
    { icon: <FiUsers size={28} />, value: 500, suffix: '+', label: 'Clients Worldwide' },
    { icon: <FiDollarSign size={28} />, value: 50, suffix: 'M+', label: 'Revenue Generated', prefix: '$' },
    { icon: <FiGlobe size={28} />, value: 150, suffix: '+', label: 'Team Members' },
    { icon: <FiAward size={28} />, value: 45, suffix: '+', label: 'Industry Awards' },
  ];
  return (
    <section style={{
      padding: '80px 20px',
      background: `linear-gradient(135deg, ${colors.secondary}, ${colors.accent})`,
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 40 }}>
        {stats.map((s, i) => (
          <motion.div
            key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp}
            style={{ textAlign: 'center' }}
          >
            <div style={{ color: colors.white, marginBottom: 12, opacity: 0.9 }}>{s.icon}</div>
            <div style={{ fontFamily: fonts.heading, fontSize: 48, fontWeight: 900, color: colors.white }}>
              {s.prefix || ''}<AnimatedCounter target={s.value} suffix={s.suffix} />
            </div>
            <p style={{ fontFamily: fonts.body, fontSize: 15, color: `${colors.white}cc`, marginTop: 6 }}>{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ─── CLIENT LOGOS ─── */
function ClientLogos() {
  const clients = ['Apex Corp', 'Vertex Global', 'Pinnacle Inc', 'Meridian Tech', 'Horizon Labs', 'Atlas Group', 'Quantum Sys', 'Orion Dynamics'];
  const doubled = [...clients, ...clients];
  return (
    <SectionWrapper style={{ background: colors.dark, overflow: 'hidden', padding: '70px 0' }}>
      <SectionTitle subtitle="Trusted By" title="Industry-Leading Partners" />
      <div style={{ overflow: 'hidden', position: 'relative' }}>
        <div style={{
          position: 'absolute', left: 0, top: 0, bottom: 0, width: 100, zIndex: 2,
          background: `linear-gradient(90deg, ${colors.dark}, transparent)`,
        }} />
        <div style={{
          position: 'absolute', right: 0, top: 0, bottom: 0, width: 100, zIndex: 2,
          background: `linear-gradient(270deg, ${colors.dark}, transparent)`,
        }} />
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          style={{ display: 'flex', gap: 30, width: 'max-content' }}
        >
          {doubled.map((name, i) => (
            <div key={i} style={{
              minWidth: 180, height: 70, borderRadius: 12,
              background: `linear-gradient(135deg, ${colors.accent}12, ${colors.secondary}12)`,
              border: `1px solid ${colors.accent}15`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: fonts.heading, fontSize: 14, fontWeight: 700, color: colors.gray,
              letterSpacing: 1, flexShrink: 0,
            }}>{name}</div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

/* ─── TESTIMONIALS ─── */
function Testimonials() {
  const testimonials = [
    { name: 'Jonathan Hayes', role: 'CTO, Apex Corp', text: 'NexGen Solutions transformed our entire infrastructure. Their cloud migration strategy saved us millions and improved our uptime to 99.99%. An exceptional partner.' },
    { name: 'Dr. Lisa Park', role: 'CEO, Meridian Health', text: 'The AI diagnostic platform they built has revolutionized our patient care. Their team\'s deep healthcare expertise and technical brilliance are unmatched.' },
    { name: 'Robert Steinberg', role: 'VP Engineering, Vertex Global', text: 'Working with NexGen was seamless from day one. Their cybersecurity audit uncovered critical vulnerabilities and their remediation team was outstanding.' },
  ];
  const [active, setActive] = useState(0);
  return (
    <SectionWrapper style={{ background: colors.darkAlt }}>
      <SectionTitle subtitle="Testimonials" title="What Our Clients Say" />
      <div style={{ maxWidth: 720, margin: '0 auto', position: 'relative' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
            style={{
              background: colors.darkCard, borderRadius: 20, padding: '48px 40px',
              border: `1px solid ${colors.accent}12`, textAlign: 'center',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginBottom: 20 }}>
              {[...Array(5)].map((_, i) => <FiStar key={i} size={18} color={colors.accent} fill={colors.accent} />)}
            </div>
            <p style={{ fontFamily: fonts.body, fontSize: 17, color: colors.gray, lineHeight: 1.8, fontStyle: 'italic' }}>
              "{testimonials[active].text}"
            </p>
            <h4 style={{ fontFamily: fonts.heading, fontSize: 18, fontWeight: 700, color: colors.white, marginTop: 24 }}>
              {testimonials[active].name}
            </h4>
            <p style={{ fontFamily: fonts.body, fontSize: 14, color: colors.accent }}>{testimonials[active].role}</p>
          </motion.div>
        </AnimatePresence>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 14, marginTop: 28 }}>
          <motion.button
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            onClick={() => setActive((active - 1 + testimonials.length) % testimonials.length)}
            style={{
              width: 44, height: 44, borderRadius: '50%', border: `1px solid ${colors.accent}40`,
              background: 'transparent', color: colors.accent, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          ><FiChevronLeft size={20} /></motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            onClick={() => setActive((active + 1) % testimonials.length)}
            style={{
              width: 44, height: 44, borderRadius: '50%', border: `1px solid ${colors.accent}40`,
              background: 'transparent', color: colors.accent, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          ><FiChevronRight size={20} /></motion.button>
        </div>
      </div>
    </SectionWrapper>
  );
}

/* ─── BLOG / NEWS ─── */
function Blog() {
  const posts = [
    { date: 'Mar 10, 2026', tag: 'AI', title: 'How Generative AI Is Reshaping Enterprise Workflows', excerpt: 'Explore the practical applications of large language models in automating complex business processes and decision-making pipelines.' },
    { date: 'Feb 24, 2026', tag: 'Cloud', title: 'Multi-Cloud Strategy: Avoiding Vendor Lock-In', excerpt: 'A comprehensive guide to building resilient, portable infrastructure that leverages the best of AWS, Azure, and Google Cloud.' },
    { date: 'Feb 10, 2026', tag: 'Security', title: 'Zero Trust Architecture in 2026: A Practical Guide', excerpt: 'Why perimeter-based security is obsolete and how to implement a zero-trust model that protects modern distributed workforces.' },
  ];
  return (
    <SectionWrapper id="blog" style={{ background: colors.dark }}>
      <SectionTitle subtitle="Insights" title="Latest News & Articles" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 28 }}>
        {posts.map((p, i) => (
          <motion.article
            key={i} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            style={{
              background: colors.darkCard, borderRadius: 16, overflow: 'hidden',
              border: `1px solid ${colors.accent}10`, cursor: 'pointer',
            }}
          >
            <div style={{
              height: 180,
              background: `linear-gradient(135deg, ${colors.accent}15, ${colors.secondary}25)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ fontFamily: fonts.heading, fontSize: 48, fontWeight: 900, color: `${colors.accent}20` }}>{p.tag}</span>
            </div>
            <div style={{ padding: '28px 28px 32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <FiClock size={13} color={colors.gray} />
                <span style={{ fontFamily: fonts.body, fontSize: 13, color: colors.gray }}>{p.date}</span>
                <span style={{
                  fontFamily: fonts.body, fontSize: 11, fontWeight: 600, color: colors.accent,
                  background: `${colors.accent}15`, padding: '3px 10px', borderRadius: 12, textTransform: 'uppercase',
                }}>{p.tag}</span>
              </div>
              <h3 style={{ fontFamily: fonts.heading, fontSize: 19, fontWeight: 700, color: colors.white, lineHeight: 1.35, marginBottom: 10 }}>{p.title}</h3>
              <p style={{ fontFamily: fonts.body, fontSize: 14, color: colors.gray, lineHeight: 1.7 }}>{p.excerpt}</p>
              <motion.span
                whileHover={{ x: 6 }}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 16, fontFamily: fonts.body, fontSize: 14, fontWeight: 600, color: colors.accent }}
              >Read Article <FiArrowRight size={14} /></motion.span>
            </div>
          </motion.article>
        ))}
      </div>
    </SectionWrapper>
  );
}

/* ─── CONTACT ─── */
function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const offices = [
    { city: 'New York', address: '350 Fifth Avenue, Suite 4200, NY 10118', phone: '+1 (212) 555-0190' },
    { city: 'London', address: '71 Queen Victoria St, EC4V 4AY', phone: '+44 20 7946 0958' },
    { city: 'Singapore', address: '1 Raffles Place, Tower 2, #20-01', phone: '+65 6512 0088' },
  ];
  const inputStyle = {
    width: '100%', padding: '14px 18px', borderRadius: 12, border: `1px solid ${colors.accent}20`,
    background: colors.darkCard, color: colors.white, fontFamily: fonts.body, fontSize: 15,
    outline: 'none', boxSizing: 'border-box', transition: 'border-color .3s',
  };
  return (
    <SectionWrapper id="contact" style={{ background: colors.darkAlt }}>
      <SectionTitle subtitle="Get In Touch" title="Let's Build Something Great Together" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 40 }}>
        <motion.form
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
          onSubmit={e => e.preventDefault()}
          style={{
            background: colors.darkCard, borderRadius: 20, padding: 40,
            border: `1px solid ${colors.accent}10`,
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <input
              style={inputStyle} placeholder="Full Name" value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
            />
            <input
              style={inputStyle} placeholder="Email Address" value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <input
            style={{ ...inputStyle, marginTop: 16 }} placeholder="Company Name" value={form.company}
            onChange={e => setForm({ ...form, company: e.target.value })}
          />
          <textarea
            style={{ ...inputStyle, marginTop: 16, minHeight: 140, resize: 'vertical' }}
            placeholder="Tell us about your project..." value={form.message}
            onChange={e => setForm({ ...form, message: e.target.value })}
          />
          <motion.button
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            type="submit"
            style={{
              width: '100%', marginTop: 20, padding: '16px 0', borderRadius: 14, border: 'none',
              background: `linear-gradient(135deg, ${colors.accent}, ${colors.secondary})`,
              color: colors.white, fontFamily: fonts.body, fontSize: 16, fontWeight: 600,
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
            }}
          >Send Message <FiSend size={16} /></motion.button>
        </motion.form>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}>
          <h3 style={{ fontFamily: fonts.heading, fontSize: 24, fontWeight: 700, color: colors.white, marginBottom: 24 }}>Our Global Offices</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {offices.map((o, i) => (
              <div key={i} style={{
                background: colors.darkCard, borderRadius: 16, padding: '24px 28px',
                border: `1px solid ${colors.accent}10`,
              }}>
                <h4 style={{ fontFamily: fonts.heading, fontSize: 18, fontWeight: 700, color: colors.accent, marginBottom: 8 }}>{o.city}</h4>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 6 }}>
                  <FiMapPin size={15} color={colors.gray} style={{ marginTop: 3, flexShrink: 0 }} />
                  <span style={{ fontFamily: fonts.body, fontSize: 14, color: colors.gray }}>{o.address}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <FiPhone size={15} color={colors.gray} />
                  <span style={{ fontFamily: fonts.body, fontSize: 14, color: colors.gray }}>{o.phone}</span>
                </div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 24, marginTop: 30 }}>
            {[
              { icon: <FiMail size={20} />, text: 'contact@nexgen.io' },
              { icon: <FiGlobe size={20} />, text: 'www.nexgen.io' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ color: colors.accent }}>{item.icon}</span>
                <span style={{ fontFamily: fonts.body, fontSize: 14, color: colors.gray }}>{item.text}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}

/* ─── FOOTER ─── */
function Footer() {
  return (
    <footer style={{
      background: colors.dark, borderTop: `1px solid ${colors.accent}10`,
      padding: '50px 20px 30px',
    }}>
      <div style={{
        maxWidth: 1200, margin: '0 auto',
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 40,
      }}>
        <div>
          <h3 style={{ fontFamily: fonts.heading, fontSize: 24, fontWeight: 800, color: colors.white, marginBottom: 14 }}>
            NexGen<span style={{ color: colors.accent }}>.</span>
          </h3>
          <p style={{ fontFamily: fonts.body, fontSize: 14, color: colors.gray, lineHeight: 1.7 }}>
            Empowering enterprises with technology that delivers measurable business outcomes.
          </p>
        </div>
        {[
          { title: 'Solutions', links: ['Cloud Services', 'AI & ML', 'Cybersecurity', 'Analytics'] },
          { title: 'Company', links: ['About Us', 'Careers', 'Blog', 'Contact'] },
          { title: 'Resources', links: ['Documentation', 'Case Studies', 'Whitepapers', 'Support'] },
        ].map((col, i) => (
          <div key={i}>
            <h4 style={{ fontFamily: fonts.heading, fontSize: 16, fontWeight: 700, color: colors.white, marginBottom: 16 }}>{col.title}</h4>
            {col.links.map((link, j) => (
              <a key={j} href="#" style={{
                display: 'block', fontFamily: fonts.body, fontSize: 14, color: colors.gray,
                textDecoration: 'none', marginBottom: 10, transition: 'color .2s',
              }}>{link}</a>
            ))}
          </div>
        ))}
      </div>
      <div style={{
        maxWidth: 1200, margin: '40px auto 0', paddingTop: 24,
        borderTop: `1px solid ${colors.accent}10`,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16,
      }}>
        <span style={{ fontFamily: fonts.body, fontSize: 13, color: colors.gray }}>
          &copy; 2026 NexGen Solutions. All rights reserved.
        </span>
        <div style={{ display: 'flex', gap: 16 }}>
          {[FiLinkedin, FiTwitter, FiGithub, FiGlobe].map((Icon, i) => (
            <a key={i} href="#" style={{ color: colors.gray, transition: 'color .2s' }}><Icon size={18} /></a>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ─── MAIN TEMPLATE ─── */
export default function BusinessTemplate() {
  return (
    <div style={{ background: colors.dark, minHeight: '100vh', overflowX: 'hidden' }}>
      <Hero />
      <About />
      <Services />
      <Team />
      <CaseStudies />
      <Stats />
      <ClientLogos />
      <Testimonials />
      <Blog />
      <Contact />
      <Footer />
    </div>
  );
}
