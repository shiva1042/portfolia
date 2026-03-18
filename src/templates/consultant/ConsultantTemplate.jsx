import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiTarget, FiSettings, FiMonitor, FiRefreshCw, FiTrendingUp, FiLayers,
  FiMail, FiPhone, FiMapPin, FiSend, FiArrowRight, FiCheckCircle,
  FiUsers, FiAward, FiBarChart2, FiStar, FiChevronRight, FiBriefcase
} from 'react-icons/fi';

const colors = {
  dark: '#0B3D3D',
  amber: '#F59E0B',
  white: '#FFFFFF',
  lightBg: '#F0F5F5',
  gray: '#6B7280',
  border: '#D1D5DB',
};

const fonts = {
  heading: "'Montserrat', sans-serif",
  body: "'Poppins', sans-serif",
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const Section = ({ children, style, id }) => (
  <section id={id} style={{ padding: '100px 20px', maxWidth: 1200, margin: '0 auto', ...style }}>
    {children}
  </section>
);

const SectionTitle = ({ title, subtitle }) => (
  <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: 60 }}>
    <h2 style={{ fontFamily: fonts.heading, fontSize: 36, fontWeight: 700, color: colors.dark, marginBottom: 12 }}>{title}</h2>
    <div style={{ width: 60, height: 4, background: colors.amber, margin: '0 auto 16px' }} />
    {subtitle && <p style={{ fontFamily: fonts.body, fontSize: 16, color: colors.gray, maxWidth: 600, margin: '0 auto' }}>{subtitle}</p>}
  </motion.div>
);

const services = [
  { icon: <FiTarget size={28} />, title: 'Strategy', desc: 'Data-driven strategic planning to align goals with market opportunities.' },
  { icon: <FiSettings size={28} />, title: 'Operations', desc: 'Streamline processes and optimize operational efficiency across units.' },
  { icon: <FiMonitor size={28} />, title: 'Digital Transformation', desc: 'Modernize technology stacks and digitize core business workflows.' },
  { icon: <FiRefreshCw size={28} />, title: 'Change Management', desc: 'Guide organizations through transitions with minimal disruption.' },
  { icon: <FiTrendingUp size={28} />, title: 'M&A Advisory', desc: 'End-to-end support for mergers, acquisitions, and divestitures.' },
  { icon: <FiLayers size={28} />, title: 'Growth', desc: 'Identify new revenue streams and scale proven business models.' },
];

const caseStudies = [
  { title: 'Global Retailer Turnaround', metric: '+42%', label: 'Revenue Growth', desc: 'Restructured operations for a Fortune 500 retailer across 12 markets.' },
  { title: 'FinTech Market Entry', metric: '$18M', label: 'Capital Raised', desc: 'Guided a startup from concept to Series B funding in 14 months.' },
  { title: 'Healthcare M&A', metric: '3x', label: 'Valuation Increase', desc: 'Led acquisition strategy that tripled enterprise value within two years.' },
];

const testimonials = [
  { name: 'Sarah Mitchell', role: 'CEO, NovaCorp', text: 'Their strategic insight transformed our go-to-market approach entirely.' },
  { name: 'James O\'Brien', role: 'COO, Vertex Inc.', text: 'Operational improvements delivered measurable ROI within the first quarter.' },
];

const processSteps = [
  { step: '01', title: 'Discovery', desc: 'Deep-dive into your business, market, and challenges.' },
  { step: '02', title: 'Analysis', desc: 'Data-driven assessment and opportunity mapping.' },
  { step: '03', title: 'Strategy', desc: 'Custom roadmap with clear milestones and KPIs.' },
  { step: '04', title: 'Execution', desc: 'Hands-on implementation with continuous measurement.' },
];

