import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlay, FiHeadphones, FiMusic, FiCalendar, FiMapPin, FiMail, FiInstagram, FiTwitter, FiYoutube, FiStar, FiDisc, FiRadio, FiMonitor, FiCpu, FiSpeaker, FiSend } from 'react-icons/fi';

const colors = { dark: '#0a0a0a', neonPurple: '#b829dd', electricBlue: '#00d4ff', darkPurple: '#1a0030', text: '#e0e0e0' };
const fonts = { heading: "'Montserrat', sans-serif", body: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.12 } } };

const albums = [
  { title: 'Neon Dreams', year: '2024', tracks: 12, gradient: 'linear-gradient(135deg, #b829dd, #00d4ff)' },
  { title: 'Midnight Protocol', year: '2023', tracks: 10, gradient: 'linear-gradient(135deg, #ff006e, #b829dd)' },
  { title: 'Electric Pulse', year: '2022', tracks: 14, gradient: 'linear-gradient(135deg, #00d4ff, #00ff87)' },
  { title: 'Dark Matter', year: '2021', tracks: 8, gradient: 'linear-gradient(135deg, #1a0030, #b829dd)' },
];

const events = [
  { date: 'Mar 28', venue: 'Warehouse 42', city: 'Los Angeles, CA', status: 'Sold Out' },
  { date: 'Apr 5', venue: 'Electric Garden', city: 'Miami, FL', status: 'Limited' },
  { date: 'Apr 18', venue: 'Club Neon', city: 'New York, NY', status: 'Available' },
  { date: 'May 2', venue: 'Bass Arena', city: 'Chicago, IL', status: 'Available' },
  { date: 'May 15', venue: 'Ibiza Rocks', city: 'Ibiza, Spain', status: 'VIP Only' },
];

const equipment = [
  { name: 'Pioneer CDJ-3000', category: 'Decks', icon: <FiDisc /> },
  { name: 'Allen & Heath XONE:96', category: 'Mixer', icon: <FiRadio /> },
  { name: 'Ableton Live 12', category: 'Production', icon: <FiMonitor /> },
  { name: 'Native Instruments Maschine', category: 'Controller', icon: <FiCpu /> },
  { name: 'KRK Rokit 8 G4', category: 'Monitors', icon: <FiSpeaker /> },
  { name: 'Sennheiser HD 25', category: 'Headphones', icon: <FiHeadphones /> },
];

