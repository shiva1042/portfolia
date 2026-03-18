import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSmartphone, FiLayout, FiCheckCircle, FiSearch, FiTool, FiRefreshCw, FiStar, FiArrowRight, FiSend, FiMail, FiLinkedin, FiTwitter, FiGithub, FiCode, FiLayers, FiZap } from 'react-icons/fi';

const colors = { purple: '#7C3AED', blue: '#3B82F6', dark: '#111827', white: '#FFFFFF', gray: '#9CA3AF', card: '#1F2937', border: '#374151' };
const fonts = { heading: "'Montserrat', sans-serif", body: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const gradient = `linear-gradient(135deg, ${colors.purple}, ${colors.blue})`;

const services = [
  { icon: <FiSmartphone />, title: 'iOS Development', desc: 'Native Swift apps optimized for the Apple ecosystem.' },
  { icon: <FiCode />, title: 'Android Development', desc: 'Kotlin-first Android apps with Material Design.' },
  { icon: <FiLayers />, title: 'Cross-Platform', desc: 'React Native & Flutter apps for both platforms.' },
  { icon: <FiLayout />, title: 'UI/UX Design', desc: 'User-centered design that drives engagement.' },
  { icon: <FiCheckCircle />, title: 'QA & Testing', desc: 'Comprehensive testing across devices and OS versions.' },
  { icon: <FiTool />, title: 'Maintenance', desc: 'Ongoing support, updates, and performance monitoring.' },
];

const portfolio = [
  { name: 'FitTrack Pro', category: 'Health & Fitness', downloads: '2.4M+', color: '#10B981' },
  { name: 'PayFlow', category: 'Fintech', downloads: '1.8M+', color: '#F59E0B' },
  { name: 'StudyBuddy', category: 'Education', downloads: '900K+', color: '#EC4899' },
  { name: 'FoodDash', category: 'Food Delivery', downloads: '3.1M+', color: '#EF4444' },
];

const process = [
  { step: '01', title: 'Discovery', desc: 'We analyze your requirements, market, and users to define the project scope.', icon: <FiSearch /> },
  { step: '02', title: 'Design', desc: 'Wireframes and interactive prototypes to visualize the final product.', icon: <FiLayout /> },
  { step: '03', title: 'Develop', desc: 'Agile development with bi-weekly sprints and continuous integration.', icon: <FiCode /> },
  { step: '04', title: 'Launch', desc: 'App store optimization, deployment, and post-launch monitoring.', icon: <FiZap /> },
];

const technologies = ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'AWS Amplify', 'GraphQL', 'Node.js', 'PostgreSQL', 'MongoDB', 'Redux', 'TypeScript'];

const testimonials = [
  { name: 'Rachel Green', company: 'FitTrack', text: 'They transformed our fitness concept into a top-charting app. Exceptional quality and communication.' },
  { name: 'David Park', company: 'PayFlow', text: 'Our fintech app handles millions in transactions daily, thanks to their robust architecture.' },
  { name: 'Aisha Khan', company: 'StudyBuddy', text: 'From idea to 900K downloads in under a year. Best development partner we could ask for.' },
];

