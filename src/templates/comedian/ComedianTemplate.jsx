import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMic, FiCalendar, FiTv, FiMail, FiInstagram, FiTwitter, FiYoutube, FiUser, FiMapPin, FiStar, FiArrowRight } from 'react-icons/fi';

const colors = { dark: '#0a0a0a', yellow: '#FFD700', red: '#FF3333', purple: '#8B5CF6', gray: '#1a1a1a' };
const font = { heading: "'Montserrat', sans-serif", body: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

const Section = ({ children, style }) => (
  <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={stagger}
    style={{ padding: '80px 20px', maxWidth: 1100, margin: '0 auto', ...style }}>{children}</motion.section>
);

const SectionTitle = ({ icon: Icon, text, color = colors.yellow }) => (
  <motion.h2 variants={fadeUp} style={{ fontFamily: font.heading, fontSize: '2rem', color, marginBottom: 40, display: 'flex', alignItems: 'center', gap: 12 }}>
    <Icon size={28} /> {text}
  </motion.h2>
);

const shows = [
  { date: 'Mar 28, 2026', venue: 'The Comedy Store', city: 'Los Angeles, CA' },
  { date: 'Apr 5, 2026', venue: 'Gotham Comedy Club', city: 'New York, NY' },
  { date: 'Apr 18, 2026', venue: 'Zanies Nashville', city: 'Nashville, TN' },
  { date: 'May 2, 2026', venue: 'The Laugh Factory', city: 'Chicago, IL' },
  { date: 'May 15, 2026', venue: 'Punch Line', city: 'San Francisco, CA' },
];

const specials = [
  { title: 'No Filter', platform: 'Netflix', year: 2025, gradient: `linear-gradient(135deg, ${colors.red}, ${colors.purple})` },
  { title: 'Laugh Therapy', platform: 'HBO Max', year: 2023, gradient: `linear-gradient(135deg, ${colors.purple}, ${colors.yellow})` },
  { title: 'Raw & Real', platform: 'Amazon Prime', year: 2021, gradient: `linear-gradient(135deg, ${colors.yellow}, ${colors.red})` },
];

const quotes = [
  { text: '"The funniest voice of this generation."', source: 'Rolling Stone' },
  { text: '"A masterclass in comedic timing."', source: 'The New York Times' },
  { text: '"Unapologetically hilarious."', source: 'Vulture' },
];

const stats = [
  { icon: FiInstagram, label: 'Instagram', value: '2.4M' },
  { icon: FiTwitter, label: 'Twitter', value: '1.1M' },
  { icon: FiYoutube, label: 'YouTube', value: '3.8M' },
];

export default function ComedianTemplate() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const inputStyle = { width: '100%', padding: '14px 16px', background: colors.gray, border: `1px solid #333`, borderRadius: 8, color: '#fff', fontFamily: font.body, fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box' };

  return (
    <div style={{ background: colors.dark, color: '#fff', fontFamily: font.body, minHeight: '100vh' }}>
      {/* Hero */}
      <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}
        style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', background: `radial-gradient(ellipse at 50% 30%, ${colors.yellow}18 0%, transparent 60%), ${colors.dark}`, padding: 20 }}>
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3, type: 'spring' }}
          style={{ width: 80, height: 80, borderRadius: '50%', background: `linear-gradient(135deg, ${colors.yellow}, ${colors.red})`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
          <FiMic size={36} color={colors.dark} />
        </motion.div>
        <motion.h1 initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}
          style={{ fontFamily: font.heading, fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 900, background: `linear-gradient(90deg, ${colors.yellow}, ${colors.red})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: 1.1 }}>
          Mike "The Mic" Johnson
        </motion.h1>
        <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.7 }}
          style={{ fontSize: '1.2rem', color: '#aaa', marginTop: 16 }}>Stand-Up Comedian &bull; Actor &bull; Writer</motion.p>
      </motion.section>

      {/* About */}
      <Section>
        <SectionTitle icon={FiUser} text="About Me" />
        <motion.div variants={fadeUp} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center' }}>
          <div style={{ width: '100%', aspectRatio: '1', borderRadius: 16, background: `linear-gradient(135deg, ${colors.purple}44, ${colors.yellow}44)` }} />
          <div>
            <p style={{ color: '#ccc', lineHeight: 1.8, marginBottom: 16 }}>Born and raised in Brooklyn, Mike discovered comedy at 16 during an open mic night that changed his life forever. Known for razor-sharp observational humor and fearless crowd work, he has headlined sold-out arenas across the country.</p>
            <p style={{ color: '#ccc', lineHeight: 1.8 }}>Comedy Style: <span style={{ color: colors.yellow, fontWeight: 600 }}>Observational, Storytelling, Crowd Work</span></p>
          </div>
        </motion.div>
      </Section>

      {/* Upcoming Shows */}
      <Section style={{ background: colors.gray, maxWidth: '100%', padding: '80px 20px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <SectionTitle icon={FiCalendar} text="Upcoming Shows" />
          {shows.map((show, i) => (
            <motion.div key={i} variants={fadeUp} whileHover={{ x: 8 }}
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px', borderBottom: '1px solid #333', cursor: 'pointer' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                <span style={{ color: colors.yellow, fontFamily: font.heading, fontWeight: 700, minWidth: 130 }}>{show.date}</span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '1.05rem' }}>{show.venue}</div>
                  <div style={{ color: '#888', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: 4 }}><FiMapPin size={13} /> {show.city}</div>
                </div>
              </div>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                style={{ padding: '10px 24px', background: colors.red, color: '#fff', border: 'none', borderRadius: 8, fontFamily: font.heading, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
                Tickets <FiArrowRight size={14} />
              </motion.button>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Specials */}
      <Section>
        <SectionTitle icon={FiTv} text="Comedy Specials" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {specials.map((s, i) => (
            <motion.div key={i} variants={fadeUp} whileHover={{ y: -8 }}
              style={{ borderRadius: 16, overflow: 'hidden', background: colors.gray, cursor: 'pointer' }}>
              <div style={{ height: 200, background: s.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FiTv size={48} color="#fff" />
              </div>
              <div style={{ padding: 20 }}>
                <h3 style={{ fontFamily: font.heading, fontSize: '1.2rem', marginBottom: 6 }}>{s.title}</h3>
                <p style={{ color: colors.yellow, fontSize: '0.9rem' }}>{s.platform} &bull; {s.year}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Press Quotes */}
      <Section>
        <SectionTitle icon={FiStar} text="Press" color={colors.red} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {quotes.map((q, i) => (
            <motion.div key={i} variants={fadeUp} style={{ padding: 32, background: colors.gray, borderRadius: 16, borderLeft: `4px solid ${colors.purple}` }}>
              <p style={{ fontStyle: 'italic', color: '#ddd', fontSize: '1.05rem', lineHeight: 1.6, marginBottom: 12 }}>{q.text}</p>
              <span style={{ color: colors.yellow, fontWeight: 600, fontFamily: font.heading }}>{q.source}</span>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Social Stats */}
      <Section>
        <SectionTitle icon={FiInstagram} text="Social Media" color={colors.purple} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {stats.map((s, i) => (
            <motion.div key={i} variants={fadeUp} whileHover={{ scale: 1.04 }}
              style={{ textAlign: 'center', padding: 32, background: colors.gray, borderRadius: 16 }}>
              <s.icon size={32} color={colors.yellow} />
              <div style={{ fontSize: '2.5rem', fontWeight: 900, fontFamily: font.heading, color: colors.yellow, margin: '12px 0 4px' }}>{s.value}</div>
              <div style={{ color: '#888' }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Booking Form */}
      <Section>
        <SectionTitle icon={FiMail} text="Book Mike" />
        <motion.form variants={fadeUp} onSubmit={(e) => e.preventDefault()}
          style={{ maxWidth: 600, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <input name="name" placeholder="Your Name" value={form.name} onChange={handleChange} style={inputStyle} />
          <input name="email" placeholder="Email Address" value={form.email} onChange={handleChange} style={inputStyle} />
          <textarea name="message" placeholder="Tell us about your event..." rows={5} value={form.message} onChange={handleChange} style={{ ...inputStyle, resize: 'vertical' }} />
          <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} type="submit"
            style={{ padding: '16px 32px', background: `linear-gradient(90deg, ${colors.yellow}, ${colors.red})`, color: colors.dark, border: 'none', borderRadius: 8, fontFamily: font.heading, fontWeight: 800, fontSize: '1.05rem', cursor: 'pointer', alignSelf: 'flex-start' }}>
            Send Inquiry
          </motion.button>
        </motion.form>
      </Section>

      {/* Footer */}
      <footer style={{ textAlign: 'center', padding: '40px 20px', borderTop: '1px solid #222' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginBottom: 16 }}>
          {[FiInstagram, FiTwitter, FiYoutube].map((Icon, i) => (
            <motion.a key={i} whileHover={{ y: -3, color: colors.yellow }} style={{ color: '#888', cursor: 'pointer' }}><Icon size={22} /></motion.a>
          ))}
        </div>
        <p style={{ color: '#555', fontSize: '0.85rem', fontFamily: font.body }}>&copy; 2026 Mike "The Mic" Johnson. All rights reserved.</p>
      </footer>
    </div>
  );
}
