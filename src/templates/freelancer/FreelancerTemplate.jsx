import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiMonitor, FiSmartphone, FiPenTool, FiSearch, FiLayout, FiMessageCircle,
  FiMail, FiMapPin, FiPhone, FiStar, FiChevronDown, FiChevronUp,
  FiCheck, FiArrowRight, FiExternalLink, FiClock, FiAward, FiUsers,
  FiBriefcase, FiCalendar, FiSend, FiGithub, FiLinkedin, FiTwitter,
  FiDribbble, FiGrid, FiTarget, FiCode, FiZap
} from 'react-icons/fi';

const colors = {
  dark: '#2d3436',
  accent: '#6c5ce7',
  lightPurple: '#a29bfe',
  white: '#fff',
  gray: '#636e72',
  lightGray: '#f5f5f7',
  border: '#e0e0e0',
};

const fonts = {
  heading: "'Montserrat', sans-serif",
  body: "'Poppins', sans-serif",
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

/* ─── Section Wrapper ─── */
const Section = ({ children, style, id }) => (
  <section
    id={id}
    style={{
      padding: '100px 20px',
      maxWidth: 1200,
      margin: '0 auto',
      ...style,
    }}
  >
    {children}
  </section>
);

const SectionTitle = ({ label, title, subtitle }) => (
  <motion.div
    variants={fadeInUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    style={{ textAlign: 'center', marginBottom: 60 }}
  >
    <span
      style={{
        fontFamily: fonts.body,
        fontSize: 14,
        fontWeight: 600,
        color: colors.accent,
        textTransform: 'uppercase',
        letterSpacing: 3,
      }}
    >
      {label}
    </span>
    <h2
      style={{
        fontFamily: fonts.heading,
        fontSize: 'clamp(28px, 4vw, 42px)',
        fontWeight: 800,
        color: colors.dark,
        margin: '12px 0',
      }}
    >
      {title}
    </h2>
    {subtitle && (
      <p
        style={{
          fontFamily: fonts.body,
          fontSize: 16,
          color: colors.gray,
          maxWidth: 560,
          margin: '0 auto',
          lineHeight: 1.7,
        }}
      >
        {subtitle}
      </p>
    )}
  </motion.div>
);

/* ─── NAV ─── */
const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = ['Services', 'Portfolio', 'Process', 'Pricing', 'Contact'];

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: scrolled ? '12px 40px' : '20px 40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: scrolled ? 'rgba(255,255,255,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.06)' : 'none',
        transition: 'all 0.3s ease',
      }}
    >
      <span
        style={{
          fontFamily: fonts.heading,
          fontSize: 22,
          fontWeight: 800,
          color: scrolled ? colors.dark : colors.white,
        }}
      >
        TM<span style={{ color: colors.accent }}>.</span>
      </span>
      <div style={{ display: 'flex', gap: 32, alignItems: 'center', flexWrap: 'wrap' }}>
        {links.map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            style={{
              fontFamily: fonts.body,
              fontSize: 14,
              fontWeight: 500,
              color: scrolled ? colors.dark : colors.white,
              textDecoration: 'none',
              transition: 'color 0.3s',
            }}
          >
            {l}
          </a>
        ))}
        <a
          href="#contact"
          style={{
            fontFamily: fonts.body,
            fontSize: 14,
            fontWeight: 600,
            color: colors.white,
            background: colors.accent,
            padding: '10px 24px',
            borderRadius: 30,
            textDecoration: 'none',
          }}
        >
          Hire Me
        </a>
      </div>
    </nav>
  );
};

