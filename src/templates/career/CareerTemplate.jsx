import { useState, useEffect, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import {
  FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiTwitter,
  FiExternalLink, FiDownload, FiBriefcase, FiAward, FiCode,
  FiStar, FiArrowRight, FiSend, FiCheck, FiArrowUp, FiChevronLeft,
  FiChevronRight, FiUser, FiBookOpen
} from 'react-icons/fi'

const roles = ['Full Stack Developer', 'UI/UX Designer', 'Tech Lead', 'Problem Solver']

const skills = [
  { name: 'React & Next.js', level: 95 },
  { name: 'Node.js & Express', level: 90 },
  { name: 'Python & Django', level: 85 },
  { name: 'TypeScript', level: 92 },
  { name: 'AWS & Cloud', level: 80 },
  { name: 'UI/UX Design', level: 88 },
]

const experiences = [
  {
    year: '2022 - Present',
    role: 'Senior Full Stack Developer',
    company: 'TechCorp Inc.',
    description: 'Leading a team of 8 developers building enterprise SaaS solutions. Increased platform performance by 40%.',
  },
  {
    year: '2020 - 2022',
    role: 'Full Stack Developer',
    company: 'InnovateLab',
    description: 'Built and maintained 15+ client projects using React, Node.js, and AWS. Implemented CI/CD pipelines.',
  },
  {
    year: '2018 - 2020',
    role: 'Frontend Developer',
    company: 'DesignStudio',
    description: 'Created responsive web applications with pixel-perfect designs. Mentored 3 junior developers.',
  },
  {
    year: '2016 - 2018',
    role: 'Junior Developer',
    company: 'StartupXYZ',
    description: 'Developed features for a fintech platform serving 50K+ users. Won "Rising Star" award.',
  },
]

const projects = [
  {
    title: 'E-Commerce Platform',
    desc: 'Full-stack marketplace with real-time inventory',
    tech: ['React', 'Node.js', 'MongoDB'],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop',
  },
  {
    title: 'AI Dashboard',
    desc: 'Analytics dashboard with ML-powered insights',
    tech: ['Python', 'TensorFlow', 'D3.js'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop',
  },
  {
    title: 'Social Network',
    desc: 'Real-time social platform with messaging',
    tech: ['React', 'Firebase', 'WebSocket'],
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=500&h=300&fit=crop',
  },
  {
    title: 'Health Tracker',
    desc: 'Mobile-first health monitoring application',
    tech: ['React Native', 'GraphQL'],
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=500&h=300&fit=crop',
  },
  {
    title: 'Cloud IDE',
    desc: 'Browser-based code editor with live collaboration',
    tech: ['TypeScript', 'WebRTC', 'Docker'],
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=500&h=300&fit=crop',
  },
  {
    title: 'FinTech App',
    desc: 'Secure payment processing platform',
    tech: ['Stripe', 'Node.js', 'PostgreSQL'],
    image: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=500&h=300&fit=crop',
  },
]

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CTO at TechCorp',
    text: 'One of the most talented developers I have worked with. Exceptional problem-solving skills and a true team leader.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
  },
  {
    name: 'Michael Chen',
    role: 'Product Manager',
    text: 'Delivers high-quality code consistently. Great communicator and team player who always goes the extra mile.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
  },
  {
    name: 'Emily Rodriguez',
    role: 'Design Lead',
    text: 'Perfect bridge between design and development. Brings designs to life flawlessly with incredible attention to detail.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
  },
]

const stats = [
  { label: 'Years Experience', value: 8, suffix: '+', icon: FiBriefcase },
  { label: 'Projects Completed', value: 50, suffix: '+', icon: FiCode },
  { label: 'Happy Clients', value: 35, suffix: '+', icon: FiStar },
  { label: 'Awards Won', value: 12, suffix: '', icon: FiAward },
]

