import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSun, FiHeart, FiWind, FiMoon, FiCalendar, FiMapPin, FiClock, FiStar, FiCheck, FiMail, FiPhone, FiSend } from 'react-icons/fi';

const colors = { sage: '#A7C4A0', lavender: '#B8A9C9', sand: '#E8DCC8', pink: '#F0C9C9', forest: '#2F3E2F', text: '#4a4a4a', muted: '#888' };
const fonts = { heading: "'Playfair Display', serif", body: "'Raleway', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8 } } };

const classes = [
  { name: 'Vinyasa Flow', duration: '60 min', level: 'All Levels', desc: 'Dynamic flowing sequences linking breath with movement.', color: colors.sage },
  { name: 'Hatha Yoga', duration: '75 min', level: 'Beginner', desc: 'Classic postures held with mindful breathing for deep alignment.', color: colors.lavender },
  { name: 'Yin Yoga', duration: '90 min', level: 'All Levels', desc: 'Long-held, passive poses targeting deep connective tissues.', color: colors.pink },
  { name: 'Meditation', duration: '45 min', level: 'All Levels', desc: 'Guided meditation and breathwork for inner stillness.', color: colors.sand },
  { name: 'Prenatal', duration: '60 min', level: 'Specialized', desc: 'Gentle practice designed for expecting mothers.', color: colors.sage },
  { name: 'Hot Yoga', duration: '75 min', level: 'Intermediate', desc: 'Heated practice for deeper stretching and detoxification.', color: colors.lavender },
];

const schedule = [
  { time: '6:00 AM', mon: 'Vinyasa', tue: 'Hatha', wed: 'Vinyasa', thu: 'Hot', fri: 'Vinyasa', sat: 'Hatha', sun: '-' },
  { time: '9:00 AM', mon: 'Hatha', tue: 'Yin', wed: 'Prenatal', thu: 'Hatha', fri: 'Yin', sat: 'Vinyasa', sun: 'Yin' },
  { time: '12:00 PM', mon: 'Meditation', tue: 'Meditation', wed: 'Meditation', thu: 'Meditation', fri: 'Meditation', sat: '-', sun: 'Meditation' },
  { time: '5:30 PM', mon: 'Hot', tue: 'Vinyasa', wed: 'Hot', thu: 'Vinyasa', fri: 'Hatha', sat: '-', sun: '-' },
  { time: '7:00 PM', mon: 'Yin', tue: 'Hot', wed: 'Yin', thu: 'Yin', fri: '-', sat: '-', sun: '-' },
];

const pricing = [
  { name: 'Drop-In', price: '$22', period: '/class', features: ['Single class', 'All class types', 'Mat rental included'] },
  { name: 'Monthly', price: '$129', period: '/mo', features: ['Unlimited classes', 'Guest passes (2/mo)', 'Workshop discounts', 'Locker access'] },
  { name: 'Annual', price: '$99', period: '/mo', features: ['Everything in Monthly', 'Free workshops', 'Retail discounts', 'Retreat priority', 'Free mat storage'] },
];

const testimonials = [
  { name: 'Jessica M.', text: 'Serenity completely transformed my relationship with my body and mind. I\'ve never felt more at peace.', rating: 5 },
  { name: 'Tom & Diana K.', text: 'We started as beginners and now can\'t imagine life without our daily practice. The teachers are extraordinary.', rating: 5 },
  { name: 'Rachel S.', text: 'The prenatal classes were a lifeline during my pregnancy. So grateful for this community.', rating: 5 },
];

const retreats = [
  { title: 'Bali Bliss Retreat', date: 'June 15-22, 2024', location: 'Ubud, Bali', desc: '7 days of yoga, meditation, and cultural immersion.' },
  { title: 'Mountain Mindfulness', date: 'Aug 3-7, 2024', location: 'Aspen, Colorado', desc: '5 days of alpine yoga and nature connection.' },
  { title: 'Costa Rica Renewal', date: 'Nov 10-17, 2024', location: 'Nosara, Costa Rica', desc: '7 days of surf, yoga, and tropical healing.' },
];

export default function YogaTemplate() {
  const [form, setForm] = useState({ name: '', email: '', classType: '', message: '' });
  const days = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

  return (
    <div style={{ fontFamily: fonts.body, color: colors.text, background: '#faf9f6' }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', background: `linear-gradient(135deg, ${colors.forest} 0%, #1a2b1a 100%)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 20px', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 40%, ${colors.sage}15 0%, transparent 60%)` }} />
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }} style={{ position: 'relative', zIndex: 1 }}>
          <FiSun size={40} style={{ color: colors.sage, marginBottom: '24px' }} />
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(40px, 7vw, 72px)', color: '#f5f0eb', fontWeight: 700, lineHeight: 1.1, marginBottom: '16px' }}>Serenity Yoga Studio</h1>
          <div style={{ width: '60px', height: '1px', background: colors.sage, margin: '0 auto 20px' }} />
          <p style={{ color: 'rgba(245,240,235,0.6)', fontSize: '20px', fontFamily: fonts.heading, fontStyle: 'italic', maxWidth: '500px', margin: '0 auto 40px' }}>Find Your Inner Peace</p>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 48px', borderRadius: '50px', background: colors.sage, color: colors.forest, fontFamily: fonts.body, fontSize: '14px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', border: 'none', cursor: 'pointer' }}>Book a Class</motion.button>
        </motion.div>
      </section>

      {/* About */}
      <section style={{ padding: '100px 20px', maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span style={{ color: colors.sage, fontSize: '13px', letterSpacing: '4px', textTransform: 'uppercase' }}>Our Philosophy</span>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '38px', color: colors.forest, margin: '16px 0 24px', fontStyle: 'italic' }}>Balance. Breath. Being.</h2>
          <p style={{ color: colors.muted, lineHeight: 2, fontSize: '16px' }}>At Serenity, we believe yoga is more than physical practice — it's a path to wholeness. Our RYT-500 certified instructors guide you through authentic teachings in a warm, welcoming space. Whether you're stepping on the mat for the first time or deepening a lifelong practice, you belong here.</p>
        </motion.div>
      </section>

      {/* Classes */}
      <section style={{ padding: '100px 20px', background: '#fff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.forest, fontStyle: 'italic' }}>Classes</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
            {classes.map((c, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -6 }} style={{ padding: '32px', borderRadius: '16px', background: '#faf9f6', borderLeft: `4px solid ${c.color}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <h3 style={{ fontFamily: fonts.heading, fontSize: '22px', color: colors.forest }}>{c.name}</h3>
                  <span style={{ padding: '4px 12px', borderRadius: '20px', background: `${c.color}30`, color: colors.forest, fontSize: '11px', fontWeight: 600 }}>{c.level}</span>
                </div>
                <p style={{ color: colors.muted, fontSize: '14px', lineHeight: 1.7, marginBottom: '12px' }}>{c.desc}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: colors.muted, fontSize: '13px' }}><FiClock size={12} /> {c.duration}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule */}
      <section style={{ padding: '100px 20px', maxWidth: 1000, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.forest, fontStyle: 'italic' }}>Weekly Schedule</h2>
        </motion.div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
            <thead>
              <tr>{['Time', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => <th key={d} style={{ padding: '12px', fontFamily: fonts.heading, fontSize: '14px', color: colors.forest, fontWeight: 600, borderBottom: `2px solid ${colors.sage}`, textAlign: 'left' }}>{d}</th>)}</tr>
            </thead>
            <tbody>
              {schedule.map((row, i) => (
                <tr key={i}><td style={{ padding: '12px', fontWeight: 600, color: colors.forest, borderBottom: '1px solid #eee' }}>{row.time}</td>{days.map(d => <td key={d} style={{ padding: '12px', color: row[d] === '-' ? '#ccc' : colors.text, borderBottom: '1px solid #eee' }}>{row[d]}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Pricing */}
      <section style={{ padding: '100px 20px', background: colors.forest }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: '#f5f0eb', fontStyle: 'italic' }}>Membership</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
            {pricing.map((p, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ padding: '36px', borderRadius: '16px', background: i === 2 ? colors.sage : 'rgba(255,255,255,0.05)', border: i === 2 ? 'none' : '1px solid rgba(255,255,255,0.1)' }}>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '24px', color: i === 2 ? colors.forest : '#f5f0eb', marginBottom: '8px' }}>{p.name}</h3>
                <div style={{ marginBottom: '24px' }}><span style={{ fontFamily: fonts.heading, fontSize: '40px', fontWeight: 700, color: i === 2 ? colors.forest : colors.sage }}>{p.price}</span><span style={{ color: i === 2 ? `${colors.forest}80` : 'rgba(255,255,255,0.5)', fontSize: '14px' }}>{p.period}</span></div>
                {p.features.map((f, j) => (
                  <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', color: i === 2 ? `${colors.forest}B0` : 'rgba(255,255,255,0.7)', fontSize: '14px' }}><FiCheck size={14} style={{ color: i === 2 ? colors.forest : colors.sage }} /> {f}</div>
                ))}
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ width: '100%', padding: '14px', borderRadius: '50px', background: i === 2 ? colors.forest : colors.sage, color: i === 2 ? colors.sage : colors.forest, fontFamily: fonts.body, fontSize: '14px', fontWeight: 700, border: 'none', cursor: 'pointer', marginTop: '16px' }}>Join Now</motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '100px 20px', maxWidth: 1100, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.forest, fontStyle: 'italic' }}>Student Stories</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {testimonials.map((t, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ padding: '32px', borderRadius: '16px', background: '#fff', borderTop: `3px solid ${colors.sage}` }}>
              <div style={{ display: 'flex', gap: '4px', marginBottom: '12px' }}>{[...Array(t.rating)].map((_, j) => <FiStar key={j} size={14} style={{ color: colors.sage, fill: colors.sage }} />)}</div>
              <p style={{ color: colors.text, lineHeight: 1.8, fontStyle: 'italic', marginBottom: '16px' }}>"{t.text}"</p>
              <div style={{ fontFamily: fonts.heading, fontWeight: 600, color: colors.forest }}>{t.name}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Retreats */}
      <section style={{ padding: '100px 20px', background: colors.sand }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.forest, fontStyle: 'italic' }}>Upcoming Retreats</h2>
          </motion.div>
          {retreats.map((r, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ x: 5 }} style={{ padding: '28px', borderRadius: '16px', background: '#fff', marginBottom: '16px', boxShadow: '0 2px 12px rgba(0,0,0,0.04)', cursor: 'pointer' }}>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '22px', color: colors.forest, marginBottom: '8px' }}>{r.title}</h3>
              <div style={{ display: 'flex', gap: '20px', color: colors.muted, fontSize: '13px', marginBottom: '8px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><FiCalendar size={12} /> {r.date}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><FiMapPin size={12} /> {r.location}</span>
              </div>
              <p style={{ color: colors.muted, fontSize: '14px' }}>{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section style={{ padding: '100px 20px', maxWidth: 600, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.forest, fontStyle: 'italic' }}>Get In Touch</h2>
        </motion.div>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ padding: '14px', borderRadius: '50px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px', paddingLeft: '20px' }} />
          <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ padding: '14px', borderRadius: '50px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px', paddingLeft: '20px' }} />
          <textarea placeholder="Message" rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ padding: '14px 20px', borderRadius: '16px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px', resize: 'vertical' }} />
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ padding: '16px', borderRadius: '50px', background: colors.sage, color: colors.forest, fontFamily: fonts.body, fontSize: '14px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>Send Message</motion.button>
        </motion.div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', marginTop: '32px' }}>
          {[{ icon: <FiMapPin />, text: '123 Serenity Lane' }, { icon: <FiPhone />, text: '(555) 234-5678' }].map((item, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: colors.muted, fontSize: '14px' }}>{item.icon} {item.text}</div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', background: colors.forest, textAlign: 'center' }}>
        <FiSun size={24} style={{ color: colors.sage, marginBottom: '12px' }} />
        <div style={{ fontFamily: fonts.heading, fontSize: '24px', color: '#f5f0eb', fontStyle: 'italic', marginBottom: '12px' }}>Serenity Yoga Studio</div>
        <p style={{ color: 'rgba(245,240,235,0.3)', fontSize: '13px' }}>© 2024 Serenity Yoga Studio. Namaste.</p>
      </footer>
    </div>
  );
}
