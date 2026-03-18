import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiBarChart2, FiTrendingUp, FiCpu, FiDatabase, FiLayers, FiActivity, FiBookOpen, FiMic, FiMail, FiSend, FiAward, FiExternalLink, FiLinkedin, FiTwitter, FiGithub, FiTarget, FiGlobe } from 'react-icons/fi';

const colors = { dark: '#0F172A', orange: '#F97316', teal: '#14B8A6', light: '#F1F5F9', card: '#1E293B', border: '#334155', gray: '#94A3B8' };
const fonts = { heading: "'Montserrat', sans-serif", body: "'Poppins', sans-serif", mono: "'Fira Code', 'Courier New', monospace" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

const services = [
  { icon: <FiCpu />, title: 'Machine Learning', desc: 'Custom ML models for classification, regression, and clustering tasks.' },
  { icon: <FiBarChart2 />, title: 'Data Visualization', desc: 'Interactive dashboards and compelling visual narratives from your data.' },
  { icon: <FiTrendingUp />, title: 'Predictive Analytics', desc: 'Forecast trends and outcomes with statistical modeling.' },
  { icon: <FiGlobe />, title: 'NLP Solutions', desc: 'Text analysis, sentiment detection, and language processing pipelines.' },
  { icon: <FiActivity />, title: 'Business Intelligence', desc: 'Transform raw data into actionable business insights.' },
  { icon: <FiDatabase />, title: 'ETL Pipelines', desc: 'Scalable data extraction, transformation, and loading workflows.' },
];

const caseStudies = [
  { title: 'Retail Chain Revenue Optimization', metric: '+34%', metricLabel: 'Revenue Increase', desc: 'Built a demand forecasting model that optimized inventory across 200+ stores.', tags: ['Python', 'XGBoost', 'Tableau'] },
  { title: 'Healthcare Patient Risk Scoring', metric: '92%', metricLabel: 'Prediction Accuracy', desc: 'Developed an ML pipeline predicting patient readmission risk from EHR data.', tags: ['TensorFlow', 'SQL', 'FHIR'] },
  { title: 'Financial Fraud Detection System', metric: '-67%', metricLabel: 'False Positives', desc: 'Anomaly detection system processing 10M+ daily transactions in real-time.', tags: ['PySpark', 'Kafka', 'AWS'] },
];

const tools = [
  { name: 'Python', color: '#3776AB' }, { name: 'R', color: '#276DC3' }, { name: 'TensorFlow', color: '#FF6F00' },
  { name: 'PyTorch', color: '#EE4C2C' }, { name: 'Pandas', color: '#150458' }, { name: 'Scikit-learn', color: '#F7931E' },
  { name: 'SQL', color: '#336791' }, { name: 'Spark', color: '#E25A1C' }, { name: 'Tableau', color: '#E97627' },
  { name: 'Power BI', color: '#F2C811' }, { name: 'AWS', color: '#FF9900' }, { name: 'Docker', color: '#2496ED' },
  { name: 'Airflow', color: '#017CEE' }, { name: 'Jupyter', color: '#F37626' }, { name: 'dbt', color: '#FF694B' },
];

const publications = [
  { title: 'Scalable Approaches to Real-Time Anomaly Detection in Financial Data', venue: 'IEEE Big Data Conference 2024', year: '2024' },
  { title: 'Interpretable Machine Learning for Clinical Decision Support', venue: 'Journal of Biomedical Informatics', year: '2023' },
  { title: 'A Comparative Study of Transformer Architectures for Time Series Forecasting', venue: 'NeurIPS Workshop', year: '2023' },
];

const speaking = [
  { event: 'PyCon US 2024', topic: 'Building Production ML Pipelines with Python', location: 'Pittsburgh, PA' },
  { event: 'Data Summit 2024', topic: 'The Future of Augmented Analytics', location: 'Boston, MA' },
  { event: 'MLOps World 2023', topic: 'From Notebook to Production: Best Practices', location: 'Austin, TX' },
];

export default function DataScienceTemplate() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  return (
    <div style={{ fontFamily: fonts.body, color: colors.gray, background: colors.dark }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 20px', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 40% 40%, ${colors.orange}10 0%, transparent 50%), radial-gradient(ellipse at 70% 60%, ${colors.teal}10 0%, transparent 50%)` }} />
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={{ position: 'relative', zIndex: 1, maxWidth: '750px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 20px', borderRadius: '50px', background: `${colors.orange}15`, border: `1px solid ${colors.orange}30`, color: colors.orange, fontSize: '13px', fontWeight: 600, marginBottom: '32px' }}><FiBarChart2 size={14} /> Data Science Consultant</div>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(36px, 6vw, 64px)', color: '#fff', fontWeight: 800, lineHeight: 1.1, marginBottom: '20px' }}>Turning Data into<br /><span style={{ color: colors.orange }}>Decisions</span></h1>
          <p style={{ fontSize: '18px', color: colors.gray, maxWidth: '550px', margin: '0 auto 40px', lineHeight: 1.7 }}>I help organizations unlock the power of their data through machine learning, analytics, and strategic insights.</p>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 40px', borderRadius: '10px', background: `linear-gradient(135deg, ${colors.orange}, ${colors.teal})`, color: '#fff', fontFamily: fonts.heading, fontSize: '14px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>Let's Talk Data</motion.button>
        </motion.div>
      </section>

      {/* About */}
      <section style={{ padding: '80px 20px', maxWidth: 900, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '32px', fontWeight: 800, color: '#fff', marginBottom: '24px' }}>About Me</h2>
          <p style={{ fontSize: '16px', lineHeight: 1.8, color: colors.gray }}>Data scientist with 8+ years of experience transforming complex datasets into business value. Ph.D. in Statistics from MIT. I have worked with Fortune 500 companies across healthcare, finance, and retail, delivering ML solutions that drive measurable impact. Published researcher and conference speaker.</p>
        </motion.div>
      </section>

      {/* Services */}
      <section style={{ padding: '100px 20px', background: colors.card }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ fontFamily: fonts.heading, fontSize: '36px', fontWeight: 800, color: '#fff', textAlign: 'center', marginBottom: '60px' }}>Services</motion.h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
            {services.map((s, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ borderColor: `${colors.orange}40` }} style={{ padding: '32px', borderRadius: '12px', background: colors.dark, border: `1px solid ${colors.border}`, transition: 'border-color 0.3s' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '10px', background: `${colors.orange}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: colors.orange, fontSize: '22px', marginBottom: '16px' }}>{s.icon}</div>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '17px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>{s.title}</h3>
                <p style={{ color: colors.gray, fontSize: '14px', lineHeight: 1.7 }}>{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section style={{ padding: '100px 20px', maxWidth: 1000, margin: '0 auto' }}>
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ fontFamily: fonts.heading, fontSize: '36px', fontWeight: 800, color: '#fff', textAlign: 'center', marginBottom: '60px' }}>Case Studies</motion.h2>
        {caseStudies.map((cs, i) => (
          <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ borderColor: `${colors.teal}40` }} style={{ padding: '36px', borderRadius: '12px', background: colors.card, border: `1px solid ${colors.border}`, marginBottom: '20px', display: 'flex', gap: '32px', alignItems: 'center', flexWrap: 'wrap', transition: 'border-color 0.3s' }}>
            <div style={{ textAlign: 'center', minWidth: '120px' }}>
              <div style={{ fontFamily: fonts.heading, fontSize: '40px', fontWeight: 800, color: colors.orange }}>{cs.metric}</div>
              <div style={{ fontSize: '12px', color: colors.teal, fontWeight: 600 }}>{cs.metricLabel}</div>
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '18px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>{cs.title}</h3>
              <p style={{ color: colors.gray, fontSize: '14px', lineHeight: 1.6, marginBottom: '12px' }}>{cs.desc}</p>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>{cs.tags.map((tag, j) => <span key={j} style={{ padding: '4px 12px', borderRadius: '6px', background: `${colors.teal}15`, color: colors.teal, fontSize: '11px', fontFamily: fonts.mono }}>{tag}</span>)}</div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Tools & Tech */}
      <section style={{ padding: '60px 20px', background: colors.card }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ fontFamily: fonts.heading, fontSize: '28px', fontWeight: 800, color: '#fff', marginBottom: '32px' }}>Tools & Technologies</motion.h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
            {tools.map((t, i) => <motion.span key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ padding: '8px 20px', borderRadius: '6px', background: `${t.color}15`, border: `1px solid ${t.color}35`, color: t.color, fontFamily: fonts.mono, fontSize: '13px' }}>{t.name}</motion.span>)}
          </div>
        </div>
      </section>

      {/* Publications */}
      <section style={{ padding: '80px 20px', maxWidth: 800, margin: '0 auto' }}>
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ fontFamily: fonts.heading, fontSize: '32px', fontWeight: 800, color: '#fff', marginBottom: '40px' }}><FiBookOpen size={24} style={{ verticalAlign: 'middle', marginRight: '12px', color: colors.orange }} />Publications</motion.h2>
        {publications.map((pub, i) => (
          <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ padding: '20px 0', borderBottom: `1px solid ${colors.border}` }}>
            <h3 style={{ fontFamily: fonts.heading, fontSize: '15px', fontWeight: 600, color: '#fff', marginBottom: '6px' }}>{pub.title}</h3>
            <div style={{ fontSize: '13px', color: colors.teal }}>{pub.venue} <span style={{ color: colors.gray }}>· {pub.year}</span></div>
          </motion.div>
        ))}
      </section>

      {/* Speaking */}
      <section style={{ padding: '80px 20px', background: colors.card }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ fontFamily: fonts.heading, fontSize: '32px', fontWeight: 800, color: '#fff', marginBottom: '40px' }}><FiMic size={24} style={{ verticalAlign: 'middle', marginRight: '12px', color: colors.orange }} />Speaking</motion.h2>
          {speaking.map((s, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 0', borderBottom: `1px solid ${colors.border}`, flexWrap: 'wrap', gap: '8px' }}>
              <div>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '15px', fontWeight: 600, color: '#fff', marginBottom: '4px' }}>{s.topic}</h3>
                <span style={{ fontSize: '13px', color: colors.orange }}>{s.event}</span>
              </div>
              <span style={{ fontSize: '12px', color: colors.gray }}>{s.location}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section style={{ padding: '80px 20px', maxWidth: 600, margin: '0 auto' }}>
        <motion.h2 variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ fontFamily: fonts.heading, fontSize: '32px', fontWeight: 800, color: '#fff', textAlign: 'center', marginBottom: '12px' }}>Get in Touch</motion.h2>
        <p style={{ textAlign: 'center', color: colors.gray, marginBottom: '40px', fontSize: '15px' }}>Have a data challenge? Let's discuss how I can help.</p>
        <motion.form variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {['name', 'email'].map(field => (
            <input key={field} type={field === 'email' ? 'email' : 'text'} placeholder={field.charAt(0).toUpperCase() + field.slice(1)} value={formData[field]} onChange={e => setFormData({ ...formData, [field]: e.target.value })} style={{ padding: '14px', borderRadius: '10px', background: colors.card, border: `1px solid ${colors.border}`, color: '#fff', fontFamily: fonts.body, fontSize: '14px' }} />
          ))}
          <textarea placeholder="Describe your data challenge..." rows={5} value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} style={{ padding: '14px', borderRadius: '10px', background: colors.card, border: `1px solid ${colors.border}`, color: '#fff', fontFamily: fonts.body, fontSize: '14px', resize: 'vertical' }} />
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ padding: '14px', borderRadius: '10px', background: `linear-gradient(135deg, ${colors.orange}, ${colors.teal})`, color: '#fff', fontFamily: fonts.heading, fontSize: '14px', fontWeight: 700, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}><FiSend size={14} /> Send Message</motion.button>
        </motion.form>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', background: colors.card, textAlign: 'center', borderTop: `1px solid ${colors.border}` }}>
        <div style={{ fontFamily: fonts.heading, fontSize: '22px', fontWeight: 800, background: `linear-gradient(135deg, ${colors.orange}, ${colors.teal})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '12px' }}>DataMinds</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '16px' }}>{[FiTwitter, FiLinkedin, FiGithub].map((Icon, i) => <Icon key={i} size={18} style={{ color: colors.gray, cursor: 'pointer' }} />)}</div>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '13px' }}>&copy; 2024 DataMinds Consulting. All rights reserved.</p>
      </footer>
    </div>
  );
}
