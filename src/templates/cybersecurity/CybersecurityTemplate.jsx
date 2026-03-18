import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiShield, FiSearch, FiAlertTriangle, FiLock, FiEye, FiActivity, FiAward, FiUsers, FiMail, FiSend, FiCheckCircle, FiTarget, FiServer, FiCpu, FiLinkedin, FiTwitter, FiGithub } from 'react-icons/fi';

const colors = { dark: '#0A0E17', green: '#00FF41', red: '#FF1744', blue: '#1E88E5', card: '#0F1520', border: '#1A2332', gray: '#7A8BA0' };
const fonts = { heading: "'Montserrat', sans-serif", body: "'Poppins', sans-serif", mono: "'Fira Code', 'Courier New', monospace" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

const services = [
  { icon: <FiSearch />, title: 'Penetration Testing', desc: 'Comprehensive security assessments to identify vulnerabilities before attackers do.' },
  { icon: <FiEye />, title: 'SOC Operations', desc: '24/7 security operations center monitoring and threat detection.' },
  { icon: <FiAlertTriangle />, title: 'Incident Response', desc: 'Rapid containment and recovery from cybersecurity incidents.' },
  { icon: <FiCheckCircle />, title: 'Compliance Auditing', desc: 'SOC 2, ISO 27001, HIPAA, and PCI-DSS compliance assessments.' },
  { icon: <FiUsers />, title: 'Security Training', desc: 'Employee awareness programs and phishing simulations.' },
  { icon: <FiTarget />, title: 'Risk Assessment', desc: 'Enterprise risk analysis and mitigation strategy development.' },
];

const certifications = ['CISSP', 'CEH', 'OSCP', 'CISM', 'CompTIA Security+', 'GIAC', 'ISO 27001 Lead Auditor', 'AWS Security Specialty'];

const caseStudies = [
  { title: 'Fortune 500 Financial Institution', result: 'Identified 47 critical vulnerabilities before breach', tag: 'Pen Testing' },
  { title: 'Healthcare Provider Network', result: 'Achieved HIPAA compliance in 90 days', tag: 'Compliance' },
  { title: 'E-Commerce Platform', result: 'Reduced incident response time by 82%', tag: 'SOC' },
];

const team = [
  { name: 'Viktor Petrov', role: 'Chief Security Officer', initials: 'VP' },
  { name: 'Sarah Mitchell', role: 'Lead Pen Tester', initials: 'SM' },
  { name: 'James Okoro', role: 'SOC Manager', initials: 'JO' },
  { name: 'Lin Wei', role: 'Threat Intel Analyst', initials: 'LW' },
];

export default function CybersecurityTemplate() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  return (
    <div style={{ fontFamily: fonts.body, color: colors.gray, background: colors.dark }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 20px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 50%, ${colors.green}08 0%, transparent 60%)` }} />
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={{ position: 'relative', zIndex: 1, maxWidth: '800px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 20px', borderRadius: '4px', background: `${colors.green}10`, border: `1px solid ${colors.green}30`, color: colors.green, fontFamily: fonts.mono, fontSize: '12px', marginBottom: '32px' }}><FiShield size={14} /> SYSTEM SECURE</div>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(36px, 6vw, 64px)', color: '#fff', fontWeight: 800, lineHeight: 1.1, marginBottom: '16px' }}>CyberShield</h1>
          <p style={{ fontSize: '20px', color: colors.green, fontFamily: fonts.mono, marginBottom: '12px' }}>Protecting Your Digital Frontier</p>
          <p style={{ fontSize: '16px', color: colors.gray, maxWidth: '550px', margin: '0 auto 40px', lineHeight: 1.7 }}>Enterprise-grade cybersecurity solutions trusted by Fortune 500 companies worldwide.</p>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 40px', borderRadius: '4px', background: colors.green, color: colors.dark, fontFamily: fonts.heading, fontSize: '14px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>Request Assessment</motion.button>
        </motion.div>
      </section>

      {/* Threat Stats */}
      <section style={{ padding: '60px 20px', background: colors.card, borderTop: `1px solid ${colors.green}20`, borderBottom: `1px solid ${colors.green}20` }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', textAlign: 'center' }}>
          {[{ num: '2,847', label: 'Threats Blocked Today', color: colors.red }, { num: '99.97%', label: 'Uptime Guaranteed', color: colors.green }, { num: '< 15min', label: 'Response Time', color: colors.blue }, { num: '500+', label: 'Clients Protected', color: colors.green }].map((s, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <div style={{ fontFamily: fonts.mono, fontSize: '32px', fontWeight: 800, color: s.color }}>{s.num}</div>
              <div style={{ color: colors.gray, fontSize: '13px' }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section style={{ padding: '100px 20px', maxWidth: 1200, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '36px', fontWeight: 800, color: '#fff' }}>Our Services</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
          {services.map((s, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ borderColor: `${colors.green}40` }} style={{ padding: '32px', borderRadius: '8px', background: colors.card, border: `1px solid ${colors.border}`, transition: 'border-color 0.3s' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '8px', background: `${colors.green}10`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: colors.green, fontSize: '22px', marginBottom: '16px' }}>{s.icon}</div>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '17px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>{s.title}</h3>
              <p style={{ color: colors.gray, fontSize: '14px', lineHeight: 1.7 }}>{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section style={{ padding: '60px 20px', background: colors.card }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ fontFamily: fonts.heading, fontSize: '32px', fontWeight: 800, color: '#fff', marginBottom: '32px' }}>Certifications</motion.h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
            {certifications.map((c, i) => (
              <motion.span key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ padding: '10px 24px', borderRadius: '4px', background: `${colors.blue}15`, border: `1px solid ${colors.blue}30`, color: colors.blue, fontFamily: fonts.mono, fontSize: '13px' }}><FiAward size={12} style={{ marginRight: '6px', verticalAlign: 'middle' }} />{c}</motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section style={{ padding: '100px 20px', maxWidth: 1000, margin: '0 auto' }}>
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ fontFamily: fonts.heading, fontSize: '32px', fontWeight: 800, color: '#fff', textAlign: 'center', marginBottom: '60px' }}>Case Studies</motion.h2>
        {caseStudies.map((cs, i) => (
          <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ borderColor: `${colors.green}40` }} style={{ padding: '32px', borderRadius: '8px', background: colors.card, border: `1px solid ${colors.border}`, marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', transition: 'border-color 0.3s' }}>
            <div>
              <span style={{ padding: '4px 12px', borderRadius: '4px', background: `${colors.red}15`, color: colors.red, fontSize: '11px', fontWeight: 600, marginBottom: '8px', display: 'inline-block' }}>{cs.tag}</span>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '18px', fontWeight: 700, color: '#fff', marginBottom: '6px' }}>{cs.title}</h3>
              <p style={{ color: colors.green, fontSize: '14px', fontFamily: fonts.mono }}>{cs.result}</p>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Team */}
      <section style={{ padding: '80px 20px', background: colors.card }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ fontFamily: fonts.heading, fontSize: '32px', fontWeight: 800, color: '#fff', textAlign: 'center', marginBottom: '60px' }}>Security Team</motion.h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '24px' }}>
            {team.map((t, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', padding: '32px' }}>
                <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: `linear-gradient(135deg, ${colors.green}30, ${colors.blue}30)`, border: `2px solid ${colors.green}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontFamily: fonts.mono, fontSize: '20px', fontWeight: 700, color: colors.green }}>{t.initials}</div>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '15px', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>{t.name}</h3>
                <div style={{ color: colors.blue, fontSize: '12px' }}>{t.role}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section style={{ padding: '80px 20px', maxWidth: 600, margin: '0 auto' }}>
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ fontFamily: fonts.heading, fontSize: '32px', fontWeight: 800, color: '#fff', textAlign: 'center', marginBottom: '40px' }}>Get in Touch</motion.h2>
        <motion.form variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {['name', 'email'].map(field => (
            <input key={field} type={field === 'email' ? 'email' : 'text'} placeholder={field.charAt(0).toUpperCase() + field.slice(1)} value={formData[field]} onChange={e => setFormData({ ...formData, [field]: e.target.value })} style={{ padding: '14px', borderRadius: '4px', background: colors.card, border: `1px solid ${colors.border}`, color: '#fff', fontFamily: fonts.mono, fontSize: '14px' }} />
          ))}
          <textarea placeholder="Describe your security needs" rows={5} value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} style={{ padding: '14px', borderRadius: '4px', background: colors.card, border: `1px solid ${colors.border}`, color: '#fff', fontFamily: fonts.mono, fontSize: '14px', resize: 'vertical' }} />
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ padding: '14px', borderRadius: '4px', background: colors.green, color: colors.dark, fontFamily: fonts.heading, fontSize: '14px', fontWeight: 700, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}><FiShield size={14} /> Request Consultation</motion.button>
        </motion.form>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', background: colors.card, textAlign: 'center', borderTop: `1px solid ${colors.border}` }}>
        <div style={{ fontFamily: fonts.heading, fontSize: '22px', fontWeight: 800, color: colors.green, marginBottom: '12px' }}><FiShield size={18} style={{ verticalAlign: 'middle', marginRight: '8px' }} />CyberShield</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '16px' }}>{[FiTwitter, FiLinkedin, FiGithub].map((Icon, i) => <Icon key={i} size={18} style={{ color: colors.gray, cursor: 'pointer' }} />)}</div>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontFamily: fonts.mono, fontSize: '12px' }}>&copy; 2024 CyberShield Security. All rights reserved.</p>
      </footer>
    </div>
  );
}
