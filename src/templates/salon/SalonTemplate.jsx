import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiScissors, FiStar, FiClock, FiMapPin, FiPhone, FiMail, FiCalendar, FiInstagram, FiSend } from 'react-icons/fi';

const colors = { black: '#111111', gold: '#C6A94D', cream: '#F5EFE0', brown: '#8B6914', darkGray: '#2A2A2A', muted: '#888' };
const fonts = { heading: "'Oswald', sans-serif", body: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

const services = [
  { name: 'Classic Haircut', price: '$35', duration: '45 min' },
  { name: 'Beard Trim & Shape', price: '$20', duration: '30 min' },
  { name: 'Hot Towel Shave', price: '$30', duration: '40 min' },
  { name: 'Hair Coloring', price: '$65+', duration: '90 min' },
  { name: 'Kids Cut (Under 12)', price: '$22', duration: '30 min' },
  { name: 'Full Service (Cut + Shave)', price: '$55', duration: '75 min' },
  { name: 'Hair & Scalp Treatment', price: '$40', duration: '45 min' },
  { name: 'Wedding/Event Styling', price: '$85', duration: '60 min' },
];

const barbers = [
  { name: 'Marcus Cole', specialty: 'Classic Cuts & Fades', years: '15 years', initials: 'MC' },
  { name: 'Tony Romano', specialty: 'Hot Shaves & Beards', years: '12 years', initials: 'TR' },
  { name: 'James Park', specialty: 'Modern Styles', years: '8 years', initials: 'JP' },
];

const testimonials = [
  { name: 'David L.', text: 'Best barbershop in town. Marcus gives the most consistent fade I\'ve ever had. Won\'t go anywhere else.', rating: 5 },
  { name: 'Chris M.', text: 'The hot towel shave experience is incredible. It\'s like stepping back in time to a golden era.', rating: 5 },
  { name: 'Ryan T.', text: 'Professional, clean, and the guys actually listen to what you want. A gentleman\'s experience.', rating: 5 },
];

const gallery = ['Classic Fade', 'Pompadour', 'Beard Trim', 'Hot Shave', 'Textured Crop', 'Buzz Cut'];

export default function SalonTemplate() {
  const [form, setForm] = useState({ name: '', phone: '', service: '', barber: '', date: '', time: '' });

  return (
    <div style={{ fontFamily: fonts.body, color: '#ddd', background: colors.black }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', background: `linear-gradient(180deg, ${colors.black} 0%, ${colors.darkGray} 100%)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 20px', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 40%, ${colors.gold}08 0%, transparent 60%)` }} />
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={{ position: 'relative', zIndex: 1 }}>
          <FiScissors size={40} style={{ color: colors.gold, marginBottom: '20px', transform: 'rotate(-45deg)' }} />
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(44px, 9vw, 100px)', color: colors.cream, fontWeight: 700, lineHeight: 1, letterSpacing: '4px', textTransform: 'uppercase', marginBottom: '12px' }}>The Gentleman's<br/>Cut</h1>
          <div style={{ width: '60px', height: '2px', background: colors.gold, margin: '0 auto 20px' }} />
          <p style={{ color: colors.gold, fontSize: '14px', letterSpacing: '6px', textTransform: 'uppercase', marginBottom: '40px' }}>Where Style Meets Precision</p>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 48px', background: colors.gold, color: colors.black, fontFamily: fonts.heading, fontSize: '14px', fontWeight: 600, letterSpacing: '3px', textTransform: 'uppercase', border: 'none', cursor: 'pointer' }}>Book Now</motion.button>
        </motion.div>
      </section>

      {/* About */}
      <section style={{ padding: '100px 20px', maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span style={{ color: colors.gold, fontSize: '12px', letterSpacing: '4px', textTransform: 'uppercase' }}>Est. 2010</span>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.cream, margin: '16px 0 24px', letterSpacing: '2px', textTransform: 'uppercase' }}>Our Craft</h2>
          <p style={{ color: colors.muted, lineHeight: 1.9, fontSize: '15px' }}>At The Gentleman's Cut, we believe a great haircut is an art form. Our master barbers combine traditional techniques with modern style to deliver precision cuts in a premium atmosphere. Sit back, relax, and enjoy the experience.</p>
        </motion.div>
      </section>

      {/* Services */}
      <section style={{ padding: '100px 20px', background: colors.darkGray }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.cream, letterSpacing: '2px', textTransform: 'uppercase' }}>Services & Pricing</h2>
          </motion.div>
          {services.map((s, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 0', borderBottom: `1px solid ${colors.gold}15` }}>
              <div>
                <div style={{ fontFamily: fonts.heading, fontSize: '18px', color: colors.cream, letterSpacing: '1px', textTransform: 'uppercase' }}>{s.name}</div>
                <div style={{ color: colors.muted, fontSize: '12px', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}><FiClock size={10} /> {s.duration}</div>
              </div>
              <span style={{ fontFamily: fonts.heading, fontSize: '22px', color: colors.gold, fontWeight: 600 }}>{s.price}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Barbers */}
      <section style={{ padding: '100px 20px', maxWidth: 1000, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.cream, letterSpacing: '2px', textTransform: 'uppercase' }}>Our Barbers</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '32px' }}>
          {barbers.map((b, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center' }}>
              <div style={{ width: '100px', height: '100px', borderRadius: '50%', border: `2px solid ${colors.gold}`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontFamily: fonts.heading, fontSize: '28px', color: colors.gold }}>{b.initials}</div>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '22px', color: colors.cream, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '4px' }}>{b.name}</h3>
              <div style={{ color: colors.gold, fontSize: '13px', fontWeight: 500, marginBottom: '4px' }}>{b.specialty}</div>
              <div style={{ color: colors.muted, fontSize: '12px' }}>{b.years}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section style={{ padding: '100px 20px', background: colors.darkGray }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.cream, letterSpacing: '2px', textTransform: 'uppercase' }}>Our Work</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
            {gallery.map((label, i) => (
              <motion.div key={i} whileHover={{ scale: 1.03 }} style={{ height: i % 2 === 0 ? '280px' : '220px', background: `linear-gradient(${135 + i * 25}deg, ${colors.gold}30, ${colors.darkGray})`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <span style={{ color: 'rgba(255,255,255,0.25)', fontFamily: fonts.heading, fontSize: '14px', letterSpacing: '2px', textTransform: 'uppercase' }}>{label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '100px 20px', maxWidth: 1100, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.cream, letterSpacing: '2px', textTransform: 'uppercase' }}>Reviews</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {testimonials.map((t, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ padding: '32px', background: `${colors.darkGray}`, borderTop: `3px solid ${colors.gold}` }}>
              <div style={{ display: 'flex', gap: '4px', marginBottom: '12px' }}>{[...Array(t.rating)].map((_, j) => <FiStar key={j} size={14} style={{ color: colors.gold, fill: colors.gold }} />)}</div>
              <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, fontStyle: 'italic', marginBottom: '16px' }}>"{t.text}"</p>
              <div style={{ fontFamily: fonts.heading, color: colors.cream, letterSpacing: '1px', textTransform: 'uppercase' }}>{t.name}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Booking */}
      <section style={{ padding: '100px 20px', background: colors.darkGray }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.cream, letterSpacing: '2px', textTransform: 'uppercase' }}>Book Appointment</h2>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <input placeholder="Your Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', border: `1px solid ${colors.gold}30`, color: colors.cream, fontFamily: fonts.body, fontSize: '14px' }} />
            <input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', border: `1px solid ${colors.gold}30`, color: colors.cream, fontFamily: fonts.body, fontSize: '14px' }} />
            <select value={form.service} onChange={e => setForm({ ...form, service: e.target.value })} style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', border: `1px solid ${colors.gold}30`, color: form.service ? colors.cream : colors.muted, fontFamily: fonts.body, fontSize: '14px' }}>
              <option value="">Select Service</option>
              {services.map(s => <option key={s.name} value={s.name}>{s.name} - {s.price}</option>)}
            </select>
            <select value={form.barber} onChange={e => setForm({ ...form, barber: e.target.value })} style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', border: `1px solid ${colors.gold}30`, color: form.barber ? colors.cream : colors.muted, fontFamily: fonts.body, fontSize: '14px' }}>
              <option value="">Preferred Barber</option>
              {barbers.map(b => <option key={b.name} value={b.name}>{b.name}</option>)}
            </select>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', border: `1px solid ${colors.gold}30`, color: colors.cream, fontFamily: fonts.body, fontSize: '14px' }} />
              <input type="time" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', border: `1px solid ${colors.gold}30`, color: colors.cream, fontFamily: fonts.body, fontSize: '14px' }} />
            </div>
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ padding: '18px', background: colors.gold, color: colors.black, fontFamily: fonts.heading, fontSize: '14px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', border: 'none', cursor: 'pointer' }}>Book Appointment</motion.button>
          </motion.div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', marginTop: '40px' }}>
            {[{ icon: <FiMapPin />, text: '456 Main Street' }, { icon: <FiPhone />, text: '(555) 876-5432' }, { icon: <FiClock />, text: 'Tue-Sat 9AM-7PM' }].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: colors.muted, fontSize: '13px' }}>{item.icon} {item.text}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', background: colors.black, textAlign: 'center', borderTop: `1px solid ${colors.gold}15` }}>
        <FiScissors size={20} style={{ color: colors.gold, marginBottom: '12px', transform: 'rotate(-45deg)' }} />
        <div style={{ fontFamily: fonts.heading, fontSize: '22px', color: colors.cream, letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '12px' }}>The Gentleman's Cut</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '12px' }}><FiInstagram size={16} style={{ color: colors.muted, cursor: 'pointer' }} /></div>
        <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '12px' }}>© 2024 The Gentleman's Cut. All rights reserved.</p>
      </footer>
    </div>
  );
}
