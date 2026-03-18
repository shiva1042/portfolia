import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiHome, FiMapPin, FiPhone, FiMail, FiStar, FiAward, FiUsers, FiTrendingUp, FiSearch, FiHeart, FiMaximize, FiDroplet, FiSend, FiInstagram, FiLinkedin, FiFacebook } from 'react-icons/fi';

const colors = { navy: '#0A1628', gold: '#D4A853', white: '#FFFFFF', lightGray: '#F5F7FA', text: '#333', muted: '#888' };
const fonts = { heading: "'Montserrat', sans-serif", body: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

const listings = [
  { title: 'Modern Lakeview Villa', price: '$2,450,000', beds: 5, baths: 4, sqft: '4,200', location: 'Beverly Hills, CA', gradient: 'linear-gradient(135deg, #0A1628, #1a3a5c)' },
  { title: 'Downtown Penthouse', price: '$1,850,000', beds: 3, baths: 3, sqft: '2,800', location: 'Manhattan, NY', gradient: 'linear-gradient(135deg, #1a3a5c, #D4A853)' },
  { title: 'Coastal Beach House', price: '$3,200,000', beds: 6, baths: 5, sqft: '5,100', location: 'Malibu, CA', gradient: 'linear-gradient(135deg, #2c5f8a, #0A1628)' },
  { title: 'Mountain Retreat', price: '$1,200,000', beds: 4, baths: 3, sqft: '3,500', location: 'Aspen, CO', gradient: 'linear-gradient(135deg, #3d6b4f, #0A1628)' },
  { title: 'Urban Luxury Loft', price: '$980,000', beds: 2, baths: 2, sqft: '1,800', location: 'San Francisco, CA', gradient: 'linear-gradient(135deg, #0A1628, #4a3070)' },
  { title: 'Mediterranean Estate', price: '$4,500,000', beds: 7, baths: 6, sqft: '7,200', location: 'Palm Beach, FL', gradient: 'linear-gradient(135deg, #8B6914, #0A1628)' },
];

const services = [
  { icon: <FiHome />, title: 'Buy', desc: 'Find your perfect home from our curated selection of premium properties.' },
  { icon: <FiTrendingUp />, title: 'Sell', desc: 'Get top dollar for your property with our proven marketing strategies.' },
  { icon: <FiSearch />, title: 'Rent', desc: 'Discover luxury rentals in the most desirable neighborhoods.' },
  { icon: <FiAward />, title: 'Invest', desc: 'Build wealth through strategic real estate investment opportunities.' },
];

const testimonials = [
  { name: 'Michael & Lisa Thompson', text: 'Sarah found us our dream home in under two weeks. Her knowledge of the market is unparalleled.', rating: 5 },
  { name: 'David Chen', text: 'Sold our property 15% above asking price. Sarah\'s negotiation skills are exceptional.', rating: 5 },
  { name: 'Amanda Rodriguez', text: 'The most professional and dedicated agent we\'ve ever worked with. Highly recommend!', rating: 5 },
];

export default function RealEstateTemplate() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', type: 'buy', message: '' });

  return (
    <div style={{ fontFamily: fonts.body, color: colors.text, background: colors.white }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', background: `linear-gradient(135deg, ${colors.navy} 0%, #162d50 100%)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 20px', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 30%, rgba(212,168,83,0.1) 0%, transparent 60%)' }} />
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ color: colors.gold, fontSize: '14px', letterSpacing: '4px', textTransform: 'uppercase', fontWeight: 600, marginBottom: '24px' }}>Premium Real Estate</div>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(40px, 7vw, 72px)', color: colors.white, fontWeight: 800, lineHeight: 1.1, marginBottom: '12px' }}>Sarah Mitchell</h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '20px', maxWidth: '500px', margin: '0 auto 40px', lineHeight: 1.6 }}>Your Dream Home Awaits</p>
          <motion.button whileHover={{ scale: 1.05, boxShadow: '0 10px 40px rgba(212,168,83,0.3)' }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 48px', borderRadius: '8px', background: colors.gold, color: colors.navy, fontFamily: fonts.body, fontSize: '15px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>View Properties</motion.button>
        </motion.div>
      </section>

      {/* About */}
      <section style={{ padding: '100px 20px', maxWidth: 1100, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '60px', alignItems: 'center' }}>
          <div>
            <span style={{ color: colors.gold, fontSize: '13px', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: 600 }}>About Me</span>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '38px', fontWeight: 800, color: colors.navy, margin: '12px 0 24px' }}>Luxury Real Estate Expert</h2>
            <p style={{ color: colors.muted, lineHeight: 1.8, marginBottom: '16px' }}>With 15+ years in luxury real estate, I've helped hundreds of families find their perfect home. Specializing in waterfront properties, historic estates, and modern architectural masterpieces across the country's most coveted neighborhoods.</p>
            <p style={{ color: colors.muted, lineHeight: 1.8, marginBottom: '32px' }}>My approach combines deep market knowledge with personalized service to ensure every client achieves their real estate goals.</p>
            <div style={{ display: 'flex', gap: '40px' }}>
              {[{ num: '500+', label: 'Properties Sold' }, { num: '$2B+', label: 'Total Volume' }, { num: '15+', label: 'Years Experience' }].map((s, i) => (
                <div key={i}><div style={{ fontFamily: fonts.heading, fontSize: '28px', color: colors.gold, fontWeight: 800 }}>{s.num}</div><div style={{ fontSize: '12px', color: colors.muted }}>{s.label}</div></div>
              ))}
            </div>
          </div>
          <div style={{ height: '450px', borderRadius: '12px', background: `linear-gradient(135deg, ${colors.navy}, ${colors.gold}40)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: 'rgba(255,255,255,0.3)', fontFamily: fonts.heading, fontSize: '20px' }}>Sarah Mitchell</span>
          </div>
        </motion.div>
      </section>

      {/* Listings */}
      <section style={{ padding: '100px 20px', background: colors.lightGray }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span style={{ color: colors.gold, fontSize: '13px', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: 600 }}>Portfolio</span>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.navy, margin: '12px 0' }}>Featured Listings</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '24px' }}>
            {listings.map((listing, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -8, boxShadow: '0 20px 60px rgba(0,0,0,0.12)' }} style={{ borderRadius: '12px', overflow: 'hidden', background: '#fff', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', cursor: 'pointer' }}>
                <div style={{ height: '220px', background: listing.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                  <FiHome size={40} style={{ color: 'rgba(255,255,255,0.2)' }} />
                  <div style={{ position: 'absolute', top: '16px', right: '16px', background: colors.gold, color: colors.navy, padding: '6px 14px', borderRadius: '6px', fontSize: '14px', fontWeight: 700 }}>{listing.price}</div>
                </div>
                <div style={{ padding: '24px' }}>
                  <h3 style={{ fontFamily: fonts.heading, fontSize: '18px', fontWeight: 700, color: colors.navy, marginBottom: '8px' }}>{listing.title}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: colors.muted, fontSize: '13px', marginBottom: '16px' }}><FiMapPin size={14} /> {listing.location}</div>
                  <div style={{ display: 'flex', gap: '20px', color: colors.muted, fontSize: '13px' }}>
                    <span>{listing.beds} Beds</span><span>{listing.baths} Baths</span><span>{listing.sqft} sqft</span>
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
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.navy }}>Services</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '24px' }}>
          {services.map((s, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -8 }} style={{ padding: '36px', borderRadius: '12px', background: '#fff', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', textAlign: 'center', border: `1px solid ${colors.lightGray}` }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '12px', background: `${colors.gold}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: colors.gold, fontSize: '24px', margin: '0 auto 20px' }}>{s.icon}</div>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '20px', fontWeight: 700, color: colors.navy, marginBottom: '10px' }}>{s.title}</h3>
              <p style={{ color: colors.muted, fontSize: '14px', lineHeight: 1.7 }}>{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '100px 20px', background: colors.navy }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: '#fff' }}>Client Testimonials</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {testimonials.map((t, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ padding: '36px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>{[...Array(t.rating)].map((_, j) => <FiStar key={j} size={14} style={{ color: colors.gold, fill: colors.gold }} />)}</div>
                <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, fontStyle: 'italic', marginBottom: '20px' }}>"{t.text}"</p>
                <div style={{ color: colors.gold, fontWeight: 600 }}>{t.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section style={{ padding: '100px 20px', maxWidth: 700, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.navy }}>Contact Me</h2>
          <p style={{ color: colors.muted, fontSize: '16px', marginTop: '12px' }}>Ready to find your dream home? Let's talk.</p>
        </motion.div>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ padding: '16px', borderRadius: '8px', border: '1px solid #e0e0e0', fontFamily: fonts.body, fontSize: '14px' }} />
            <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ padding: '16px', borderRadius: '8px', border: '1px solid #e0e0e0', fontFamily: fonts.body, fontSize: '14px' }} />
          </div>
          <input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} style={{ padding: '16px', borderRadius: '8px', border: '1px solid #e0e0e0', fontFamily: fonts.body, fontSize: '14px' }} />
          <textarea placeholder="Tell me about your dream property..." rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ padding: '16px', borderRadius: '8px', border: '1px solid #e0e0e0', fontFamily: fonts.body, fontSize: '14px', resize: 'vertical' }} />
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ padding: '16px', borderRadius: '8px', background: colors.gold, color: colors.navy, fontFamily: fonts.body, fontSize: '15px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>Send Inquiry</motion.button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', background: colors.navy, textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div style={{ fontFamily: fonts.heading, fontSize: '24px', fontWeight: 800, color: colors.gold, marginBottom: '16px' }}>Sarah Mitchell Realty</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '16px' }}>{[FiInstagram, FiLinkedin, FiFacebook].map((Icon, i) => <Icon key={i} size={18} style={{ color: 'rgba(255,255,255,0.4)', cursor: 'pointer' }} />)}</div>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '13px' }}>© 2024 Sarah Mitchell Realty. All rights reserved.</p>
      </footer>
    </div>
  );
}
