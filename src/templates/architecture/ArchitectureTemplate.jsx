import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiGrid, FiLayers, FiMapPin, FiAward, FiUsers, FiMail, FiPhone, FiSend, FiArrowRight, FiInstagram, FiLinkedin } from 'react-icons/fi';

const colors = { concrete: '#E8E4E1', dark: '#1a1a1a', rust: '#C75B39', white: '#FFFFFF', gray: '#9E9E9E', lightBg: '#f5f3f1' };
const fonts = { heading: "'Montserrat', sans-serif", body: "'Raleway', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

const projects = [
  { name: 'The Glass Pavilion', location: 'Los Angeles, CA', year: '2024', type: 'Residential', gradient: 'linear-gradient(135deg, #C75B39, #E8E4E1)' },
  { name: 'Aurora Tower', location: 'Dubai, UAE', year: '2023', type: 'Commercial', gradient: 'linear-gradient(135deg, #1a1a1a, #C75B39)' },
  { name: 'Zen Garden Center', location: 'Kyoto, Japan', year: '2023', type: 'Public', gradient: 'linear-gradient(135deg, #4a7c59, #1a1a1a)' },
  { name: 'Coastal Retreat', location: 'Malibu, CA', year: '2022', type: 'Residential', gradient: 'linear-gradient(135deg, #2c5f8a, #E8E4E1)' },
  { name: 'Tech Campus HQ', location: 'Austin, TX', year: '2022', type: 'Commercial', gradient: 'linear-gradient(135deg, #1a1a1a, #555)' },
  { name: 'City Library', location: 'Copenhagen, DK', year: '2021', type: 'Public', gradient: 'linear-gradient(135deg, #C75B39, #1a1a1a)' },
];

const designServices = [
  { icon: <FiGrid />, title: 'Architecture', desc: 'Complete architectural design from concept to construction documentation.' },
  { icon: <FiLayers />, title: 'Interior Design', desc: 'Thoughtful interior spaces that complement the architectural vision.' },
  { icon: <FiMapPin />, title: 'Urban Planning', desc: 'Master planning and urban design for communities and developments.' },
  { icon: <FiUsers />, title: 'Landscape Design', desc: 'Integrated landscape architecture that connects buildings to nature.' },
];

const processSteps = [
  { num: '01', title: 'Concept', desc: 'Understanding your vision, site analysis, and initial design exploration.' },
  { num: '02', title: 'Design', desc: 'Developing detailed designs, 3D models, and material selections.' },
  { num: '03', title: 'Construction', desc: 'Overseeing construction with meticulous attention to every detail.' },
  { num: '04', title: 'Delivery', desc: 'Final walkthrough, quality assurance, and project handover.' },
];

const awards = [
  { year: '2024', title: 'AIA Gold Medal', desc: 'American Institute of Architects' },
  { year: '2023', title: 'Pritzker Prize Nominee', desc: 'Outstanding contribution to architecture' },
  { year: '2022', title: 'RIBA International Prize', desc: 'Royal Institute of British Architects' },
  { year: '2021', title: 'World Architecture Award', desc: 'Best Residential Design' },
];

const team = [
  { name: 'Alessandro Forma', role: 'Founding Principal', initials: 'AF' },
  { name: 'Maya Tanaka', role: 'Design Director', initials: 'MT' },
  { name: 'Erik Larsen', role: 'Project Director', initials: 'EL' },
];

export default function ArchitectureTemplate() {
  const [form, setForm] = useState({ name: '', email: '', type: '', message: '' });

  return (
    <div style={{ fontFamily: fonts.body, color: colors.dark, background: colors.white }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', background: colors.dark, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 20px', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 50%, rgba(199,91,57,0.08) 0%, transparent 60%)' }} />
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '32px' }}>
            <div style={{ width: '40px', height: '1px', background: colors.rust }} />
            <span style={{ color: colors.rust, fontSize: '12px', letterSpacing: '6px', textTransform: 'uppercase', fontWeight: 600 }}>Architecture Studio</span>
            <div style={{ width: '40px', height: '1px', background: colors.rust }} />
          </div>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(48px, 8vw, 96px)', color: colors.white, fontWeight: 800, lineHeight: 1, letterSpacing: '-2px', marginBottom: '24px' }}>Studio Forma</h1>
          <p style={{ color: colors.gray, fontSize: '18px', maxWidth: '500px', margin: '0 auto 40px', lineHeight: 1.7 }}>Designing Tomorrow's Spaces</p>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '14px 40px', background: 'transparent', border: `2px solid ${colors.rust}`, color: colors.rust, fontFamily: fonts.heading, fontSize: '13px', fontWeight: 600, letterSpacing: '3px', textTransform: 'uppercase', cursor: 'pointer' }}>View Projects</motion.button>
        </motion.div>
      </section>

      {/* About */}
      <section style={{ padding: '100px 20px', maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span style={{ color: colors.rust, fontSize: '12px', letterSpacing: '4px', textTransform: 'uppercase', fontWeight: 600 }}>Philosophy</span>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '36px', fontWeight: 800, margin: '16px 0 28px', lineHeight: 1.3 }}>We believe architecture is more than buildings — it's the art of creating spaces that inspire human connection.</h2>
          <p style={{ color: colors.gray, lineHeight: 1.9, fontSize: '16px', maxWidth: '700px', margin: '0 auto' }}>Founded in 2005, Studio Forma has grown from a small design practice to an internationally recognized architecture firm. Our work spans residential, commercial, and public projects across four continents.</p>
        </motion.div>
      </section>

      {/* Projects */}
      <section style={{ padding: '100px 20px', background: colors.lightBg }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800 }}>Selected Projects</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '24px' }}>
            {projects.map((p, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -8 }} style={{ borderRadius: '4px', overflow: 'hidden', background: '#fff', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', cursor: 'pointer' }}>
                <div style={{ height: '260px', background: p.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FiGrid size={40} style={{ color: 'rgba(255,255,255,0.15)' }} />
                </div>
                <div style={{ padding: '24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                    <h3 style={{ fontFamily: fonts.heading, fontSize: '18px', fontWeight: 700 }}>{p.name}</h3>
                    <span style={{ padding: '4px 12px', borderRadius: '4px', background: `${colors.rust}12`, color: colors.rust, fontSize: '11px', fontWeight: 600 }}>{p.type}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '16px', color: colors.gray, fontSize: '13px' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><FiMapPin size={12} /> {p.location}</span>
                    <span>{p.year}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section style={{ padding: '100px 20px', maxWidth: 1100, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800 }}>Services</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '32px' }}>
          {designServices.map((s, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '4px', border: `2px solid ${colors.rust}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: colors.rust, fontSize: '24px', margin: '0 auto 20px' }}>{s.icon}</div>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '18px', fontWeight: 700, marginBottom: '10px' }}>{s.title}</h3>
              <p style={{ color: colors.gray, fontSize: '14px', lineHeight: 1.7 }}>{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section style={{ padding: '100px 20px', background: colors.dark }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.white }}>Our Process</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '32px' }}>
            {processSteps.map((step, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: fonts.heading, fontSize: '48px', fontWeight: 800, color: `${colors.rust}40`, marginBottom: '16px' }}>{step.num}</div>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '18px', fontWeight: 700, color: colors.white, marginBottom: '10px' }}>{step.title}</h3>
                <p style={{ color: colors.gray, fontSize: '14px', lineHeight: 1.7 }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section style={{ padding: '100px 20px', maxWidth: 800, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800 }}>Awards</h2>
        </motion.div>
        {awards.map((a, i) => (
          <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', gap: '24px', padding: '24px 0', borderBottom: '1px solid #eee', alignItems: 'flex-start' }}>
            <span style={{ fontFamily: fonts.heading, fontSize: '14px', fontWeight: 700, color: colors.rust, minWidth: '50px' }}>{a.year}</span>
            <div><h3 style={{ fontFamily: fonts.heading, fontSize: '16px', fontWeight: 700, marginBottom: '4px' }}>{a.title}</h3><p style={{ color: colors.gray, fontSize: '14px' }}>{a.desc}</p></div>
          </motion.div>
        ))}
      </section>

      {/* Team */}
      <section style={{ padding: '100px 20px', background: colors.lightBg }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800 }}>Our Team</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '32px' }}>
            {team.map((t, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center' }}>
                <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: colors.dark, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontFamily: fonts.heading, fontSize: '32px', color: colors.rust, fontWeight: 700 }}>{t.initials}</div>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '20px', fontWeight: 700, marginBottom: '4px' }}>{t.name}</h3>
                <div style={{ color: colors.rust, fontSize: '13px', fontWeight: 600 }}>{t.role}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section style={{ padding: '100px 20px', maxWidth: 600, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800 }}>Start a Project</h2>
        </motion.div>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ padding: '16px', border: 'none', borderBottom: '2px solid #eee', fontFamily: fonts.body, fontSize: '14px', background: 'transparent' }} />
          <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ padding: '16px', border: 'none', borderBottom: '2px solid #eee', fontFamily: fonts.body, fontSize: '14px', background: 'transparent' }} />
          <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} style={{ padding: '16px', border: 'none', borderBottom: '2px solid #eee', fontFamily: fonts.body, fontSize: '14px', background: 'transparent' }}>
            <option value="">Project Type</option>
            <option value="residential">Residential</option>
            <option value="commercial">Commercial</option>
            <option value="public">Public</option>
          </select>
          <textarea placeholder="Tell us about your project..." rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ padding: '16px', border: 'none', borderBottom: '2px solid #eee', fontFamily: fonts.body, fontSize: '14px', background: 'transparent', resize: 'vertical' }} />
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ padding: '16px', background: colors.dark, color: colors.white, fontFamily: fonts.heading, fontSize: '13px', fontWeight: 600, letterSpacing: '3px', textTransform: 'uppercase', border: 'none', cursor: 'pointer', marginTop: '12px' }}>Submit Inquiry</motion.button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', background: colors.dark, textAlign: 'center' }}>
        <div style={{ fontFamily: fonts.heading, fontSize: '24px', fontWeight: 800, color: colors.white, marginBottom: '12px' }}>Studio Forma</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '16px' }}>{[FiInstagram, FiLinkedin].map((Icon, i) => <Icon key={i} size={18} style={{ color: colors.gray, cursor: 'pointer' }} />)}</div>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '13px' }}>© 2024 Studio Forma. All rights reserved.</p>
      </footer>
    </div>
  );
}