/* ─── 1. HERO ─── */
const Hero = () => (
  <section
    id="hero"
    style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: `linear-gradient(135deg, ${colors.dark} 0%, #1e1e2f 100%)`,
      position: 'relative',
      overflow: 'hidden',
      padding: '0 20px',
    }}
  >
    {/* Decorative circles */}
    <div
      style={{
        position: 'absolute',
        width: 400,
        height: 400,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${colors.accent}22, transparent 70%)`,
        top: '-10%',
        right: '-5%',
      }}
    />
    <div
      style={{
        position: 'absolute',
        width: 300,
        height: 300,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${colors.lightPurple}18, transparent 70%)`,
        bottom: '5%',
        left: '-3%',
      }}
    />

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: 'easeOut' }}
      style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}
    >
      {/* Availability badge */}
      <motion.div
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ repeat: Infinity, duration: 2.5 }}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          background: 'rgba(108,92,231,0.15)',
          border: '1px solid rgba(108,92,231,0.35)',
          borderRadius: 30,
          padding: '8px 20px',
          marginBottom: 32,
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: '#00b894',
            display: 'inline-block',
          }}
        />
        <span style={{ fontFamily: fonts.body, fontSize: 13, color: colors.lightPurple, fontWeight: 500 }}>
          Available for hire
        </span>
      </motion.div>

      <h1
        style={{
          fontFamily: fonts.heading,
          fontSize: 'clamp(36px, 7vw, 72px)',
          fontWeight: 900,
          color: colors.white,
          lineHeight: 1.1,
          margin: '0 0 20px',
        }}
      >
        Taylor Morgan
      </h1>
      <p
        style={{
          fontFamily: fonts.body,
          fontSize: 'clamp(16px, 2.5vw, 22px)',
          color: colors.lightPurple,
          fontWeight: 400,
          margin: '0 0 44px',
        }}
      >
        Freelance Designer &amp; Developer
      </p>

      <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
        <a
          href="#portfolio"
          style={{
            fontFamily: fonts.body,
            fontSize: 15,
            fontWeight: 600,
            color: colors.white,
            background: colors.accent,
            padding: '16px 36px',
            borderRadius: 30,
            textDecoration: 'none',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          View My Work <FiArrowRight />
        </a>
        <a
          href="#contact"
          style={{
            fontFamily: fonts.body,
            fontSize: 15,
            fontWeight: 600,
            color: colors.white,
            background: 'transparent',
            border: `2px solid ${colors.lightPurple}`,
            padding: '14px 36px',
            borderRadius: 30,
            textDecoration: 'none',
          }}
        >
          Get In Touch
        </a>
      </div>
    </motion.div>
  </section>
);

/* ─── 2. SERVICES ─── */
const servicesData = [
  { icon: <FiMonitor size={28} />, title: 'Web Design', desc: 'Stunning, responsive websites tailored to your brand identity and business goals.', price: 'From $1,500' },
  { icon: <FiSmartphone size={28} />, title: 'App Development', desc: 'Native and cross-platform mobile apps with intuitive user experiences.', price: 'From $3,000' },
  { icon: <FiPenTool size={28} />, title: 'Brand Identity', desc: 'Complete branding packages including logos, style guides, and visual assets.', price: 'From $800' },
  { icon: <FiSearch size={28} />, title: 'SEO', desc: 'Data-driven search engine optimization to boost organic traffic and visibility.', price: 'From $500/mo' },
  { icon: <FiLayout size={28} />, title: 'UI/UX Design', desc: 'User-centred interface design backed by research, wireframes, and prototyping.', price: 'From $1,200' },
  { icon: <FiMessageCircle size={28} />, title: 'Consulting', desc: 'Strategic digital consulting to align technology choices with business outcomes.', price: '$150/hr' },
];

const ServiceCard = ({ icon, title, desc, price }) => {
  const [flipped, setFlipped] = useState(false);

  return (
    <motion.div
      variants={fadeInUp}
      onHoverStart={() => setFlipped(true)}
      onHoverEnd={() => setFlipped(false)}
      style={{
        perspective: 800,
        minHeight: 260,
        cursor: 'pointer',
      }}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.5 }}
        style={{
          position: 'relative',
          width: '100%',
          height: 260,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Front */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
            background: colors.white,
            borderRadius: 16,
            padding: 32,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: 14,
            boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
            border: `1px solid ${colors.border}`,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: `${colors.accent}12`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: colors.accent,
            }}
          >
            {icon}
          </div>
          <h3 style={{ fontFamily: fonts.heading, fontSize: 18, fontWeight: 700, color: colors.dark, margin: 0 }}>
            {title}
          </h3>
          <p style={{ fontFamily: fonts.body, fontSize: 14, color: colors.gray, lineHeight: 1.6, margin: 0 }}>
            {desc}
          </p>
        </div>

        {/* Back */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            background: `linear-gradient(135deg, ${colors.accent}, ${colors.lightPurple})`,
            borderRadius: 16,
            padding: 32,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
          }}
        >
          <span style={{ fontFamily: fonts.heading, fontSize: 28, fontWeight: 800, color: colors.white }}>
            {price}
          </span>
          <p style={{ fontFamily: fonts.body, fontSize: 14, color: 'rgba(255,255,255,0.85)', textAlign: 'center', margin: 0 }}>
            {title}
          </p>
          <a
            href="#contact"
            style={{
              fontFamily: fonts.body,
              fontSize: 13,
              fontWeight: 600,
              color: colors.accent,
              background: colors.white,
              padding: '10px 24px',
              borderRadius: 24,
              textDecoration: 'none',
            }}
          >
            Get Started
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Services = () => (
  <Section id="services" style={{ background: colors.lightGray, maxWidth: '100%', padding: '100px 20px' }}>
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <SectionTitle label="What I Do" title="Services I Offer" subtitle="Crafting digital experiences that drive results and delight users." />
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320, 1fr))',
          gap: 28,
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: 28,
          }}
        >
          {servicesData.map((s, i) => (
            <ServiceCard key={i} {...s} />
          ))}
        </div>
      </motion.div>
    </div>
  </Section>
);

