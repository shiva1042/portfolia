import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiTruck, FiShield, FiTool, FiDollarSign, FiStar, FiMapPin, FiPhone, FiClock, FiCalendar, FiCheck, FiSend } from 'react-icons/fi';

const colors = { red: '#C41E3A', dark: '#0D0D0D', silver: '#C0C0C0', carbon: '#1C1C1C', white: '#FFFFFF', muted: '#888' };
const fonts = { heading: "'Montserrat', sans-serif", body: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

const vehicles = [
  { name: '2024 BMW M4', price: '$74,900', mileage: '1,200 mi', fuel: 'Gasoline', gradient: `linear-gradient(135deg, ${colors.red}, ${colors.dark})` },
  { name: '2024 Mercedes AMG GT', price: '$89,500', mileage: '800 mi', fuel: 'Gasoline', gradient: `linear-gradient(135deg, ${colors.carbon}, ${colors.silver})` },
  { name: '2023 Audi RS e-tron GT', price: '$107,000', mileage: '5,400 mi', fuel: 'Electric', gradient: `linear-gradient(135deg, ${colors.dark}, ${colors.red})` },
  { name: '2024 Porsche 911', price: '$115,000', mileage: '600 mi', fuel: 'Gasoline', gradient: `linear-gradient(135deg, ${colors.silver}80, ${colors.dark})` },
  { name: '2023 Tesla Model S Plaid', price: '$88,000', mileage: '12,000 mi', fuel: 'Electric', gradient: `linear-gradient(135deg, ${colors.red}80, ${colors.carbon})` },
  { name: '2024 Range Rover Sport', price: '$92,500', mileage: '3,200 mi', fuel: 'Hybrid', gradient: `linear-gradient(135deg, ${colors.carbon}, ${colors.silver}60)` },
];

const servicesData = [
  { icon: <FiTruck />, title: 'Sales', desc: 'Browse our curated collection of premium vehicles.' },
  { icon: <FiDollarSign />, title: 'Financing', desc: 'Competitive rates and flexible payment plans.' },
  { icon: <FiShield />, title: 'Trade-In', desc: 'Get top value for your current vehicle.' },
  { icon: <FiTool />, title: 'Service Center', desc: 'Factory-certified technicians and genuine parts.' },
];

const brands = ['BMW', 'MERCEDES', 'AUDI', 'PORSCHE', 'TESLA', 'RANGE ROVER', 'MASERATI', 'LEXUS'];

const testimonials = [
  { name: 'Mark J.', text: 'Found my dream car here. The team made financing easy and transparent. Couldn\'t be happier.', rating: 5, car: '2024 BMW M4' },
  { name: 'Sarah & Tom', text: 'Professional dealership experience from start to finish. No pressure, just great service.', rating: 5, car: '2024 Range Rover' },
  { name: 'David R.', text: 'The service center is top-notch. They treat your car like it\'s their own. Highly recommend.', rating: 5, car: 'Service Customer' },
];

export default function AutomotiveTemplate() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', vehicle: '', date: '', message: '' });

  return (
    <div style={{ fontFamily: fonts.body, color: colors.silver, background: colors.dark }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', background: `linear-gradient(180deg, ${colors.dark} 0%, ${colors.carbon} 100%)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 20px', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 60%, ${colors.red}10 0%, transparent 60%)` }} />
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ color: colors.red, fontSize: '14px', letterSpacing: '6px', textTransform: 'uppercase', fontWeight: 600, marginBottom: '24px' }}>Premium Automotive</div>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(48px, 9vw, 100px)', color: colors.white, fontWeight: 900, lineHeight: 1, letterSpacing: '-2px', marginBottom: '16px' }}>Apex Motors</h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '20px', marginBottom: '40px' }}>Drive Your Dreams</p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <motion.button whileHover={{ scale: 1.05, boxShadow: `0 0 30px ${colors.red}40` }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 40px', background: colors.red, color: '#fff', fontFamily: fonts.heading, fontSize: '13px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', border: 'none', cursor: 'pointer' }}>View Inventory</motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 40px', background: 'transparent', border: `2px solid ${colors.silver}40`, color: colors.silver, fontFamily: fonts.heading, fontSize: '13px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', cursor: 'pointer' }}>Book Test Drive</motion.button>
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <section style={{ padding: '60px 20px', background: colors.red }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', textAlign: 'center' }}>
          {[{ num: '5,000+', label: 'Cars Sold' }, { num: '15K+', label: 'Happy Customers' }, { num: '25+', label: 'Years in Business' }, { num: '12', label: 'Awards Won' }].map((s, i) => (
            <div key={i}><div style={{ fontFamily: fonts.heading, fontSize: '36px', fontWeight: 900, color: '#fff' }}>{s.num}</div><div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>{s.label}</div></div>
          ))}
        </div>
      </section>

      {/* Vehicles */}
      <section style={{ padding: '100px 20px', maxWidth: 1200, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: '#fff' }}>Featured Vehicles</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '24px' }}>
          {vehicles.map((v, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -8, boxShadow: `0 0 30px ${colors.red}15` }} style={{ borderRadius: '8px', overflow: 'hidden', background: colors.carbon, border: '1px solid rgba(255,255,255,0.06)', cursor: 'pointer' }}>
              <div style={{ height: '220px', background: v.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                <FiTruck size={40} style={{ color: 'rgba(255,255,255,0.1)' }} />
                <div style={{ position: 'absolute', top: '16px', right: '16px', padding: '6px 14px', borderRadius: '4px', background: colors.red, color: '#fff', fontSize: '14px', fontWeight: 700, fontFamily: fonts.heading }}>{v.price}</div>
                <div style={{ position: 'absolute', bottom: '16px', left: '16px', padding: '4px 10px', borderRadius: '4px', background: v.fuel === 'Electric' ? '#00aa55' : v.fuel === 'Hybrid' ? '#0088cc' : 'rgba(255,255,255,0.15)', color: '#fff', fontSize: '11px', fontWeight: 600 }}>{v.fuel}</div>
              </div>
              <div style={{ padding: '20px' }}>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '18px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>{v.name}</h3>
                <div style={{ color: colors.muted, fontSize: '13px' }}>{v.mileage}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section style={{ padding: '100px 20px', background: colors.carbon }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: '#fff' }}>Services</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '24px' }}>
            {servicesData.map((s, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ borderColor: colors.red }} style={{ padding: '32px', borderRadius: '8px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', textAlign: 'center', transition: 'border-color 0.3s' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '8px', background: `${colors.red}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: colors.red, fontSize: '24px', margin: '0 auto 16px' }}>{s.icon}</div>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '18px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>{s.title}</h3>
                <p style={{ color: colors.muted, fontSize: '14px', lineHeight: 1.7 }}>{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands */}
      <section style={{ padding: '60px 20px', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', textAlign: 'center' }}>
          <span style={{ fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)' }}>Brands We Carry</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '32px', marginTop: '24px' }}>
            {brands.map((b, i) => <span key={i} style={{ fontFamily: fonts.heading, fontSize: '16px', fontWeight: 700, color: 'rgba(255,255,255,0.12)', letterSpacing: '3px' }}>{b}</span>)}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '100px 20px', maxWidth: 1100, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: '#fff' }}>Customer Reviews</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {testimonials.map((t, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ padding: '32px', background: colors.carbon, borderLeft: `3px solid ${colors.red}` }}>
              <div style={{ display: 'flex', gap: '4px', marginBottom: '12px' }}>{[...Array(t.rating)].map((_, j) => <FiStar key={j} size={14} style={{ color: colors.red, fill: colors.red }} />)}</div>
              <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, fontStyle: 'italic', marginBottom: '16px' }}>"{t.text}"</p>
              <div style={{ color: '#fff', fontWeight: 600, fontSize: '14px' }}>{t.name}</div>
              <div style={{ color: colors.red, fontSize: '12px' }}>{t.car}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section style={{ padding: '100px 20px', background: colors.carbon }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: '#fff' }}>Book a Test Drive</h2>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <input placeholder="Full Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontFamily: fonts.body, fontSize: '14px' }} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
              <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontFamily: fonts.body, fontSize: '14px' }} />
              <input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontFamily: fonts.body, fontSize: '14px' }} />
            </div>
            <select value={form.vehicle} onChange={e => setForm({ ...form, vehicle: e.target.value })} style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: form.vehicle ? '#fff' : colors.muted, fontFamily: fonts.body, fontSize: '14px' }}>
              <option value="">Interested Vehicle</option>
              {vehicles.map(v => <option key={v.name} value={v.name}>{v.name}</option>)}
            </select>
            <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} style={{ padding: '16px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontFamily: fonts.body, fontSize: '14px' }} />
            <motion.button whileHover={{ scale: 1.02, boxShadow: `0 0 30px ${colors.red}30` }} whileTap={{ scale: 0.98 }} style={{ padding: '18px', background: colors.red, color: '#fff', fontFamily: fonts.heading, fontSize: '14px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', border: 'none', cursor: 'pointer' }}>Schedule Test Drive</motion.button>
          </motion.div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', marginTop: '40px' }}>
            {[{ icon: <FiMapPin />, text: '1000 Auto Row Blvd' }, { icon: <FiPhone />, text: '(555) 432-1000' }, { icon: <FiClock />, text: 'Mon-Sat 9AM-8PM' }].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: colors.muted, fontSize: '13px' }}>{item.icon} {item.text}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', background: colors.dark, textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ fontFamily: fonts.heading, fontSize: '24px', fontWeight: 900, color: '#fff', marginBottom: '8px' }}>APEX MOTORS</div>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '13px' }}>© 2024 Apex Motors. All rights reserved.</p>
      </footer>
    </div>
  );
}