const ConsultantTemplate = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); alert('Message sent!'); setForm({ name: '', email: '', message: '' }); };

  const inputStyle = { width: '100%', padding: '14px 16px', border: `1px solid ${colors.border}`, borderRadius: 8, fontFamily: fonts.body, fontSize: 14, outline: 'none', boxSizing: 'border-box' };

  return (
    <div style={{ fontFamily: fonts.body, color: colors.dark, overflowX: 'hidden' }}>
      {/* Hero */}
      <section style={{ background: colors.dark, padding: '140px 20px 120px', textAlign: 'center' }}>
        <motion.div variants={fadeUp} initial="hidden" animate="visible" style={{ maxWidth: 800, margin: '0 auto' }}>
          <FiBriefcase size={48} color={colors.amber} style={{ marginBottom: 24 }} />
          <h1 style={{ fontFamily: fonts.heading, fontSize: 52, fontWeight: 800, color: colors.white, marginBottom: 20, lineHeight: 1.2 }}>Strategic Solutions Consulting</h1>
          <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.7)', marginBottom: 36, maxWidth: 560, margin: '0 auto 36px' }}>Driving measurable impact through data-driven strategy and operational excellence.</p>
          <a href="#contact" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '16px 36px', background: colors.amber, color: colors.dark, fontFamily: fonts.heading, fontWeight: 700, fontSize: 15, borderRadius: 8, textDecoration: 'none' }}>Get Started <FiArrowRight /></a>
        </motion.div>
      </section>

      {/* About */}
      <Section id="about">
        <SectionTitle title="About Us" subtitle="Over 15 years of experience helping organizations navigate complexity and achieve sustainable growth." />
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 32, textAlign: 'center' }}>
          {[{ icon: <FiUsers size={32} />, val: '200+', label: 'Clients Served' }, { icon: <FiAward size={32} />, val: '15+', label: 'Years Experience' }, { icon: <FiBarChart2 size={32} />, val: '$2B+', label: 'Value Delivered' }, { icon: <FiStar size={32} />, val: '98%', label: 'Client Retention' }].map((s, i) => (
            <motion.div key={i} variants={fadeUp} style={{ padding: 32 }}>
              <div style={{ color: colors.amber, marginBottom: 12 }}>{s.icon}</div>
              <div style={{ fontFamily: fonts.heading, fontSize: 36, fontWeight: 800, color: colors.dark }}>{s.val}</div>
              <div style={{ fontSize: 14, color: colors.gray }}>{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Services */}
      <section style={{ background: colors.lightBg, padding: '100px 20px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <SectionTitle title="Our Services" subtitle="Comprehensive consulting solutions tailored to your unique challenges." />
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 28 }}>
            {services.map((s, i) => (
              <motion.div key={i} variants={fadeUp} whileHover={{ y: -6 }} style={{ background: colors.white, padding: 36, borderRadius: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.06)', borderLeft: `4px solid ${colors.amber}` }}>
                <div style={{ color: colors.amber, marginBottom: 16 }}>{s.icon}</div>
                <h3 style={{ fontFamily: fonts.heading, fontSize: 20, fontWeight: 700, marginBottom: 10 }}>{s.title}</h3>
                <p style={{ fontSize: 14, color: colors.gray, lineHeight: 1.7 }}>{s.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Case Studies */}
      <Section id="cases">
        <SectionTitle title="Case Studies" subtitle="Real results from real engagements." />
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 32 }}>
          {caseStudies.map((c, i) => (
            <motion.div key={i} variants={fadeUp} whileHover={{ y: -6 }} style={{ background: colors.dark, padding: 40, borderRadius: 12, color: colors.white, textAlign: 'center' }}>
              <div style={{ fontFamily: fonts.heading, fontSize: 48, fontWeight: 800, color: colors.amber, marginBottom: 4 }}>{c.metric}</div>
              <div style={{ fontSize: 13, textTransform: 'uppercase', letterSpacing: 2, color: 'rgba(255,255,255,0.6)', marginBottom: 20 }}>{c.label}</div>
              <h3 style={{ fontFamily: fonts.heading, fontSize: 20, fontWeight: 700, marginBottom: 12 }}>{c.title}</h3>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', lineHeight: 1.7 }}>{c.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Testimonials */}
      <section style={{ background: colors.lightBg, padding: '100px 20px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <SectionTitle title="Testimonials" subtitle="What our clients say about working with us." />
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 32 }}>
            {testimonials.map((t, i) => (
              <motion.div key={i} variants={fadeUp} style={{ background: colors.white, padding: 40, borderRadius: 12, borderTop: `4px solid ${colors.amber}` }}>
                <FiStar size={24} color={colors.amber} style={{ marginBottom: 16 }} />
                <p style={{ fontSize: 16, color: colors.gray, lineHeight: 1.8, fontStyle: 'italic', marginBottom: 20 }}>"{t.text}"</p>
                <div style={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 15 }}>{t.name}</div>
                <div style={{ fontSize: 13, color: colors.gray }}>{t.role}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process */}
      <Section id="process">
        <SectionTitle title="Our Process" subtitle="A proven methodology for delivering results." />
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 28 }}>
          {processSteps.map((p, i) => (
            <motion.div key={i} variants={fadeUp} style={{ textAlign: 'center', padding: 32 }}>
              <div style={{ fontFamily: fonts.heading, fontSize: 48, fontWeight: 800, color: colors.amber, marginBottom: 12 }}>{p.step}</div>
              <h3 style={{ fontFamily: fonts.heading, fontSize: 18, fontWeight: 700, marginBottom: 10 }}>{p.title}</h3>
              <p style={{ fontSize: 14, color: colors.gray, lineHeight: 1.7 }}>{p.desc}</p>
              {i < processSteps.length - 1 && <FiChevronRight size={20} color={colors.amber} style={{ marginTop: 16 }} />}
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* Contact */}
      <section id="contact" style={{ background: colors.dark, padding: '100px 20px' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <SectionTitle title="Contact Us" subtitle="Ready to transform your business? Let's talk." />
          <motion.form variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Your Name" required style={inputStyle} />
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Your Email" required style={inputStyle} />
            <textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell us about your challenge..." rows={5} required style={{ ...inputStyle, resize: 'vertical' }} />
            <button type="submit" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '16px 36px', background: colors.amber, color: colors.dark, fontFamily: fonts.heading, fontWeight: 700, fontSize: 15, border: 'none', borderRadius: 8, cursor: 'pointer' }}>Send Message <FiSend size={16} /></button>
          </motion.form>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 40, marginTop: 48 }}>
            {[{ icon: <FiMail size={18} />, text: 'hello@strategicsolutions.com' }, { icon: <FiPhone size={18} />, text: '+1 (555) 234-5678' }, { icon: <FiMapPin size={18} />, text: 'New York, NY' }].map((c, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>{c.icon} {c.text}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: '#072A2A', padding: '40px 20px', textAlign: 'center' }}>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>&copy; {new Date().getFullYear()} Strategic Solutions Consulting. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default ConsultantTemplate;
