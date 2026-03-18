import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMic, FiPlay, FiClock, FiHeadphones, FiGlobe, FiUsers, FiStar, FiMail, FiSend, FiInstagram, FiTwitter } from 'react-icons/fi';

const colors = { purple: '#2D1B69', coral: '#FF6B6B', yellow: '#FFD93D', offWhite: '#FDF6EC', dark: '#1A1A2E', text: '#444', muted: '#888' };
const fonts = { heading: "'Montserrat', sans-serif", body: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

const episodes = [
  { num: '#142', title: 'The Future of AI in Everyday Life', desc: 'We explore how artificial intelligence is reshaping our daily routines.', duration: '58 min', date: 'Mar 15, 2024' },
  { num: '#141', title: 'Inside the Mind of a Startup Founder', desc: 'Serial entrepreneur Maya Chen shares her journey from idea to IPO.', duration: '1h 12 min', date: 'Mar 8, 2024' },
  { num: '#140', title: 'The Science of Happiness', desc: 'Dr. James Reeves breaks down what neuroscience tells us about joy.', duration: '45 min', date: 'Mar 1, 2024' },
  { num: '#139', title: 'Sustainable Living in 2024', desc: 'Practical tips for reducing your carbon footprint without sacrifice.', duration: '52 min', date: 'Feb 23, 2024' },
  { num: '#138', title: 'The Art of Deep Work', desc: 'Productivity expert Cal Newport on focused work in a distracted world.', duration: '1h 5 min', date: 'Feb 16, 2024' },
];

const topics = ['Technology', 'Science', 'Business', 'Psychology', 'Health', 'Culture', 'Philosophy', 'Creativity', 'Leadership', 'Innovation'];

const guests = [
  { name: 'Maya Chen', title: 'CEO, TechVentures', initials: 'MC' },
  { name: 'Dr. James Reeves', title: 'Neuroscientist', initials: 'JR' },
  { name: 'Sarah Kim', title: 'Author & Speaker', initials: 'SK' },
  { name: 'Marcus Wright', title: 'Olympic Athlete', initials: 'MW' },
];

const reviews = [
  { name: 'Alex R.', text: 'Best podcast for curious minds. Every episode teaches me something new.', rating: 5 },
  { name: 'Jamie L.', text: 'The interview quality is unmatched. Always thought-provoking conversations.', rating: 5 },
  { name: 'Chris M.', text: 'I look forward to this every week. The deep dives into complex topics are amazing.', rating: 5 },
];

const platforms = ['Spotify', 'Apple Podcasts', 'Google Podcasts', 'YouTube', 'Amazon Music', 'Overcast'];

export default function PodcastTemplate() {
  const [form, setForm] = useState({ name: '', email: '', type: 'guest', message: '' });

  return (
    <div style={{ fontFamily: fonts.body, color: colors.text, background: colors.offWhite }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', background: `linear-gradient(135deg, ${colors.purple} 0%, ${colors.dark} 100%)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 20px', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 30% 40%, ${colors.coral}15 0%, transparent 50%)` }} />
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '20px', background: `linear-gradient(135deg, ${colors.coral}, ${colors.yellow})`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}><FiMic size={32} style={{ color: '#fff' }} /></div>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(40px, 7vw, 72px)', color: '#fff', fontWeight: 800, lineHeight: 1.1, marginBottom: '16px' }}>The Deep Dive</h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '18px', maxWidth: '500px', margin: '0 auto 40px', lineHeight: 1.7 }}>Conversations that go beyond the surface. New episodes every Friday.</p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '14px 32px', borderRadius: '50px', background: colors.coral, color: '#fff', fontFamily: fonts.body, fontSize: '14px', fontWeight: 700, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}><FiPlay /> Latest Episode</motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '14px 32px', borderRadius: '50px', background: 'transparent', border: '2px solid rgba(255,255,255,0.3)', color: '#fff', fontFamily: fonts.body, fontSize: '14px', fontWeight: 700, cursor: 'pointer' }}>Subscribe</motion.button>
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <section style={{ padding: '60px 20px', background: colors.coral }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', textAlign: 'center' }}>
          {[{ num: '5M+', label: 'Downloads', icon: <FiHeadphones /> }, { num: '142', label: 'Episodes', icon: <FiMic /> }, { num: '85+', label: 'Countries', icon: <FiGlobe /> }, { num: '200K', label: 'Subscribers', icon: <FiUsers /> }].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <div style={{ fontSize: '36px', fontWeight: 800, color: '#fff', fontFamily: fonts.heading }}>{s.num}</div>
              <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Episodes */}
      <section style={{ padding: '100px 20px', maxWidth: 900, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Latest Episodes</h2>
        </motion.div>
        {episodes.map((ep, i) => (
          <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ x: 5, background: '#fff' }} style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '24px', borderRadius: '16px', marginBottom: '12px', background: i % 2 === 0 ? '#fff' : 'transparent', boxShadow: i % 2 === 0 ? '0 2px 12px rgba(0,0,0,0.04)' : 'none', transition: 'all 0.3s', cursor: 'pointer' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: `linear-gradient(135deg, ${colors.coral}, ${colors.yellow})`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><FiPlay size={18} style={{ color: '#fff' }} /></div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <span style={{ color: colors.coral, fontSize: '13px', fontWeight: 700 }}>{ep.num}</span>
                <h3 style={{ fontSize: '16px', fontWeight: 600, color: colors.dark }}>{ep.title}</h3>
              </div>
              <p style={{ color: colors.muted, fontSize: '13px' }}>{ep.desc}</p>
            </div>
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <div style={{ fontSize: '13px', color: colors.muted, display: 'flex', alignItems: 'center', gap: '4px' }}><FiClock size={12} /> {ep.duration}</div>
              <div style={{ fontSize: '12px', color: colors.muted, marginTop: '4px' }}>{ep.date}</div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Topics */}
      <section style={{ padding: '60px 20px', background: colors.purple }}>
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <h3 style={{ color: '#fff', fontFamily: fonts.heading, fontSize: '20px', marginBottom: '24px' }}>Topics We Cover</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px' }}>
            {topics.map((t, i) => (
              <motion.span key={i} whileHover={{ scale: 1.1 }} style={{ padding: '8px 20px', borderRadius: '50px', background: 'rgba(255,255,255,0.1)', color: '#fff', fontSize: '13px', fontWeight: 500, cursor: 'default' }}>{t}</motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* Guests */}
      <section style={{ padding: '100px 20px', maxWidth: 1000, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Notable Guests</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '24px' }}>
          {guests.map((g, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -6 }} style={{ textAlign: 'center', padding: '32px', borderRadius: '16px', background: '#fff', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
              <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: `linear-gradient(135deg, ${colors.coral}, ${colors.yellow})`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontFamily: fonts.heading, fontSize: '22px', fontWeight: 700, color: '#fff' }}>{g.initials}</div>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '16px', fontWeight: 700, color: colors.dark, marginBottom: '4px' }}>{g.name}</h3>
              <div style={{ color: colors.muted, fontSize: '13px' }}>{g.title}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section style={{ padding: '100px 20px', background: '#fff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Listener Reviews</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {reviews.map((r, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ padding: '32px', borderRadius: '16px', background: colors.offWhite, borderLeft: `4px solid ${colors.coral}` }}>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '12px' }}>{[...Array(r.rating)].map((_, j) => <FiStar key={j} size={14} style={{ color: colors.yellow, fill: colors.yellow }} />)}</div>
                <p style={{ color: colors.text, lineHeight: 1.8, fontStyle: 'italic', marginBottom: '16px' }}>"{r.text}"</p>
                <div style={{ fontWeight: 600, color: colors.dark }}>{r.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe */}
      <section style={{ padding: '80px 20px', background: `linear-gradient(135deg, ${colors.purple}, ${colors.dark})` }}>
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '36px', fontWeight: 800, color: '#fff', marginBottom: '32px' }}>Listen Everywhere</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px' }}>
            {platforms.map((p, i) => (
              <motion.button key={i} whileHover={{ scale: 1.05, background: colors.coral }} style={{ padding: '12px 28px', borderRadius: '50px', background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', fontFamily: fonts.body, fontSize: '14px', fontWeight: 600, cursor: 'pointer', transition: 'background 0.3s' }}>{p}</motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section style={{ padding: '100px 20px', maxWidth: 600, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Get In Touch</h2>
          <p style={{ color: colors.muted, marginTop: '8px' }}>Guest pitches, sponsorship inquiries, or just say hi!</p>
        </motion.div>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ padding: '14px', borderRadius: '12px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px' }} />
          <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ padding: '14px', borderRadius: '12px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px' }} />
          <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} style={{ padding: '14px', borderRadius: '12px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px' }}>
            <option value="guest">Guest Pitch</option>
            <option value="sponsor">Sponsorship</option>
            <option value="feedback">Feedback</option>
            <option value="other">Other</option>
          </select>
          <textarea placeholder="Your message..." rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ padding: '14px', borderRadius: '12px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px', resize: 'vertical' }} />
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ padding: '16px', borderRadius: '12px', background: colors.coral, color: '#fff', fontFamily: fonts.body, fontSize: '15px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>Send Message</motion.button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', background: colors.dark, textAlign: 'center' }}>
        <div style={{ fontFamily: fonts.heading, fontSize: '24px', fontWeight: 800, color: '#fff', marginBottom: '12px' }}>The Deep Dive</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '16px' }}>{[FiInstagram, FiTwitter].map((Icon, i) => <Icon key={i} size={18} style={{ color: 'rgba(255,255,255,0.4)', cursor: 'pointer' }} />)}</div>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '13px' }}>© 2024 The Deep Dive Podcast. All rights reserved.</p>
      </footer>
    </div>
  );
}
