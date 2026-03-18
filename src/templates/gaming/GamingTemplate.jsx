import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMonitor, FiAward, FiUsers, FiClock, FiCalendar, FiMail, FiSend, FiYoutube, FiTwitter, FiTwitch, FiZap, FiTarget, FiCpu, FiHeadphones } from 'react-icons/fi';

const colors = { dark: '#0d0d0d', neonGreen: '#00ff88', hotPink: '#ff0066', purple: '#7b2ff7', darkBlue: '#0a0e27', text: '#c0c0c0' };
const fonts = { heading: "'Montserrat', sans-serif", body: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

const games = [
  { name: 'Valorant', rank: 'Immortal 3', hours: '2,400+', gradient: `linear-gradient(135deg, ${colors.hotPink}, ${colors.purple})` },
  { name: 'CS2', rank: 'Global Elite', hours: '5,000+', gradient: `linear-gradient(135deg, ${colors.neonGreen}, ${colors.darkBlue})` },
  { name: 'League of Legends', rank: 'Challenger', hours: '3,200+', gradient: `linear-gradient(135deg, ${colors.purple}, ${colors.neonGreen})` },
  { name: 'Apex Legends', rank: 'Predator', hours: '1,800+', gradient: `linear-gradient(135deg, ${colors.hotPink}, ${colors.neonGreen})` },
];

const schedule = [
  { day: 'Monday', time: '7PM - 11PM', game: 'Valorant Ranked' },
  { day: 'Tuesday', time: '8PM - 12AM', game: 'CS2 Tournament Prep' },
  { day: 'Wednesday', time: '7PM - 11PM', game: 'Community Games' },
  { day: 'Thursday', time: 'OFF', game: 'Content Creation' },
  { day: 'Friday', time: '6PM - 1AM', game: 'Variety Night' },
  { day: 'Saturday', time: '2PM - 10PM', game: 'Tournament Day' },
  { day: 'Sunday', time: '4PM - 9PM', game: 'Chill Stream' },
];

const highlights = [
  { title: 'Insane 1v5 Clutch', game: 'Valorant', views: '2.4M views' },
  { title: 'Tournament Grand Finals', game: 'CS2', views: '1.8M views' },
  { title: 'Pro Player Challenge', game: 'Apex', views: '980K views' },
  { title: 'Unranked to Radiant', game: 'Valorant', views: '3.1M views' },
];

const setup = [
  { name: 'RTX 4090 Gaming PC', category: 'PC', icon: <FiCpu /> },
  { name: 'ASUS ROG Swift 360Hz', category: 'Monitor', icon: <FiMonitor /> },
  { name: 'Logitech G Pro X', category: 'Headset', icon: <FiHeadphones /> },
  { name: 'Finalmouse UltralightX', category: 'Mouse', icon: <FiTarget /> },
];

const sponsors = ['RAZER', 'RED BULL', 'LOGITECH', 'NVIDIA', 'CORSAIR', 'STEELSERIES'];

export default function GamingTemplate() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  return (
    <div style={{ fontFamily: fonts.body, color: colors.text, background: colors.dark }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', background: `linear-gradient(180deg, ${colors.darkBlue} 0%, ${colors.dark} 100%)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 20px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 50%, ${colors.neonGreen}08 0%, transparent 50%), radial-gradient(circle at 80% 20%, ${colors.hotPink}08 0%, transparent 40%)` }} />
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'inline-flex', gap: '10px', marginBottom: '24px' }}>
            {['Streamer', 'Pro Player', 'Content Creator'].map(tag => (
              <span key={tag} style={{ padding: '6px 14px', borderRadius: '4px', border: `1px solid ${colors.neonGreen}50`, color: colors.neonGreen, fontSize: '11px', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase' }}>{tag}</span>
            ))}
          </div>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(56px, 10vw, 110px)', fontWeight: 900, lineHeight: 1, marginBottom: '16px', background: `linear-gradient(135deg, ${colors.neonGreen}, ${colors.hotPink})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>SHADOWBYTE</h1>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '18px', marginBottom: '40px' }}>Level Up Your Game</p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <motion.button whileHover={{ scale: 1.05, boxShadow: `0 0 30px ${colors.neonGreen}40` }} whileTap={{ scale: 0.95 }} style={{ padding: '14px 36px', borderRadius: '4px', background: colors.neonGreen, color: colors.dark, fontFamily: fonts.heading, fontSize: '13px', fontWeight: 800, letterSpacing: '2px', textTransform: 'uppercase', border: 'none', cursor: 'pointer' }}>Watch Live</motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '14px 36px', borderRadius: '4px', background: 'transparent', border: `2px solid ${colors.hotPink}`, color: colors.hotPink, fontFamily: fonts.heading, fontSize: '13px', fontWeight: 800, letterSpacing: '2px', textTransform: 'uppercase', cursor: 'pointer' }}>Subscribe</motion.button>
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <section style={{ padding: '60px 20px', background: `linear-gradient(135deg, ${colors.neonGreen}, ${colors.purple})` }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', textAlign: 'center' }}>
          {[{ num: '2.5M', label: 'Followers' }, { num: '850K', label: 'Subscribers' }, { num: '12K+', label: 'Hours Streamed' }, { num: '15', label: 'Tournament Wins' }].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <div style={{ fontFamily: fonts.heading, fontSize: '40px', fontWeight: 900, color: '#fff' }}>{s.num}</div>
              <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.8)' }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Games */}
      <section style={{ padding: '100px 20px', maxWidth: 1100, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: '#fff' }}>Games</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' }}>
          {games.map((g, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -8, boxShadow: `0 0 30px ${colors.neonGreen}20` }} style={{ borderRadius: '8px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.03)' }}>
              <div style={{ height: '140px', background: g.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FiTarget size={36} style={{ color: 'rgba(255,255,255,0.2)' }} />
              </div>
              <div style={{ padding: '20px' }}>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '18px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>{g.name}</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span style={{ color: colors.neonGreen, fontWeight: 600 }}>{g.rank}</span>
                  <span style={{ color: 'rgba(255,255,255,0.4)' }}>{g.hours}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Schedule */}
      <section style={{ padding: '100px 20px', background: colors.darkBlue }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: '#fff' }}>Stream Schedule</h2>
          </motion.div>
          {schedule.map((s, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'grid', gridTemplateColumns: '120px 1fr 1fr', gap: '16px', padding: '16px 0', borderBottom: '1px solid rgba(255,255,255,0.06)', alignItems: 'center' }}>
              <span style={{ fontFamily: fonts.heading, fontWeight: 700, color: '#fff', fontSize: '14px' }}>{s.day}</span>
              <span style={{ color: s.time === 'OFF' ? colors.hotPink : colors.neonGreen, fontWeight: 600, fontSize: '14px' }}>{s.time}</span>
              <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '14px' }}>{s.game}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Highlights */}
      <section style={{ padding: '100px 20px', maxWidth: 1100, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: '#fff' }}>Highlights</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' }}>
          {highlights.map((h, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ scale: 1.03 }} style={{ borderRadius: '8px', overflow: 'hidden', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', cursor: 'pointer' }}>
              <div style={{ height: '160px', background: `linear-gradient(${135 + i * 30}deg, ${colors.purple}60, ${colors.hotPink}60)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>▶</div>
              </div>
              <div style={{ padding: '16px' }}>
                <h3 style={{ fontSize: '15px', fontWeight: 600, color: '#fff', marginBottom: '6px' }}>{h.title}</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>
                  <span>{h.game}</span><span>{h.views}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Setup */}
      <section style={{ padding: '100px 20px', background: colors.darkBlue }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: '#fff' }}>My Setup</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px' }}>
            {setup.map((s, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ borderColor: colors.neonGreen }} style={{ display: 'flex', alignItems: 'center', gap: '14px', padding: '20px', borderRadius: '8px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', transition: 'border-color 0.3s' }}>
              <div style={{ color: colors.neonGreen, fontSize: '20px' }}>{s.icon}</div>
              <div><div style={{ fontSize: '14px', fontWeight: 600, color: '#fff' }}>{s.name}</div><div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>{s.category}</div></div>
            </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsors */}
      <section style={{ padding: '60px 20px', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <span style={{ fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)' }}>Partnered With</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '32px', marginTop: '24px' }}>
            {sponsors.map((s, i) => <span key={i} style={{ fontFamily: fonts.heading, fontSize: '18px', fontWeight: 800, color: 'rgba(255,255,255,0.15)', letterSpacing: '3px' }}>{s}</span>)}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section style={{ padding: '100px 20px', maxWidth: 600, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: '#fff' }}>Business Inquiries</h2>
        </motion.div>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ padding: '14px', borderRadius: '6px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontFamily: fonts.body, fontSize: '14px' }} />
          <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ padding: '14px', borderRadius: '6px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontFamily: fonts.body, fontSize: '14px' }} />
          <textarea placeholder="Message" rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ padding: '14px', borderRadius: '6px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontFamily: fonts.body, fontSize: '14px', resize: 'vertical' }} />
          <motion.button whileHover={{ scale: 1.02, boxShadow: `0 0 30px ${colors.neonGreen}30` }} whileTap={{ scale: 0.98 }} style={{ padding: '14px', borderRadius: '6px', background: `linear-gradient(135deg, ${colors.neonGreen}, ${colors.purple})`, color: '#fff', fontFamily: fonts.heading, fontSize: '13px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', border: 'none', cursor: 'pointer' }}>Send Message</motion.button>
        </motion.div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '32px' }}>
          {[FiYoutube, FiTwitter, FiTwitch].map((Icon, i) => <motion.div key={i} whileHover={{ scale: 1.2, color: colors.neonGreen }} style={{ color: 'rgba(255,255,255,0.4)', cursor: 'pointer' }}><Icon size={20} /></motion.div>)}
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', background: colors.darkBlue, textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ fontFamily: fonts.heading, fontSize: '24px', fontWeight: 900, background: `linear-gradient(135deg, ${colors.neonGreen}, ${colors.hotPink})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '12px' }}>SHADOWBYTE</div>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px' }}>© 2024 ShadowByte Gaming. All rights reserved.</p>
      </footer>
    </div>
  );
}