const education = [
  {
    degree: 'M.S. Computer Science',
    school: 'Stanford University',
    year: '2014 - 2016',
    description: 'Specialized in distributed systems and machine learning. Published 2 research papers.',
  },
  {
    degree: 'B.S. Software Engineering',
    school: 'MIT',
    year: '2010 - 2014',
    description: 'Graduated summa cum laude. President of the Computer Science Society.',
  },
]

const navLinks = ['About', 'Skills', 'Experience', 'Projects', 'Education', 'Testimonials', 'Contact']

const accent = '#e94560'
const darkBg = '#1a1a2e'
const darkBgLight = '#16213e'
const darkBgLighter = '#0f3460'
const textLight = '#e0e0e0'
const textMuted = '#a0a0b0'

function AnimatedCounter({ target, suffix }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const duration = 2000
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [isInView, target])

  return <span ref={ref}>{count}{suffix}</span>
}

function SkillBar({ name, level, delay }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <div ref={ref} style={{ marginBottom: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        <span style={{ color: textLight, fontSize: 15, fontWeight: 500 }}>{name}</span>
        <span style={{ color: accent, fontSize: 14, fontWeight: 600 }}>{level}%</span>
      </div>
      <div style={{ height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: delay * 0.15, ease: 'easeOut' }}
          style={{
            height: '100%',
            borderRadius: 4,
            background: `linear-gradient(90deg, ${accent}, #c23152)`,
            boxShadow: `0 0 12px ${accent}66`,
          }}
        />
      </div>
    </div>
  )
}

function SectionTitle({ children, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      style={{ textAlign: 'center', marginBottom: 60 }}
    >
      <h2 style={{
        fontSize: 'clamp(28px, 4vw, 42px)',
        fontWeight: 700,
        color: '#fff',
        marginBottom: 12,
        position: 'relative',
        display: 'inline-block',
      }}>
        {children}
        <span style={{
          position: 'absolute',
          bottom: -8,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 60,
          height: 3,
          borderRadius: 2,
          background: accent,
        }} />
      </h2>
      {subtitle && (
        <p style={{ color: textMuted, fontSize: 16, marginTop: 20, maxWidth: 560, marginLeft: 'auto', marginRight: 'auto' }}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}

export default function CareerTemplate() {
  const [currentRole, setCurrentRole] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  // Typing effect
  useEffect(() => {
    let charIndex = 0
    let isDeleting = false
    let timeout

    const type = () => {
      const current = roles[currentRole]
      if (!isDeleting) {
        setDisplayText(current.substring(0, charIndex + 1))
        charIndex++
        if (charIndex === current.length) {
          timeout = setTimeout(() => {
            isDeleting = true
            type()
          }, 2000)
          return
        }
      } else {
        setDisplayText(current.substring(0, charIndex - 1))
        charIndex--
        if (charIndex === 0) {
          isDeleting = false
          setCurrentRole((prev) => (prev + 1) % roles.length)
          timeout = setTimeout(type, 500)
          return
        }
      }
      timeout = setTimeout(type, isDeleting ? 50 : 100)
    }
    type()
    return () => clearTimeout(timeout)
  }, [currentRole])

  // Auto-rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  // Back to top visibility
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const el = document.getElementById(id.toLowerCase())
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    setMobileMenuOpen(false)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setFormData({ name: '', email: '', message: '' })
  }

  const fadeUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 },
  }

  const staggerContainer = {
    initial: {},
    whileInView: { transition: { staggerChildren: 0.1 } },
    viewport: { once: true },
  }

  const staggerItem = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
  }

  return (
    <div style={{ background: darkBg, minHeight: '100vh', fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif", color: textLight, overflowX: 'hidden' }}>
      {/* Global responsive styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        ::selection { background: ${accent}88; color: #fff; }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.8; }
        }
        @keyframes gradient-shift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @media (max-width: 768px) {
          .career-nav-links { display: none !important; }
          .career-mobile-toggle { display: flex !important; }
          .career-hero-content { flex-direction: column !important; text-align: center !important; }
          .career-hero-left { align-items: center !important; }
          .career-about-grid { flex-direction: column !important; }
          .career-projects-grid { grid-template-columns: 1fr !important; }
          .career-stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .career-skills-grid { grid-template-columns: 1fr !important; }
          .career-contact-grid { flex-direction: column !important; }
          .career-exp-item { flex-direction: column !important; }
          .career-exp-year { min-width: auto !important; margin-bottom: 8px !important; }
          .career-section { padding: 60px 20px !important; }
          .career-edu-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 480px) {
          .career-stats-grid { grid-template-columns: 1fr !important; gap: 16px !important; }
        }
      `}</style>

      {/* Navigation */}
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          padding: '16px 40px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: `${darkBg}ee`,
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        <motion.span
          whileHover={{ scale: 1.05 }}
          style={{ fontSize: 24, fontWeight: 800, color: '#fff', cursor: 'pointer', letterSpacing: -0.5 }}
          onClick={scrollToTop}
        >
          Alex<span style={{ color: accent }}>.</span>Dev
        </motion.span>

        <div className="career-nav-links" style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
          {navLinks.map((link) => (
            <motion.span
              key={link}
              whileHover={{ color: accent }}
              onClick={() => scrollToSection(link)}
              style={{ color: textMuted, cursor: 'pointer', fontSize: 14, fontWeight: 500, transition: 'color 0.2s' }}
            >
              {link}
            </motion.span>
          ))}
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: `0 0 20px ${accent}44` }}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: '8px 20px',
              background: accent,
              color: '#fff',
              border: 'none',
              borderRadius: 6,
              fontSize: 14,
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <FiDownload size={14} /> Resume
          </motion.button>
        </div>

        <motion.div
          className="career-mobile-toggle"
          whileTap={{ scale: 0.9 }}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            display: 'none',
            width: 36,
            height: 36,
            borderRadius: 8,
            background: 'rgba(255,255,255,0.08)',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            flexDirection: 'column',
            gap: 4,
          }}
        >
          <span style={{ width: 18, height: 2, background: '#fff', borderRadius: 1, transition: 'all 0.3s', transform: mobileMenuOpen ? 'rotate(45deg) translateY(6px)' : 'none' }} />
          <span style={{ width: 18, height: 2, background: '#fff', borderRadius: 1, transition: 'all 0.3s', opacity: mobileMenuOpen ? 0 : 1 }} />
          <span style={{ width: 18, height: 2, background: '#fff', borderRadius: 1, transition: 'all 0.3s', transform: mobileMenuOpen ? 'rotate(-45deg) translateY(-6px)' : 'none' }} />
        </motion.div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              position: 'fixed',
              top: 68,
              left: 0,
              right: 0,
              zIndex: 999,
              background: `${darkBg}f5`,
              backdropFilter: 'blur(16px)',
              padding: '20px 30px',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              borderBottom: `1px solid rgba(255,255,255,0.05)`,
            }}
          >
            {navLinks.map((link) => (
              <motion.span
                key={link}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection(link)}
                style={{ color: textLight, fontSize: 16, cursor: 'pointer', padding: '8px 0' }}
              >
                {link}
              </motion.span>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '100px 40px 60px',
      }}>
        {/* Animated background elements */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0 }}>
          <div style={{
            position: 'absolute',
            width: 600,
            height: 600,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${accent}15 0%, transparent 70%)`,
            top: '-10%',
            right: '-10%',
            animation: 'float 8s ease-in-out infinite',
          }} />
          <div style={{
            position: 'absolute',
            width: 400,
            height: 400,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${darkBgLighter}40 0%, transparent 70%)`,
            bottom: '10%',
            left: '-5%',
            animation: 'float 10s ease-in-out infinite 2s',
          }} />
          <div style={{
            position: 'absolute',
            width: 200,
            height: 200,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${accent}0a 0%, transparent 70%)`,
            top: '40%',
            left: '30%',
            animation: 'pulse 4s ease-in-out infinite',
          }} />
          {/* Grid lines */}
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }} />
        </div>

        <div className="career-hero-content" style={{
          maxWidth: 1100,
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 60,
          position: 'relative',
          zIndex: 1,
        }}>
          <div className="career-hero-left" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span style={{
                display: 'inline-block',
                padding: '6px 16px',
                background: `${accent}18`,
                border: `1px solid ${accent}33`,
                borderRadius: 20,
                fontSize: 13,
                color: accent,
                fontWeight: 500,
                marginBottom: 20,
              }}>
                Available for freelance work
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              style={{
                fontSize: 'clamp(36px, 5vw, 64px)',
                fontWeight: 800,
                lineHeight: 1.1,
                color: '#fff',
                marginBottom: 16,
                letterSpacing: -1,
              }}
            >
              Hi, I'm <span style={{ color: accent }}>Alex</span>
              <br />
              <span style={{ color: accent }}>Morgan</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              style={{ fontSize: 'clamp(18px, 2.5vw, 26px)', color: textMuted, marginBottom: 28, height: 36 }}
            >
              {displayText}
              <span style={{ color: accent, animation: 'blink 1s infinite', fontWeight: 300 }}>|</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              style={{ fontSize: 16, color: textMuted, lineHeight: 1.7, maxWidth: 480, marginBottom: 32 }}
            >
              Crafting exceptional digital experiences with 8+ years of expertise in full-stack development,
              UI/UX design, and cloud architecture.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: `0 8px 30px ${accent}44` }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('Contact')}
                style={{
                  padding: '14px 32px',
                  background: `linear-gradient(135deg, ${accent}, #c23152)`,
                  color: '#fff',
                  border: 'none',
                  borderRadius: 8,
                  fontSize: 15,
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                Let's Talk <FiArrowRight size={16} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, background: 'rgba(255,255,255,0.12)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('Projects')}
                style={{
                  padding: '14px 32px',
                  background: 'rgba(255,255,255,0.06)',
                  color: '#fff',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: 8,
                  fontSize: 15,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                View Projects
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              style={{ display: 'flex', gap: 16, marginTop: 36 }}
            >
              {[
                { icon: FiGithub, href: '#' },
                { icon: FiLinkedin, href: '#' },
                { icon: FiTwitter, href: '#' },
              ].map(({ icon: Icon, href }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  whileHover={{ scale: 1.15, color: accent }}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: 'rgba(255,255,255,0.06)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: textMuted,
                    textDecoration: 'none',
                    transition: 'all 0.2s',
                  }}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{ position: 'relative', flexShrink: 0 }}
          >
            <div style={{
              width: 'clamp(260px, 22vw, 340px)',
              height: 'clamp(260px, 22vw, 340px)',
              borderRadius: '50%',
              overflow: 'hidden',
              border: `3px solid ${accent}44`,
              boxShadow: `0 0 60px ${accent}22, 0 0 120px ${accent}11`,
              position: 'relative',
            }}>
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"
                alt="Alex Morgan"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            {/* Decorative ring */}
            <div style={{
              position: 'absolute',
              inset: -16,
              borderRadius: '50%',
              border: `1px dashed ${accent}33`,
              animation: 'float 6s ease-in-out infinite',
            }} />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ opacity: { delay: 1.5 }, y: { repeat: Infinity, duration: 2 } }}
          style={{ position: 'absolute', bottom: 30, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}
        >
          <span style={{ fontSize: 11, color: textMuted, textTransform: 'uppercase', letterSpacing: 2 }}>Scroll</span>
          <div style={{ width: 1, height: 30, background: `linear-gradient(to bottom, ${accent}, transparent)` }} />
        </motion.div>
      </section>

      {/* Stats Section */}
      <section style={{ padding: '0 40px 80px', position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div className="career-stats-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 24,
          }}>
            {stats.map(({ label, value, suffix, icon: Icon }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4, boxShadow: `0 12px 40px rgba(0,0,0,0.3)` }}
                style={{
                  background: darkBgLight,
                  borderRadius: 14,
                  padding: 28,
                  textAlign: 'center',
                  border: '1px solid rgba(255,255,255,0.05)',
                  transition: 'all 0.3s',
                }}
              >
                <Icon size={24} style={{ color: accent, marginBottom: 12 }} />
                <div style={{ fontSize: 36, fontWeight: 800, color: '#fff', marginBottom: 4 }}>
                  <AnimatedCounter target={value} suffix={suffix} />
                </div>
                <div style={{ fontSize: 13, color: textMuted, fontWeight: 500 }}>{label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="career-section" style={{ padding: '80px 40px', background: darkBgLight }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <SectionTitle subtitle="A glimpse into who I am and what drives my passion for technology">About Me</SectionTitle>
          <div className="career-about-grid" style={{ display: 'flex', gap: 60, alignItems: 'center' }}>
            <motion.div
              {...fadeUp}
              style={{ flex: '0 0 280px' }}
            >
              <div style={{
                width: 280,
                height: 340,
                borderRadius: 16,
                overflow: 'hidden',
                position: 'relative',
                boxShadow: `0 20px 60px rgba(0,0,0,0.4)`,
              }}>
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"
                  alt="Alex Morgan"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{
                  position: 'absolute',
                  inset: 0,
                  background: `linear-gradient(to top, ${darkBg}88 0%, transparent 50%)`,
                }} />
              </div>
            </motion.div>
            <motion.div {...fadeUp} style={{ flex: 1 }}>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: textMuted, marginBottom: 20 }}>
                I'm a passionate full-stack developer with over 8 years of experience building scalable web
                applications and leading development teams. My journey started with a curiosity for how things
                work on the web, and it has evolved into a career dedicated to crafting elegant, performant,
                and user-centric digital solutions.
              </p>
              <p style={{ fontSize: 16, lineHeight: 1.8, color: textMuted, marginBottom: 28 }}>
                When I'm not coding, you'll find me contributing to open-source projects, writing technical
                articles, or mentoring aspiring developers. I believe in clean code, continuous learning,
                and the power of technology to make a positive impact on the world.
              </p>
              <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
                {[
                  { icon: FiMapPin, text: 'San Francisco, CA' },
                  { icon: FiMail, text: 'alex@morgan.dev' },
                  { icon: FiPhone, text: '+1 (555) 123-4567' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 8, color: textMuted, fontSize: 14 }}>
                    <Icon size={16} style={{ color: accent }} />
                    {text}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="career-section" style={{ padding: '80px 40px' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <SectionTitle subtitle="Technologies and tools I work with on a daily basis">Skills & Expertise</SectionTitle>
          <div className="career-skills-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0 60px' }}>
            {skills.map((skill, i) => (
              <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="career-section" style={{ padding: '80px 40px', background: darkBgLight }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <SectionTitle subtitle="My professional journey and the milestones along the way">Work Experience</SectionTitle>
          <div style={{ position: 'relative' }}>
            {/* Timeline line */}
            <div style={{
              position: 'absolute',
              left: 140,
              top: 0,
              bottom: 0,
              width: 2,
              background: `linear-gradient(to bottom, ${accent}, ${accent}22)`,
            }} />
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="career-exp-item"
                style={{
                  display: 'flex',
                  gap: 40,
                  marginBottom: 40,
                  position: 'relative',
                }}
              >
                <div className="career-exp-year" style={{ minWidth: 120, textAlign: 'right', paddingTop: 4 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: accent }}>{exp.year}</span>
                </div>
                {/* Timeline dot */}
                <div style={{
                  position: 'absolute',
                  left: 133,
                  top: 6,
                  width: 14,
                  height: 14,
                  borderRadius: '50%',
                  background: darkBgLight,
                  border: `3px solid ${accent}`,
                  zIndex: 1,
                }} />
                <motion.div
                  whileHover={{ y: -3, boxShadow: `0 12px 40px rgba(0,0,0,0.3)` }}
                  style={{
                    flex: 1,
                    background: darkBg,
                    borderRadius: 14,
                    padding: 28,
                    border: '1px solid rgba(255,255,255,0.06)',
                    marginLeft: 20,
                    transition: 'all 0.3s',
                  }}
                >
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 4 }}>{exp.role}</h3>
                  <span style={{ fontSize: 14, color: accent, fontWeight: 500 }}>{exp.company}</span>
                  <p style={{ fontSize: 14, color: textMuted, lineHeight: 1.7, marginTop: 12 }}>{exp.description}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="career-section" style={{ padding: '80px 40px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <SectionTitle subtitle="A selection of projects that showcase my skills and passion">Featured Projects</SectionTitle>
          <div className="career-projects-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 28,
          }}>
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                style={{
                  background: darkBgLight,
                  borderRadius: 16,
                  overflow: 'hidden',
                  border: '1px solid rgba(255,255,255,0.05)',
                  transition: 'all 0.3s',
                  cursor: 'pointer',
                }}
              >
                <div style={{ position: 'relative', overflow: 'hidden', height: 180 }}>
                  <motion.img
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.4 }}
                    src={project.image}
                    alt={project.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: `linear-gradient(to top, ${darkBgLight} 0%, transparent 60%)`,
                  }} />
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: `${accent}33`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <FiExternalLink size={28} color="#fff" />
                  </motion.div>
                </div>
                <div style={{ padding: '20px 24px 24px' }}>
                  <h3 style={{ fontSize: 17, fontWeight: 700, color: '#fff', marginBottom: 6 }}>{project.title}</h3>
                  <p style={{ fontSize: 13, color: textMuted, lineHeight: 1.6, marginBottom: 14 }}>{project.desc}</p>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {project.tech.map((t) => (
                      <span key={t} style={{
                        fontSize: 11,
                        padding: '4px 10px',
                        borderRadius: 4,
                        background: `${accent}15`,
                        color: accent,
                        fontWeight: 500,
                      }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="career-section" style={{ padding: '80px 40px', background: darkBgLight }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <SectionTitle subtitle="Academic background that laid the foundation for my career">Education</SectionTitle>
          <div className="career-edu-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 28 }}>
            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                whileHover={{ y: -4, boxShadow: `0 12px 40px rgba(0,0,0,0.3)` }}
                style={{
                  background: darkBg,
                  borderRadius: 16,
                  padding: 32,
                  border: '1px solid rgba(255,255,255,0.06)',
                  transition: 'all 0.3s',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                  <div style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: `${accent}18`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                    <FiBookOpen size={20} style={{ color: accent }} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: 17, fontWeight: 700, color: '#fff' }}>{edu.degree}</h3>
                    <span style={{ fontSize: 14, color: accent, fontWeight: 500 }}>{edu.school}</span>
                  </div>
                </div>
                <span style={{ fontSize: 12, color: textMuted, fontWeight: 500 }}>{edu.year}</span>
                <p style={{ fontSize: 14, color: textMuted, lineHeight: 1.7, marginTop: 12 }}>{edu.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="career-section" style={{ padding: '80px 40px' }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <SectionTitle subtitle="What colleagues and clients have to say about working with me">Testimonials</SectionTitle>
          <div style={{ position: 'relative', minHeight: 240 }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
                style={{
                  background: darkBgLight,
                  borderRadius: 20,
                  padding: 40,
                  textAlign: 'center',
                  border: '1px solid rgba(255,255,255,0.06)',
                  position: 'relative',
                }}
              >
                {/* Quote mark */}
                <div style={{
                  position: 'absolute',
                  top: 20,
                  left: 30,
                  fontSize: 60,
                  color: `${accent}22`,
                  fontFamily: 'Georgia, serif',
                  lineHeight: 1,
                }}>
                  &ldquo;
                </div>
                <img
                  src={testimonials[activeTestimonial].avatar}
                  alt={testimonials[activeTestimonial].name}
                  style={{
                    width: 72,
                    height: 72,
                    borderRadius: '50%',
                    objectFit: 'cover',
                    margin: '0 auto 20px',
                    border: `3px solid ${accent}33`,
                  }}
                />
                <p style={{ fontSize: 16, color: textLight, lineHeight: 1.8, marginBottom: 20, fontStyle: 'italic' }}>
                  "{testimonials[activeTestimonial].text}"
                </p>
                <h4 style={{ fontSize: 16, fontWeight: 700, color: '#fff', marginBottom: 4 }}>
                  {testimonials[activeTestimonial].name}
                </h4>
                <span style={{ fontSize: 13, color: accent }}>{testimonials[activeTestimonial].role}</span>
              </motion.div>
            </AnimatePresence>

            {/* Navigation arrows */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginTop: 24 }}>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <FiChevronLeft size={18} />
              </motion.button>
              {/* Dots */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                {testimonials.map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      width: i === activeTestimonial ? 24 : 8,
                      background: i === activeTestimonial ? accent : 'rgba(255,255,255,0.2)',
                    }}
                    onClick={() => setActiveTestimonial(i)}
                    style={{
                      height: 8,
                      borderRadius: 4,
                      cursor: 'pointer',
                      transition: 'all 0.3s',
                    }}
                  />
                ))}
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setActiveTestimonial((prev) => (prev + 1) % testimonials.length)}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <FiChevronRight size={18} />
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="career-section" style={{ padding: '80px 40px', background: darkBgLight }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <SectionTitle subtitle="Have a project in mind? Let's work together to make it happen">Get In Touch</SectionTitle>
          <div className="career-contact-grid" style={{ display: 'flex', gap: 50, alignItems: 'flex-start' }}>
            {/* Contact Info */}
            <motion.div {...fadeUp} style={{ flex: 1 }}>
              <h3 style={{ fontSize: 22, fontWeight: 700, color: '#fff', marginBottom: 16 }}>
                Let's create something amazing together
              </h3>
              <p style={{ fontSize: 15, color: textMuted, lineHeight: 1.8, marginBottom: 32 }}>
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of
                your vision. Feel free to reach out through the form or any of the channels below.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {[
                  { icon: FiMail, label: 'Email', value: 'alex@morgan.dev' },
                  { icon: FiPhone, label: 'Phone', value: '+1 (555) 123-4567' },
                  { icon: FiMapPin, label: 'Location', value: 'San Francisco, CA' },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{
                      width: 48,
                      height: 48,
                      borderRadius: 12,
                      background: `${accent}15`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <Icon size={20} style={{ color: accent }} />
                    </div>
                    <div>
                      <div style={{ fontSize: 12, color: textMuted, marginBottom: 2, textTransform: 'uppercase', letterSpacing: 1 }}>{label}</div>
                      <div style={{ fontSize: 15, color: textLight, fontWeight: 500 }}>{value}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 12, marginTop: 32 }}>
                {[
                  { icon: FiGithub, href: '#' },
                  { icon: FiLinkedin, href: '#' },
                  { icon: FiTwitter, href: '#' },
                ].map(({ icon: Icon, href }, i) => (
                  <motion.a
                    key={i}
                    href={href}
                    whileHover={{ scale: 1.1, background: accent }}
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: 'rgba(255,255,255,0.06)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: textLight,
                      textDecoration: 'none',
                      transition: 'all 0.2s',
                    }}
                  >
                    <Icon size={18} />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{
                flex: 1,
                background: darkBg,
                borderRadius: 20,
                padding: 36,
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', fontSize: 13, color: textMuted, marginBottom: 8, fontWeight: 500 }}>
                  Your Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                  required
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 10,
                    color: '#fff',
                    fontSize: 14,
                    outline: 'none',
                    transition: 'border-color 0.2s',
                  }}
                  onFocus={(e) => e.target.style.borderColor = accent}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                />
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', fontSize: 13, color: textMuted, marginBottom: 8, fontWeight: 500 }}>
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@example.com"
                  required
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 10,
                    color: '#fff',
                    fontSize: 14,
                    outline: 'none',
                    transition: 'border-color 0.2s',
                  }}
                  onFocus={(e) => e.target.style.borderColor = accent}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                />
              </div>
              <div style={{ marginBottom: 24 }}>
                <label style={{ display: 'block', fontSize: 13, color: textMuted, marginBottom: 8, fontWeight: 500 }}>
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your project..."
                  required
                  rows={5}
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 10,
                    color: '#fff',
                    fontSize: 14,
                    outline: 'none',
                    resize: 'vertical',
                    fontFamily: 'inherit',
                    transition: 'border-color 0.2s',
                  }}
                  onFocus={(e) => e.target.style.borderColor = accent}
                  onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02, boxShadow: `0 8px 30px ${accent}44` }}
                whileTap={{ scale: 0.98 }}
                style={{
                  width: '100%',
                  padding: '16px 24px',
                  background: submitted ? '#2ecc71' : `linear-gradient(135deg, ${accent}, #c23152)`,
                  color: '#fff',
                  border: 'none',
                  borderRadius: 10,
                  fontSize: 15,
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  transition: 'background 0.3s',
                }}
              >
                {submitted ? (
                  <>
                    <FiCheck size={18} /> Message Sent!
                  </>
                ) : (
                  <>
                    <FiSend size={16} /> Send Message
                  </>
                )}
              </motion.button>
            </motion.form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        padding: '40px 40px',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <motion.span
            style={{ fontSize: 22, fontWeight: 800, color: '#fff', display: 'block', marginBottom: 16 }}
          >
            Alex<span style={{ color: accent }}>.</span>Dev
          </motion.span>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 28, marginBottom: 20, flexWrap: 'wrap' }}>
            {navLinks.map((link) => (
              <span
                key={link}
                onClick={() => scrollToSection(link)}
                style={{ color: textMuted, fontSize: 13, cursor: 'pointer', transition: 'color 0.2s' }}
                onMouseEnter={(e) => e.target.style.color = accent}
                onMouseLeave={(e) => e.target.style.color = textMuted}
              >
                {link}
              </span>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginBottom: 24 }}>
            {[FiGithub, FiLinkedin, FiTwitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 8,
                  background: 'rgba(255,255,255,0.04)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: textMuted,
                  textDecoration: 'none',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.color = accent; e.currentTarget.style.background = `${accent}18` }}
                onMouseLeave={(e) => { e.currentTarget.style.color = textMuted; e.currentTarget.style.background = 'rgba(255,255,255,0.04)' }}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
          <p style={{ color: textMuted, fontSize: 13 }}>
            &copy; {new Date().getFullYear()} Alex Morgan. All rights reserved. Built with React & Framer Motion.
          </p>
        </div>
      </footer>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            whileHover={{ scale: 1.1, boxShadow: `0 8px 30px ${accent}55` }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            style={{
              position: 'fixed',
              bottom: 30,
              right: 30,
              width: 48,
              height: 48,
              borderRadius: 14,
              background: `linear-gradient(135deg, ${accent}, #c23152)`,
              color: '#fff',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 999,
              boxShadow: `0 4px 20px ${accent}44`,
            }}
          >
            <FiArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