/* ─── 3. PORTFOLIO ─── */
const portfolioData = [
  { img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&h=400&fit=crop', title: 'Startup Landing Page', cat: 'Web' },
  { img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=400&fit=crop', title: 'Analytics Dashboard', cat: 'Web' },
  { img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&h=400&fit=crop', title: 'Developer Portfolio', cat: 'Web' },
  { img: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=500&h=400&fit=crop', title: 'Fitness Tracker App', cat: 'Mobile' },
  { img: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=500&h=400&fit=crop', title: 'E-Commerce Rebrand', cat: 'Branding' },
  { img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=400&fit=crop', title: 'Social Media App', cat: 'Mobile' },
];

const Portfolio = () => {
  const [filter, setFilter] = useState('All');
  const tabs = ['All', 'Web', 'Mobile', 'Branding'];
  const filtered = filter === 'All' ? portfolioData : portfolioData.filter((p) => p.cat === filter);

  return (
    <Section id="portfolio">
      <SectionTitle label="My Work" title="Featured Projects" subtitle="A curated selection of recent projects across web, mobile, and branding." />

      {/* Filter tabs */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginBottom: 40, flexWrap: 'wrap' }}>
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            style={{
              fontFamily: fonts.body,
              fontSize: 14,
              fontWeight: 600,
              padding: '10px 24px',
              borderRadius: 30,
              border: 'none',
              cursor: 'pointer',
              background: filter === t ? colors.accent : colors.lightGray,
              color: filter === t ? colors.white : colors.gray,
              transition: 'all 0.3s',
            }}
          >
            {t}
          </button>
        ))}
      </div>

      <motion.div layout style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 24 }}>
        <AnimatePresence>
          {filtered.map((p, i) => (
            <motion.div
              key={p.title}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              style={{
                borderRadius: 16,
                overflow: 'hidden',
                position: 'relative',
                cursor: 'pointer',
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              }}
            >
              <img
                src={p.img}
                alt={p.title}
                style={{ width: '100%', height: 260, objectFit: 'cover', display: 'block' }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(45,52,54,0.85) 0%, transparent 60%)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  padding: 24,
                }}
              >
                <span
                  style={{
                    fontFamily: fonts.body,
                    fontSize: 12,
                    fontWeight: 600,
                    color: colors.lightPurple,
                    textTransform: 'uppercase',
                    letterSpacing: 1,
                  }}
                >
                  {p.cat}
                </span>
                <h3
                  style={{
                    fontFamily: fonts.heading,
                    fontSize: 18,
                    fontWeight: 700,
                    color: colors.white,
                    margin: '4px 0 0',
                  }}
                >
                  {p.title}
                </h3>
              </div>
              <motion.div
                whileHover={{ opacity: 1 }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: `${colors.accent}dd`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: 0,
                  transition: 'opacity 0.3s',
                }}
              >
                <FiExternalLink size={32} color={colors.white} />
              </motion.div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
};

/* ─── 4. PROCESS ─── */
const processSteps = [
  { icon: <FiTarget size={28} />, title: 'Discovery', desc: 'Understanding your goals, audience, and project scope through collaborative workshops.' },
  { icon: <FiPenTool size={28} />, title: 'Design', desc: 'Wireframes, mockups, and prototypes refined with your feedback at every step.' },
  { icon: <FiCode size={28} />, title: 'Development', desc: 'Clean, performant code built with modern frameworks and best practices.' },
  { icon: <FiZap size={28} />, title: 'Launch', desc: 'Thorough QA, deployment, and ongoing support to ensure long-term success.' },
];

const Process = () => (
  <Section id="process" style={{ background: colors.lightGray, maxWidth: '100%', padding: '100px 20px' }}>
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <SectionTitle label="How I Work" title="My Process" subtitle="A proven four-step approach that turns ideas into polished digital products." />
      <div style={{ position: 'relative' }}>
        {/* Connecting line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            top: 48,
            left: '10%',
            right: '10%',
            height: 3,
            background: `linear-gradient(90deg, ${colors.accent}, ${colors.lightPurple})`,
            transformOrigin: 'left',
            zIndex: 0,
            display: 'var(--line-display, block)',
          }}
        />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 32, position: 'relative', zIndex: 1 }}
        >
          {processSteps.map((step, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              style={{ textAlign: 'center' }}
            >
              <div
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: '50%',
                  background: colors.white,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                  color: colors.accent,
                  boxShadow: '0 4px 20px rgba(108,92,231,0.15)',
                  border: `3px solid ${colors.accent}`,
                  position: 'relative',
                }}
              >
                {step.icon}
                <span
                  style={{
                    position: 'absolute',
                    top: -6,
                    right: -6,
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    background: colors.accent,
                    color: colors.white,
                    fontFamily: fonts.heading,
                    fontSize: 12,
                    fontWeight: 800,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {i + 1}
                </span>
              </div>
              <h3 style={{ fontFamily: fonts.heading, fontSize: 18, fontWeight: 700, color: colors.dark, margin: '0 0 8px' }}>
                {step.title}
              </h3>
              <p style={{ fontFamily: fonts.body, fontSize: 14, color: colors.gray, lineHeight: 1.7, margin: 0 }}>
                {step.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  </Section>
);

/* ─── 5. TESTIMONIALS ─── */
const testimonials = [
  { name: 'Sarah Chen', role: 'CEO, Bloom Studio', stars: 5, text: 'Taylor transformed our outdated website into a conversion machine. Revenue increased 40% within the first quarter after launch.' },
  { name: 'Marcus Rivera', role: 'Founder, NovaTech', stars: 5, text: 'Incredibly professional and detail-oriented. Taylor delivered our mobile app ahead of schedule and exceeded every expectation.' },
  { name: 'Emily Watson', role: 'Marketing Director, Elevate', stars: 5, text: 'The rebrand Taylor crafted perfectly captures our company values. Our team and clients absolutely love the new identity.' },
  { name: 'David Park', role: 'CTO, Streamline AI', stars: 4, text: 'Great communication throughout the project. Taylor has a rare ability to balance aesthetics with technical performance.' },
];

const Testimonials = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setActive((p) => (p + 1) % testimonials.length), 5000);
    return () => clearInterval(interval);
  }, []);

  const t = testimonials[active];

  return (
    <Section id="testimonials">
      <SectionTitle label="Client Love" title="Testimonials" subtitle="Hear directly from the clients who have trusted me with their vision." />
      <div style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.4 }}
          >
            <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginBottom: 20 }}>
              {Array.from({ length: 5 }).map((_, i) => (
                <FiStar
                  key={i}
                  size={20}
                  style={{
                    color: i < t.stars ? '#f9ca24' : colors.border,
                    fill: i < t.stars ? '#f9ca24' : 'none',
                  }}
                />
              ))}
            </div>
            <p
              style={{
                fontFamily: fonts.body,
                fontSize: 18,
                color: colors.dark,
                lineHeight: 1.8,
                fontStyle: 'italic',
                margin: '0 0 28px',
              }}
            >
              &ldquo;{t.text}&rdquo;
            </p>
            <p style={{ fontFamily: fonts.heading, fontSize: 16, fontWeight: 700, color: colors.dark, margin: 0 }}>
              {t.name}
            </p>
            <p style={{ fontFamily: fonts.body, fontSize: 13, color: colors.gray, margin: '4px 0 0' }}>
              {t.role}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 32 }}>
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              style={{
                width: active === i ? 28 : 10,
                height: 10,
                borderRadius: 10,
                border: 'none',
                cursor: 'pointer',
                background: active === i ? colors.accent : colors.border,
                transition: 'all 0.3s',
              }}
            />
          ))}
        </div>
      </div>
    </Section>
  );
};

