import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiFileText, FiSearch, FiBookOpen, FiTrendingUp, FiDollarSign, FiShield,
  FiMail, FiPhone, FiMapPin, FiSend, FiArrowRight, FiCheckCircle,
  FiUsers, FiAward, FiBarChart2, FiStar, FiChevronDown, FiChevronUp,
  FiCalendar, FiBriefcase
} from 'react-icons/fi';

const colors = {
  navy: '#1B2845',
  green: '#10B981',
  light: '#F0F4F8',
  white: '#FFFFFF',
  gray: '#6B7280',
  darkGray: '#374151',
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
    <h2 style={{ fontFamily: fonts.heading, fontSize: 36, fontWeight: 700, color: colors.navy, marginBottom: 12 }}>{title}</h2>
    <div style={{ width: 60, height: 4, background: colors.green, margin: '0 auto 16px' }} />
    {subtitle && <p style={{ fontFamily: fonts.body, fontSize: 16, color: colors.gray, maxWidth: 600, margin: '0 auto' }}>{subtitle}</p>}
  </motion.div>
);

const services = [
  { icon: <FiFileText size={28} />, title: 'Tax Preparation', desc: 'Individual and corporate tax planning, preparation, and filing services.' },
  { icon: <FiSearch size={28} />, title: 'Audit & Assurance', desc: 'Independent auditing services to ensure accuracy and compliance.' },
  { icon: <FiBookOpen size={28} />, title: 'Bookkeeping', desc: 'Comprehensive bookkeeping and financial record management.' },
  { icon: <FiTrendingUp size={28} />, title: 'Financial Advisory', desc: 'Strategic financial guidance for growth and wealth management.' },
  { icon: <FiDollarSign size={28} />, title: 'Payroll Services', desc: 'Accurate payroll processing, reporting, and tax withholding.' },
  { icon: <FiShield size={28} />, title: 'Compliance', desc: 'Regulatory compliance monitoring and risk mitigation strategies.' },
];

const stats = [
  { value: '2,500+', label: 'Clients Served', icon: <FiUsers size={28} /> },
  { value: '20+', label: 'Years Experience', icon: <FiAward size={28} /> },
  { value: '50K+', label: 'Returns Filed', icon: <FiFileText size={28} /> },
  { value: '$12M+', label: 'Client Savings', icon: <FiDollarSign size={28} /> },
];

const testimonials = [
  { name: 'David Park', role: 'Small Business Owner', text: 'They saved us thousands in taxes and made the entire process stress-free.' },
  { name: 'Linda Reyes', role: 'Startup Founder', text: 'Their advisory services were instrumental in our Series A financial planning.' },
  { name: 'Robert Chen', role: 'Real Estate Investor', text: 'Meticulous attention to detail and proactive tax strategies. Highly recommend.' },
];

const faqs = [
  { q: 'What documents do I need for tax preparation?', a: 'Typically you\'ll need W-2s, 1099s, receipts for deductions, prior year returns, and identification. We provide a detailed checklist during onboarding.' },
  { q: 'Do you work with small businesses?', a: 'Absolutely. We serve businesses of all sizes, from sole proprietors to mid-market companies with complex needs.' },
  { q: 'How do you handle data security?', a: 'We use bank-level encryption, secure client portals, and strict access controls to protect your financial information.' },
  { q: 'What are your fees?', a: 'Fees vary based on service complexity. We provide transparent, upfront pricing after an initial consultation.' },
];

