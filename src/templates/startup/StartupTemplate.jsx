import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiZap, FiCpu, FiShield, FiGlobe, FiTrendingUp, FiUsers, FiCheck, FiArrowRight, FiMail, FiSend, FiStar, FiLinkedin, FiTwitter, FiGithub } from 'react-icons/fi';

const colors = { indigo: '#1e0a3c', violet: '#7c3aed', cyan: '#06b6d4', white: '#ffffff', dark: '#0f0f23', text: '#a0a0b8', muted: '#666' };
const fonts = { heading: "'Montserrat', sans-serif", body: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

const features = [
  { icon: <FiCpu />, title: 'AI-Powered Analytics', desc: 'Real-time insights powered by machine learning algorithms.' },
  { icon: <FiShield />, title: 'Enterprise Security', desc: 'SOC 2 certified with end-to-end encryption.' },
  { icon: <FiZap />, title: 'Lightning Fast', desc: 'Sub-100ms response times on all API endpoints.' },
  { icon: <FiGlobe />, title: 'Global CDN', desc: 'Edge computing across 200+ locations worldwide.' },
  { icon: <FiTrendingUp />, title: 'Auto-Scaling', desc: 'Seamlessly handles traffic spikes without intervention.' },
  { icon: <FiUsers />, title: 'Team Collaboration', desc: 'Built-in tools for seamless team workflows.' },
];

const pricing = [
  { name: 'Starter', price: '$29', period: '/mo', features: ['5 Projects', '10K API calls', 'Basic Analytics', 'Email Support'], popular: false },
  { name: 'Pro', price: '$99', period: '/mo', features: ['Unlimited Projects', '100K API calls', 'Advanced Analytics', 'Priority Support', 'Custom Integrations'], popular: true },
  { name: 'Enterprise', price: 'Custom', period: '', features: ['Everything in Pro', 'Unlimited API calls', 'Dedicated Account Manager', 'SLA Guarantee', 'On-Premise Option', 'Custom Training'], popular: false },
];

const team = [
  { name: 'Alex Rivera', role: 'CEO & Co-Founder', initials: 'AR' },
  { name: 'Maya Patel', role: 'CTO & Co-Founder', initials: 'MP' },
  { name: 'James Chen', role: 'VP Engineering', initials: 'JC' },
  { name: 'Sarah Kim', role: 'VP Product', initials: 'SK' },
];

const investors = ['Y Combinator', 'Sequoia Capital', 'a16z', 'Accel', 'Greylock'];

const testimonials = [
  { name: 'Mike Torres', company: 'TechCorp', text: 'NexGen AI reduced our data processing time by 85%. Game-changing technology.' },
  { name: 'Lisa Wang', company: 'DataFlow', text: 'The best AI platform we\'ve integrated. The team support is world-class.' },
  { name: 'Ryan Smith', company: 'ScaleUp', text: 'From prototype to production in weeks, not months. Incredible developer experience.' },
];

export default function StartupTemplate() {
  const [email, setEmail] = useState('');

  return (
    <div style={{ fontFamily: fonts.body, color: colors.text, background: colors.dark }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', background: `linear-gradient(180deg, ${colors.indigo} 0%, ${colors.dark} 100%)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 20px', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 30%, ${colors.violet}15 0%, transparent 60%), radial-gradient(ellipse at 80% 70%, ${colors.cyan}10 0%, transparent 40%)` }} />
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={{ position: 'relative', zIndex: 1, maxWidth: '800px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 20px', borderRadius: '50px', background: `${colors.violet}20`, border: `1px solid ${colors.violet}40`, color: colors.violet, fontSize: '13px', fontWeight: 600, marginBottom: '32px' }}><FiZap size={14} /> Now in Public Beta</div>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(40px, 7vw, 72px)', color: colors.white, fontWeight: 800, lineHeight: 1.1, marginBottom: '20px' }}>The Future of<br /><span style={{ background: `linear-gradient(135deg, ${colors.violet}, ${colors.cyan})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Intelligent Automation</span></h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '18px', maxWidth: '600px', margin: '0 auto 40px', lineHeight: 1.7 }}>NexGen AI helps teams build, deploy, and scale AI-powered applications in minutes, not months.</p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', maxWidth: '460px', margin: '0 auto' }}>
            <input type="email" placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)} style={{ flex: 1, padding: '16px', borderRadius: '12px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', fontFamily: fonts.body, fontSize: '14px' }} />
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 32px', borderRadius: '12px', background: `linear-gradient(135deg, ${colors.violet}, ${colors.cyan})`, color: '#fff', fontFamily: fonts.body, fontSize: '14px', fontWeight: 700, border: 'none', cursor: 'pointer', whiteSpace: 'nowrap' }}>Get Started</motion.button>
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <section style={{ padding: '60px 20px', background: `linear-gradient(135deg, ${colors.violet}, ${colors.cyan})` }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', textAlign: 'center' }}>
          {[{ num: '50K+', label: 'Active Users' }, { num: '340%', label: 'Revenue Growth' }, { num: '99.99%', label: 'Uptime' }, { num: '85+', label: 'Countries' }].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <div style={{ fontFamily: fonts.heading, fontSize: '36px', fontWeight: 800, color: '#fff' }}>{s.num}</div>
              <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '100px 20px', maxWidth: 1200, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: '#fff' }}>Built for Scale</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
          {features.map((f, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ borderColor: `${colors.violet}60` }} style={{ padding: '32px', borderRadius: '16px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', transition: 'border-color 0.3s' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: `${colors.violet}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: colors.violet, fontSize: '22px', marginBottom: '16px' }}>{f.icon}</div>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '18px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>{f.title}</h3>
              <p style={{ color: colors.text, fontSize: '14px', lineHeight: 1.7 }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section style={{ padding: '100px 20px', background: colors.indigo }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: '#fff' }}>Simple Pricing</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
            {pricing.map((p, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -8 }} style={{ padding: '36px', borderRadius: '16px', background: p.popular ? `linear-gradient(135deg, ${colors.violet}, ${colors.cyan})` : 'rgba(255,255,255,0.05)', border: p.popular ? 'none' : '1px solid rgba(255,255,255,0.1)', position: 'relative' }}>
                {p.popular && <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', padding: '4px 16px', borderRadius: '20px', background: colors.cyan, color: colors.dark, fontSize: '12px', fontWeight: 700 }}>Most Popular</div>}
                <h3 style={{ fontFamily: fonts.heading, fontSize: '20px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>{p.name}</h3>
                <div style={{ marginBottom: '24px' }}><span style={{ fontFamily: fonts.heading, fontSize: '40px', fontWeight: 800, color: '#fff' }}>{p.price}</span><span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px' }}>{p.period}</span></div>
                {p.features.map((f, j) => (
                  <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px', color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}><FiCheck size={14} style={{ color: p.popular ? '#fff' : colors.cyan }} /> {f}</div>
                ))}
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ width: '100%', padding: '14px', borderRadius: '10px', background: p.popular ? '#fff' : `${colors.violet}30`, color: p.popular ? colors.violet : '#fff', fontFamily: fonts.body, fontSize: '14px', fontWeight: 700, border: 'none', cursor: 'pointer', marginTop: '16px' }}>Get Started</motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: '100px 20px', maxWidth: 1000, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: '#fff' }}>Our Team</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '24px' }}>
          {team.map((t, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', padding: '32px' }}>
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: `linear-gradient(135deg, ${colors.violet}, ${colors.cyan})`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontFamily: fonts.heading, fontSize: '24px', fontWeight: 700, color: '#fff' }}>{t.initials}</div>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '16px', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>{t.name}</h3>
              <div style={{ color: colors.violet, fontSize: '13px', fontWeight: 500 }}>{t.role}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Investors */}
      <section style={{ padding: '60px 20px', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <span style={{ fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)' }}>Backed By</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '40px', marginTop: '24px' }}>
            {investors.map((inv, i) => <span key={i} style={{ fontFamily: fonts.heading, fontSize: '18px', fontWeight: 700, color: 'rgba(255,255,255,0.15)', letterSpacing: '1px' }}>{inv}</span>)}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '100px 20px', maxWidth: 1100, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: '#fff' }}>Loved by Teams</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {testimonials.map((t, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ padding: '32px', borderRadius: '16px', background: 'rgba(255,255,255,0.05)', borderLeft: `3px solid ${colors.violet}` }}>
              <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, fontStyle: 'italic', marginBottom: '16px' }}>"{t.text}"</p>
              <div style={{ color: '#fff', fontWeight: 600, fontSize: '14px' }}>{t.name}</div>
              <div style={{ color: colors.violet, fontSize: '12px' }}>{t.company}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '100px 20px', background: `linear-gradient(135deg, ${colors.violet}, ${colors.cyan})`, textAlign: 'center' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 800, color: '#fff', marginBottom: '16px' }}>Ready to Get Started?</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '18px', marginBottom: '32px' }}>Join 50,000+ teams building the future with AI.</p>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '18px 48px', borderRadius: '12px', background: '#fff', color: colors.violet, fontFamily: fonts.heading, fontSize: '16px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>Start Free Trial</motion.button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', background: colors.dark, textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ fontFamily: fonts.heading, fontSize: '24px', fontWeight: 800, background: `linear-gradient(135deg, ${colors.violet}, ${colors.cyan})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '12px' }}>NexGen AI</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '16px' }}>{[FiTwitter, FiLinkedin, FiGithub].map((Icon, i) => <Icon key={i} size={18} style={{ color: 'rgba(255,255,255,0.4)', cursor: 'pointer' }} />)}</div>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '13px' }}>© 2024 NexGen AI. All rights reserved.</p>
      </footer>
    </div>
  );
}