/* ─── 6. STATS ─── */
const statsData = [
  { icon: <FiBriefcase size={28} />, value: '120+', label: 'Projects Completed' },
  { icon: <FiUsers size={28} />, value: '85+', label: 'Happy Clients' },
  { icon: <FiClock size={28} />, value: '6+', label: 'Years Experience' },
  { icon: <FiAward size={28} />, value: '12', label: 'Awards' },
];

const Stats = () => (
  <section
    style={{
      background: `linear-gradient(135deg, ${colors.dark} 0%, #1e1e2f 100%)`,
      padding: '80px 20px',
    }}
  >
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      style={{
        maxWidth: 1200,
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 32,
        textAlign: 'center',
      }}
    >
      {statsData.map((s, i) => (
        <motion.div key={i} variants={fadeInUp}>
          <div style={{ color: colors.accent, marginBottom: 12 }}>{s.icon}</div>
          <span
            style={{
              fontFamily: fonts.heading,
              fontSize: 42,
              fontWeight: 900,
              color: colors.white,
              display: 'block',
            }}
          >
            {s.value}
          </span>
          <span style={{ fontFamily: fonts.body, fontSize: 14, color: colors.lightPurple }}>{s.label}</span>
        </motion.div>
      ))}
    </motion.div>
  </section>
);