export default function MusicTemplate() {
  const [form, setForm] = useState({ name: '', email: '', type: 'booking', message: '' });

  return (
    <div style={{ fontFamily: fonts.body, color: colors.text, background: colors.dark }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', background: `linear-gradient(180deg, ${colors.darkPurple} 0%, ${colors.dark} 100%)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 20px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 50%, rgba(184,41,221,0.15) 0%, transparent 60%)' }} />
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'inline-flex', gap: '12px', marginBottom: '24px' }}>
            {['Electronic', 'House', 'Techno'].map(g => (
              <span key={g} style={{ padding: '6px 16px', borderRadius: '20px', border: `1px solid ${colors.neonPurple}`, color: colors.neonPurple, fontSize: '12px', fontWeight: 600, letterSpacing: '1px' }}>{g}</span>
            ))}
          </div>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(56px, 10vw, 120px)', fontWeight: 900, lineHeight: 1, marginBottom: '16px', background: `linear-gradient(135deg, ${colors.neonPurple}, ${colors.electricBlue})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>DJ PULSE</h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '18px', maxWidth: '500px', margin: '0 auto 40px' }}>Crafting sonic experiences that move bodies and minds</p>
          <motion.button whileHover={{ scale: 1.05, boxShadow: `0 0 40px ${colors.neonPurple}60` }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 40px', borderRadius: '50px', background: `linear-gradient(135deg, ${colors.neonPurple}, ${colors.electricBlue})`, color: '#fff', fontFamily: fonts.body, fontSize: '14px', fontWeight: 700, border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '10px' }}><FiPlay /> Listen Now</motion.button>
        </motion.div>
      </section>

      {/* About */}
      <section style={{ padding: '100px 20px', maxWidth: 1100, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '60px', alignItems: 'center' }}>
          <div style={{ height: '450px', borderRadius: '16px', background: `linear-gradient(135deg, ${colors.darkPurple}, ${colors.neonPurple}40)`, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${colors.neonPurple}30` }}>
            <FiHeadphones size={80} style={{ color: `${colors.neonPurple}40` }} />
          </div>
          <div>
            <span style={{ color: colors.neonPurple, fontSize: '13px', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: 600 }}>The Artist</span>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '38px', fontWeight: 800, color: '#fff', margin: '12px 0 24px' }}>Behind the Decks</h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, marginBottom: '16px' }}>With over a decade in the electronic music scene, DJ Pulse has been pushing boundaries from underground warehouses to festival main stages. Known for seamless blends of deep house, techno, and progressive sounds.</p>
            <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, marginBottom: '32px' }}>Resident at Ibiza's legendary Club Pacha and regular performer at Tomorrowland, Ultra, and Movement Detroit.</p>
            <div style={{ display: 'flex', gap: '32px' }}>
              {[{ num: '500+', label: 'Shows' }, { num: '2M+', label: 'Monthly Listeners' }, { num: '44', label: 'Releases' }].map((s, i) => (
                <div key={i}><div style={{ fontSize: '28px', fontWeight: 800, fontFamily: fonts.heading, background: `linear-gradient(135deg, ${colors.neonPurple}, ${colors.electricBlue})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{s.num}</div><div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>{s.label}</div></div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Discography */}
      <section style={{ padding: '100px 20px', background: colors.darkPurple }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span style={{ color: colors.electricBlue, fontSize: '13px', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: 600 }}>Music</span>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: '#fff', margin: '12px 0' }}>Discography</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '24px' }}>
            {albums.map((album, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -10, boxShadow: `0 20px 60px ${colors.neonPurple}30` }} style={{ borderRadius: '16px', overflow: 'hidden', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer' }}>
                <div style={{ height: '240px', background: album.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><FiMusic size={48} style={{ color: 'rgba(255,255,255,0.3)' }} /></div>
                <div style={{ padding: '20px' }}>
                  <h3 style={{ fontFamily: fonts.heading, fontSize: '18px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>{album.title}</h3>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'rgba(255,255,255,0.4)', fontSize: '13px' }}><span>{album.year}</span><span>{album.tracks} tracks</span></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Events */}
      <section style={{ padding: '100px 20px', maxWidth: 900, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span style={{ color: colors.neonPurple, fontSize: '13px', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: 600 }}>Live Shows</span>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: '#fff', margin: '12px 0' }}>Upcoming Events</h2>
        </motion.div>
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          {events.map((event, i) => (
            <motion.div key={i} variants={fadeUp} whileHover={{ background: 'rgba(184,41,221,0.08)', x: 5 }} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '24px', borderBottom: '1px solid rgba(255,255,255,0.08)', transition: 'all 0.3s' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                <div style={{ minWidth: '70px', fontFamily: fonts.heading, fontSize: '18px', fontWeight: 700, color: colors.electricBlue }}>{event.date}</div>
                <div><div style={{ fontSize: '16px', fontWeight: 600, color: '#fff' }}>{event.venue}</div><div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', display: 'flex', alignItems: 'center', gap: '4px' }}><FiMapPin size={12} /> {event.city}</div></div>
              </div>
              <span style={{ padding: '6px 16px', borderRadius: '20px', fontSize: '12px', fontWeight: 600, background: event.status === 'Sold Out' ? 'rgba(255,0,0,0.15)' : event.status === 'Limited' ? 'rgba(255,165,0,0.15)' : `${colors.neonPurple}20`, color: event.status === 'Sold Out' ? '#ff4444' : event.status === 'Limited' ? '#ffaa00' : colors.neonPurple }}>{event.status}</span>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Gallery */}
      <section style={{ padding: '100px 20px', background: colors.darkPurple }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: '#fff' }}>Gallery</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
            {['Festival Main Stage', 'Studio Session', 'Club Night', 'Backstage', 'Vinyl Collection', 'Crowd Shot'].map((label, i) => (
              <motion.div key={i} whileHover={{ scale: 1.03 }} style={{ height: i % 3 === 0 ? '300px' : '220px', borderRadius: '12px', background: `linear-gradient(${120 + i * 30}deg, ${colors.neonPurple}40, ${colors.electricBlue}40)`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '14px' }}>{label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment */}
      <section style={{ padding: '100px 20px', maxWidth: 1100, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span style={{ color: colors.electricBlue, fontSize: '13px', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: 600 }}>Tech Rider</span>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: '#fff', margin: '12px 0' }}>Equipment & Setup</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {equipment.map((eq, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ borderColor: colors.neonPurple }} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '24px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', transition: 'border-color 0.3s' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: `${colors.neonPurple}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: colors.neonPurple, fontSize: '20px' }}>{eq.icon}</div>
              <div><div style={{ fontSize: '15px', fontWeight: 600, color: '#fff' }}>{eq.name}</div><div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>{eq.category}</div></div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section style={{ padding: '100px 20px', background: colors.darkPurple }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: '#fff', margin: '0 0 12px' }}>Get In Touch</h2>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '15px' }}>Booking inquiries, collaborations, press</p>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ padding: '16px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontFamily: fonts.body, fontSize: '14px' }} />
            <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ padding: '16px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontFamily: fonts.body, fontSize: '14px' }} />
            <textarea placeholder="Message" rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ padding: '16px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontFamily: fonts.body, fontSize: '14px', resize: 'vertical' }} />
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ padding: '16px', borderRadius: '12px', background: `linear-gradient(135deg, ${colors.neonPurple}, ${colors.electricBlue})`, color: '#fff', fontFamily: fonts.body, fontSize: '14px', fontWeight: 700, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}><FiSend size={16} /> Send Message</motion.button>
          </motion.div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginTop: '40px' }}>
            {[FiInstagram, FiTwitter, FiYoutube].map((Icon, i) => (
              <motion.div key={i} whileHover={{ scale: 1.2, color: colors.neonPurple }} style={{ color: 'rgba(255,255,255,0.4)', cursor: 'pointer' }}><Icon size={22} /></motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', background: colors.dark, textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ fontFamily: fonts.heading, fontSize: '24px', fontWeight: 800, background: `linear-gradient(135deg, ${colors.neonPurple}, ${colors.electricBlue})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '12px' }}>DJ PULSE</div>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '13px' }}>© 2024 DJ Pulse. All rights reserved.</p>
      </footer>
    </div>
  );
}