export default function AppDevTemplate() {
  const [formData, setFormData] = useState({ name: '', email: '', project: '', message: '' });

  return (
    <div style={{ fontFamily: fonts.body, color: colors.gray, background: colors.dark }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 20px', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 30% 50%, ${colors.purple}15 0%, transparent 50%), radial-gradient(ellipse at 70% 50%, ${colors.blue}15 0%, transparent 50%)` }} />
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={{ position: 'relative', zIndex: 1, maxWidth: '750px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 20px', borderRadius: '50px', background: `${colors.purple}20`, border: `1px solid ${colors.purple}40`, color: colors.purple, fontSize: '13px', fontWeight: 600, marginBottom: '32px' }}><FiSmartphone size={14} /> Mobile App Agency</div>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(36px, 6vw, 64px)', color: colors.white, fontWeight: 800, lineHeight: 1.1, marginBottom: '20px' }}>We Build Apps<br /><span style={{ background: gradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>People Love</span></h1>
          <p style={{ fontSize: '18px', color: colors.gray, maxWidth: '550px', margin: '0 auto 40px', lineHeight: 1.7 }}>From concept to launch, we craft beautiful mobile experiences that users love and businesses trust.</p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 36px', borderRadius: '12px', background: gradient, color: '#fff', fontFamily: fonts.heading, fontSize: '14px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>Start a Project</motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 36px', borderRadius: '12px', background: 'rgba(255,255,255,0.08)', color: '#fff', fontFamily: fonts.heading, fontSize: '14px', fontWeight: 700, border: '1px solid rgba(255,255,255,0.15)', cursor: 'pointer' }}>Our Work</motion.button>
          </div>
        </motion.div>
      </section>

      {/* Services */}
      <section style={{ padding: '100px 20px', maxWidth: 1200, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '36px', fontWeight: 800, color: '#fff' }}>What We Do</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
          {services.map((s, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -4 }} style={{ padding: '32px', borderRadius: '16px', background: colors.card, border: `1px solid ${colors.border}`, transition: 'transform 0.3s' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '22px', marginBottom: '16px' }}>{s.icon}</div>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '17px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>{s.title}</h3>
              <p style={{ color: colors.gray, fontSize: '14px', lineHeight: 1.7 }}>{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Portfolio */}
      <section style={{ padding: '100px 20px', background: colors.card }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ fontFamily: fonts.heading, fontSize: '36px', fontWeight: 800, color: '#fff', textAlign: 'center', marginBottom: '60px' }}>Our Portfolio</motion.h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '24px' }}>
            {portfolio.map((app, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -8 }} style={{ borderRadius: '24px', background: colors.dark, border: `1px solid ${colors.border}`, overflow: 'hidden', textAlign: 'center' }}>
                <div style={{ padding: '40px 20px 20px', background: `linear-gradient(180deg, ${app.color}15 0%, transparent 100%)` }}>
                  <div style={{ width: '80px', height: '140px', borderRadius: '16px', background: colors.dark, border: `2px solid ${app.color}40`, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><FiSmartphone size={28} style={{ color: app.color }} /></div>
                </div>
                <div style={{ padding: '20px' }}>
                  <h3 style={{ fontFamily: fonts.heading, fontSize: '16px', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>{app.name}</h3>
                  <div style={{ color: app.color, fontSize: '12px', fontWeight: 600, marginBottom: '4px' }}>{app.category}</div>
                  <div style={{ color: colors.gray, fontSize: '13px' }}>{app.downloads} downloads</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section style={{ padding: '100px 20px', maxWidth: 1000, margin: '0 auto' }}>
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ fontFamily: fonts.heading, fontSize: '36px', fontWeight: 800, color: '#fff', textAlign: 'center', marginBottom: '60px' }}>Our Process</motion.h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '24px' }}>
          {process.map((p, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', padding: '32px 20px' }}>
              <div style={{ fontFamily: fonts.heading, fontSize: '40px', fontWeight: 800, background: gradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '12px' }}>{p.step}</div>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: `${colors.purple}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: colors.purple, margin: '0 auto 16px', fontSize: '20px' }}>{p.icon}</div>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '16px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>{p.title}</h3>
              <p style={{ color: colors.gray, fontSize: '13px', lineHeight: 1.6 }}>{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Technologies */}
      <section style={{ padding: '60px 20px', background: colors.card }}>
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ fontFamily: fonts.heading, fontSize: '28px', fontWeight: 800, color: '#fff', marginBottom: '32px' }}>Technologies We Use</motion.h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
            {technologies.map((t, i) => <motion.span key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ padding: '8px 20px', borderRadius: '50px', background: `${colors.purple}10`, border: `1px solid ${colors.purple}30`, color: colors.purple, fontSize: '13px', fontWeight: 500 }}>{t}</motion.span>)}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '100px 20px', maxWidth: 1100, margin: '0 auto' }}>
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ fontFamily: fonts.heading, fontSize: '36px', fontWeight: 800, color: '#fff', textAlign: 'center', marginBottom: '60px' }}>Client Testimonials</motion.h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {testimonials.map((t, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ padding: '32px', borderRadius: '16px', background: colors.card, borderTop: `3px solid ${i === 0 ? colors.purple : i === 1 ? colors.blue : '#EC4899'}` }}>
              <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>{[...Array(5)].map((_, j) => <FiStar key={j} size={14} style={{ color: '#F59E0B', fill: '#F59E0B' }} />)}</div>
              <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, fontStyle: 'italic', marginBottom: '16px', fontSize: '14px' }}>"{t.text}"</p>
              <div style={{ color: '#fff', fontWeight: 600, fontSize: '14px' }}>{t.name}</div>
              <div style={{ color: colors.purple, fontSize: '12px' }}>{t.company}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section style={{ padding: '100px 20px', background: colors.card }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ fontFamily: fonts.heading, fontSize: '36px', fontWeight: 800, color: '#fff', textAlign: 'center', marginBottom: '12px' }}>Get a Quote</motion.h2>
          <p style={{ textAlign: 'center', color: colors.gray, marginBottom: '40px', fontSize: '15px' }}>Tell us about your project and we will get back within 24 hours.</p>
          <motion.form variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <input type="text" placeholder="Name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} style={{ padding: '14px', borderRadius: '12px', background: colors.dark, border: `1px solid ${colors.border}`, color: '#fff', fontFamily: fonts.body, fontSize: '14px' }} />
              <input type="email" placeholder="Email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} style={{ padding: '14px', borderRadius: '12px', background: colors.dark, border: `1px solid ${colors.border}`, color: '#fff', fontFamily: fonts.body, fontSize: '14px' }} />
            </div>
            <input type="text" placeholder="Project Type (iOS, Android, Cross-Platform)" value={formData.project} onChange={e => setFormData({ ...formData, project: e.target.value })} style={{ padding: '14px', borderRadius: '12px', background: colors.dark, border: `1px solid ${colors.border}`, color: '#fff', fontFamily: fonts.body, fontSize: '14px' }} />
            <textarea placeholder="Tell us about your app idea..." rows={5} value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} style={{ padding: '14px', borderRadius: '12px', background: colors.dark, border: `1px solid ${colors.border}`, color: '#fff', fontFamily: fonts.body, fontSize: '14px', resize: 'vertical' }} />
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ padding: '16px', borderRadius: '12px', background: gradient, color: '#fff', fontFamily: fonts.heading, fontSize: '14px', fontWeight: 700, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}><FiSend size={14} /> Submit Request</motion.button>
          </motion.form>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', background: colors.dark, textAlign: 'center', borderTop: `1px solid ${colors.border}` }}>
        <div style={{ fontFamily: fonts.heading, fontSize: '22px', fontWeight: 800, background: gradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '12px' }}>AppForge</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '16px' }}>{[FiTwitter, FiLinkedin, FiGithub].map((Icon, i) => <Icon key={i} size={18} style={{ color: colors.gray, cursor: 'pointer' }} />)}</div>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '13px' }}>&copy; 2024 AppForge. All rights reserved.</p>
      </footer>
    </div>
  );
}