const AccountantTemplate = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [openFaq, setOpenFaq] = useState(null);
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => { e.preventDefault(); alert('Message sent!'); setForm({ name: '', email: '', message: '' }); };

  const inputStyle = { width: '100%', padding: '14px 16px', border: `1px solid ${colors.border}`, borderRadius: 8, fontFamily: fonts.body, fontSize: 14, outline: 'none', boxSizing: 'border-box' };

  return (
    <div style={{ fontFamily: fonts.body, color: colors.navy, overflowX: 'hidden' }}>
      {/* Hero */}
      <section style={{ background: `linear-gradient(135deg, ${colors.navy} 0%, #2D3F65 100%)`, padding: '140px 20px 120px', textAlign: 'center' }}>
        <motion.div variants={fadeUp} initial="hidden" animate="visible" style={{ maxWidth: 800, margin: '0 auto' }}>
          <FiBarChart2 size={48} color={colors.green} style={{ marginBottom: 24 }} />
          <h1 style={{ fontFamily: fonts.heading, fontSize: 52, fontWeight: 800, color: colors.white, marginBottom: 20, lineHeight: 1.2 }}>Precision Financial Services</h1>
          <p style={{ fontSize: 18, color: 'rgba(255,255,255,0.7)', maxWidth: 560, margin: '0 auto 36px' }}>Trusted CPA firm delivering accurate, compliant, and strategic financial solutions since 2004.</p>
          <a href="#contact" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '16px 36px', background: colors.green, color: colors.white, fontFamily: fonts.heading, fontWeight: 700, fontSize: 15, borderRadius: 8, textDecoration: 'none' }}>Schedule Consultation <FiArrowRight /></a>
        </motion.div>
      </section>

      {/* About */}
      <Section id="about">
        <SectionTitle title="About Our Firm" subtitle="We combine decades of expertise with modern tools to deliver financial clarity and peace of mind." />
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 28, textAlign: 'center' }}>
          {[{ title: 'Certified Professionals', desc: 'Our team includes CPAs, EAs, and CFPs with deep specializations.', icon: <FiAward size={32} /> }, { title: 'Client-First Approach', desc: 'Personalized strategies tailored to your unique financial situation.', icon: <FiUsers size={32} /> }, { title: 'Year-Round Support', desc: 'We\'re not just here during tax season — we partner with you all year.', icon: <FiCalendar size={32} /> }].map((item, i) => (
            <div key={i} style={{ padding: 36 }}>
              <div style={{ color: colors.green, marginBottom: 16 }}>{item.icon}</div>
              <h3 style={{ fontFamily: fonts.heading, fontSize: 20, fontWeight: 700, marginBottom: 10 }}>{item.title}</h3>
              <p style={{ fontSize: 14, color: colors.gray, lineHeight: 1.7 }}>{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </Section>

      {/* Services */}
      <section style={{ background: colors.light, padding: '100px 20px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <SectionTitle title="Our Services" subtitle="Comprehensive financial services for individuals and businesses." />
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 28 }}>
            {services.map((s, i) => (
              <motion.div key={i} variants={fadeUp} whileHover={{ y: -6 }} style={{ background: colors.white, padding: 36, borderRadius: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.06)', borderBottom: `3px solid ${colors.green}` }}>
                <div style={{ color: colors.green, marginBottom: 16 }}>{s.icon}</div>
                <h3 style={{ fontFamily: fonts.heading, fontSize: 20, fontWeight: 700, marginBottom: 10 }}>{s.title}</h3>
                <p style={{ fontSize: 14, color: colors.gray, lineHeight: 1.7 }}>{s.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: colors.navy, padding: '80px 20px' }}>
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 32, textAlign: 'center' }}>
          {stats.map((s, i) => (
            <motion.div key={i} variants={fadeUp} style={{ padding: 24 }}>
              <div style={{ color: colors.green, marginBottom: 12 }}>{s.icon}</div>
              <div style={{ fontFamily: fonts.heading, fontSize: 40, fontWeight: 800, color: colors.white }}>{s.value}</div>
              <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)' }}>{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Testimonials */}
      <Section id="testimonials">
        <SectionTitle title="Client Testimonials" subtitle="Hear from the businesses and individuals we serve." />
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 28 }}>
          {testimonials.map((t, i) => (
            <motion.div key={i} variants={fadeUp} style={{ background: colors.light, padding: 36, borderRadius: 12, borderLeft: `4px solid ${colors.green}` }}>
              <FiStar size={20} color={colors.green} style={{ marginBottom: 12 }} />
              <p style={{ fontSize: 15, color: colors.darkGray, lineHeight: 1.8, fontStyle: 'italic', marginBottom: 20 }}>"{t.text}"</p>
              <div style={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 15 }}>{t.name}</div>
              <div style={{ fontSize: 13, color: colors.gray }}>{t.role}</div>
            </motion.div>
          ))}
        </motion.div>
      </Section>

      {/* FAQ */}
      <section style={{ background: colors.light, padding: '100px 20px' }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <SectionTitle title="Frequently Asked Questions" subtitle="Quick answers to common inquiries." />
          {faqs.map((faq, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ background: colors.white, borderRadius: 10, marginBottom: 12, overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' }}>
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px', background: 'none', border: 'none', cursor: 'pointer', fontFamily: fonts.heading, fontSize: 16, fontWeight: 600, color: colors.navy, textAlign: 'left' }}>
                {faq.q} {openFaq === i ? <FiChevronUp size={18} /> : <FiChevronDown size={18} />}
              </button>
              {openFaq === i && <div style={{ padding: '0 24px 20px', fontSize: 14, color: colors.gray, lineHeight: 1.7 }}>{faq.a}</div>}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" style={{ background: colors.navy, padding: '100px 20px' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <SectionTitle title="Get in Touch" subtitle="Schedule a free consultation to discuss your financial needs." />
          <motion.form variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <input name="name" value={form.name} onChange={handleChange} placeholder="Your Name" required style={inputStyle} />
            <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Your Email" required style={inputStyle} />
            <textarea name="message" value={form.message} onChange={handleChange} placeholder="How can we help you?" rows={5} required style={{ ...inputStyle, resize: 'vertical' }} />
            <button type="submit" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '16px 36px', background: colors.green, color: colors.white, fontFamily: fonts.heading, fontWeight: 700, fontSize: 15, border: 'none', borderRadius: 8, cursor: 'pointer' }}>Send Message <FiSend size={16} /></button>
          </motion.form>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 40, marginTop: 48 }}>
            {[{ icon: <FiMail size={18} />, text: 'info@precisionfinancial.com' }, { icon: <FiPhone size={18} />, text: '+1 (555) 789-0123' }, { icon: <FiMapPin size={18} />, text: 'Chicago, IL' }].map((c, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>{c.icon} {c.text}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: '#111D33', padding: '40px 20px', textAlign: 'center' }}>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>&copy; {new Date().getFullYear()} Precision Financial Services. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default AccountantTemplate;