/* ─── 7. PRICING ─── */
const pricingPlans = [
  {
    name: 'Basic',
    price: '$999',
    desc: 'Perfect for small projects and landing pages.',
    features: ['Single page design', 'Responsive layout', 'Basic SEO setup', '2 revision rounds', '1-week delivery', 'Email support'],
    highlighted: false,
  },
  {
    name: 'Professional',
    price: '$2,499',
    desc: 'Ideal for growing businesses and startups.',
    features: ['Up to 8 pages', 'Custom animations', 'Advanced SEO', 'CMS integration', 'Unlimited revisions', 'Priority support'],
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: '$5,999',
    desc: 'Full-scale digital solutions for larger teams.',
    features: ['Unlimited pages', 'E-commerce ready', 'API integrations', 'Performance audit', 'Dedicated manager', '90-day post-launch support'],
    highlighted: false,
  },
];

const Pricing = () => (
  <Section id="pricing">
    <SectionTitle label="Investment" title="Pricing Plans" subtitle="Transparent pricing with no hidden fees. Every plan includes strategy and support." />
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: 28,
        alignItems: 'stretch',
      }}
    >
      {pricingPlans.map((plan, i) => (
        <motion.div
          key={i}
          variants={fadeInUp}
          style={{
            background: plan.highlighted
              ? `linear-gradient(135deg, ${colors.accent}, ${colors.lightPurple})`
              : colors.white,
            borderRadius: 20,
            padding: 40,
            display: 'flex',
            flexDirection: 'column',
            boxShadow: plan.highlighted
              ? '0 12px 40px rgba(108,92,231,0.3)'
              : '0 4px 24px rgba(0,0,0,0.06)',
            border: plan.highlighted ? 'none' : `1px solid ${colors.border}`,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {plan.highlighted && (
            <span
              style={{
                position: 'absolute',
                top: 16,
                right: -30,
                background: '#f9ca24',
                color: colors.dark,
                fontFamily: fonts.body,
                fontSize: 11,
                fontWeight: 700,
                padding: '4px 40px',
                transform: 'rotate(45deg)',
              }}
            >
              POPULAR
            </span>
          )}
          <h3
            style={{
              fontFamily: fonts.heading,
              fontSize: 20,
              fontWeight: 700,
              color: plan.highlighted ? colors.white : colors.dark,
              margin: '0 0 8px',
            }}
          >
            {plan.name}
          </h3>
          <p
            style={{
              fontFamily: fonts.body,
              fontSize: 13,
              color: plan.highlighted ? 'rgba(255,255,255,0.8)' : colors.gray,
              margin: '0 0 20px',
            }}
          >
            {plan.desc}
          </p>
          <div style={{ marginBottom: 28 }}>
            <span
              style={{
                fontFamily: fonts.heading,
                fontSize: 44,
                fontWeight: 900,
                color: plan.highlighted ? colors.white : colors.dark,
              }}
            >
              {plan.price}
            </span>
            <span
              style={{
                fontFamily: fonts.body,
                fontSize: 14,
                color: plan.highlighted ? 'rgba(255,255,255,0.7)' : colors.gray,
              }}
            >
              {' '}
              / project
            </span>
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 32px', flex: 1 }}>
            {plan.features.map((f, j) => (
              <li
                key={j}
                style={{
                  fontFamily: fonts.body,
                  fontSize: 14,
                  color: plan.highlighted ? 'rgba(255,255,255,0.9)' : colors.dark,
                  padding: '8px 0',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  borderBottom: `1px solid ${plan.highlighted ? 'rgba(255,255,255,0.15)' : colors.border}`,
                }}
              >
                <FiCheck size={16} color={plan.highlighted ? colors.white : colors.accent} />
                {f}
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            style={{
              fontFamily: fonts.body,
              fontSize: 15,
              fontWeight: 600,
              textAlign: 'center',
              padding: '14px 0',
              borderRadius: 30,
              textDecoration: 'none',
              background: plan.highlighted ? colors.white : colors.accent,
              color: plan.highlighted ? colors.accent : colors.white,
              transition: 'transform 0.2s',
            }}
          >
            Choose {plan.name}
          </a>
        </motion.div>
      ))}
    </motion.div>
  </Section>
);

/* ─── 8. FAQ ─── */
const faqData = [
  { q: 'What is your typical turnaround time?', a: 'Most projects are completed within 2-6 weeks depending on scope. Smaller landing pages can ship in as little as one week, while complex web applications may take 8-12 weeks.' },
  { q: 'Do you work with clients internationally?', a: 'Absolutely. I have worked with clients across 15+ countries. Communication happens via Slack, Zoom, or email, and I adapt to your time zone for key meetings.' },
  { q: 'What technologies do you specialize in?', a: 'I work primarily with React, Next.js, TypeScript, Node.js, and Figma. For mobile projects I use React Native. I am always expanding my toolkit based on project needs.' },
  { q: 'Do you offer ongoing maintenance?', a: 'Yes. After launch, I offer monthly maintenance packages starting at $300/mo that include security updates, performance monitoring, and minor feature enhancements.' },
  { q: 'How do revisions work?', a: 'Each plan includes a set number of revision rounds. A revision round consists of consolidated feedback that I address in one batch. Additional rounds can be added at a flat fee.' },
  { q: 'What is your payment structure?', a: 'I typically require 50% upfront and 50% upon project completion. For larger projects we can arrange milestone-based payments for added flexibility.' },
];

const FaqItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);

  return (
    <div
      style={{
        borderBottom: `1px solid ${colors.border}`,
        padding: '20px 0',
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: 0,
        }}
      >
        <span
          style={{
            fontFamily: fonts.heading,
            fontSize: 16,
            fontWeight: 600,
            color: colors.dark,
            textAlign: 'left',
          }}
        >
          {q}
        </span>
        {open ? (
          <FiChevronUp size={20} color={colors.accent} />
        ) : (
          <FiChevronDown size={20} color={colors.gray} />
        )}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ overflow: 'hidden' }}
          >
            <p
              style={{
                fontFamily: fonts.body,
                fontSize: 14,
                color: colors.gray,
                lineHeight: 1.8,
                margin: '12px 0 0',
              }}
            >
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => (
  <Section id="faq" style={{ background: colors.lightGray, maxWidth: '100%', padding: '100px 20px' }}>
    <div style={{ maxWidth: 760, margin: '0 auto' }}>
      <SectionTitle label="Questions" title="Frequently Asked" subtitle="Answers to the questions I get asked most often." />
      {faqData.map((item, i) => (
        <FaqItem key={i} {...item} />
      ))}
    </div>
  </Section>
);

/* ─── 9. CONTACT ─── */
const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', budget: '', message: '' });
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const inputStyle = {
    fontFamily: fonts.body,
    fontSize: 14,
    padding: '14px 18px',
    borderRadius: 12,
    border: `1px solid ${colors.border}`,
    outline: 'none',
    width: '100%',
    boxSizing: 'border-box',
    transition: 'border-color 0.3s',
  };

  const today = new Date();
  const calendarDays = Array.from({ length: 28 }, (_, i) => i + 1);
  const busyDays = [3, 7, 8, 14, 15, 21, 22];

  return (
    <Section id="contact">
      <SectionTitle label="Let's Talk" title="Get In Touch" subtitle="Have a project in mind? Let's discuss how I can help bring your vision to life." />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: 48,
        }}
      >
        {/* Form */}
        <motion.form
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          onSubmit={(e) => e.preventDefault()}
          style={{ display: 'flex', flexDirection: 'column', gap: 18 }}
        >
          <input
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            style={inputStyle}
          />
          <input
            name="email"
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            style={inputStyle}
          />
          <select
            name="budget"
            value={form.budget}
            onChange={handleChange}
            style={{ ...inputStyle, color: form.budget ? colors.dark : colors.gray }}
          >
            <option value="">Select Budget Range</option>
            <option value="1k-3k">$1,000 - $3,000</option>
            <option value="3k-5k">$3,000 - $5,000</option>
            <option value="5k-10k">$5,000 - $10,000</option>
            <option value="10k+">$10,000+</option>
          </select>
          <textarea
            name="message"
            placeholder="Tell me about your project..."
            rows={5}
            value={form.message}
            onChange={handleChange}
            style={{ ...inputStyle, resize: 'vertical' }}
          />
          <button
            type="submit"
            style={{
              fontFamily: fonts.body,
              fontSize: 15,
              fontWeight: 600,
              color: colors.white,
              background: colors.accent,
              border: 'none',
              padding: '16px 0',
              borderRadius: 30,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            Send Message <FiSend size={16} />
          </button>

          {/* Contact info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 12 }}>
            {[
              { icon: <FiMail size={16} />, text: 'hello@taylormorgan.dev' },
              { icon: <FiPhone size={16} />, text: '+1 (555) 234-5678' },
              { icon: <FiMapPin size={16} />, text: 'San Francisco, CA' },
            ].map((item, i) => (
              <div
                key={i}
                style={{ display: 'flex', alignItems: 'center', gap: 10, color: colors.gray, fontFamily: fonts.body, fontSize: 14 }}
              >
                <span style={{ color: colors.accent }}>{item.icon}</span>
                {item.text}
              </div>
            ))}
          </div>
        </motion.form>

        {/* Calendar mockup */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div
            style={{
              background: colors.white,
              borderRadius: 20,
              padding: 28,
              boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
              border: `1px solid ${colors.border}`,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h4 style={{ fontFamily: fonts.heading, fontSize: 16, fontWeight: 700, color: colors.dark, margin: 0 }}>
                <FiCalendar size={16} style={{ marginRight: 8, verticalAlign: 'middle', color: colors.accent }} />
                Availability — {today.toLocaleString('default', { month: 'long', year: 'numeric' })}
              </h4>
            </div>

            {/* Day labels */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, marginBottom: 8, textAlign: 'center' }}>
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
                <span key={d} style={{ fontFamily: fonts.body, fontSize: 11, fontWeight: 600, color: colors.gray }}>
                  {d}
                </span>
              ))}
            </div>

            {/* Days grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
              {calendarDays.map((day) => {
                const isBusy = busyDays.includes(day);
                const isToday = day === today.getDate();
                return (
                  <div
                    key={day}
                    style={{
                      aspectRatio: '1',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: 10,
                      fontFamily: fonts.body,
                      fontSize: 13,
                      fontWeight: isToday ? 700 : 400,
                      color: isBusy ? colors.gray : colors.dark,
                      background: isToday
                        ? colors.accent
                        : isBusy
                        ? '#f0f0f0'
                        : '#e8f5e9',
                      ...(isToday && { color: colors.white }),
                      cursor: isBusy ? 'not-allowed' : 'pointer',
                      position: 'relative',
                    }}
                  >
                    {day}
                  </div>
                );
              })}
            </div>

            <div style={{ display: 'flex', gap: 20, marginTop: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ width: 10, height: 10, borderRadius: 3, background: '#e8f5e9', display: 'inline-block' }} />
                <span style={{ fontFamily: fonts.body, fontSize: 11, color: colors.gray }}>Available</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ width: 10, height: 10, borderRadius: 3, background: '#f0f0f0', display: 'inline-block' }} />
                <span style={{ fontFamily: fonts.body, fontSize: 11, color: colors.gray }}>Booked</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
};

/* ─── FOOTER ─── */
const Footer = () => (
  <footer
    style={{
      background: colors.dark,
      padding: '48px 20px',
      textAlign: 'center',
    }}
  >
    <div style={{ display: 'flex', justifyContent: 'center', gap: 20, marginBottom: 20 }}>
      {[
        { icon: <FiGithub size={18} />, href: '#' },
        { icon: <FiLinkedin size={18} />, href: '#' },
        { icon: <FiTwitter size={18} />, href: '#' },
        { icon: <FiDribbble size={18} />, href: '#' },
      ].map((s, i) => (
        <a
          key={i}
          href={s.href}
          style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            border: `1px solid rgba(255,255,255,0.15)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: colors.lightPurple,
            textDecoration: 'none',
            transition: 'all 0.3s',
          }}
        >
          {s.icon}
        </a>
      ))}
    </div>
    <p style={{ fontFamily: fonts.body, fontSize: 13, color: 'rgba(255,255,255,0.4)', margin: 0 }}>
      &copy; {new Date().getFullYear()} Taylor Morgan. All rights reserved.
    </p>
  </footer>
);

/* ─── MAIN COMPONENT ─── */
const FreelancerTemplate = () => (
  <div style={{ fontFamily: fonts.body, color: colors.dark, background: colors.white, overflowX: 'hidden' }}>
    <Nav />
    <Hero />
    <Services />
    <Portfolio />
    <Process />
    <Testimonials />
    <Stats />
    <Pricing />
    <FAQ />
    <Contact />
    <Footer />
  </div>
);

export default FreelancerTemplate;
