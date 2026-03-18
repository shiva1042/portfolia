import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiPhone, FiMail, FiClock, FiStar, FiUsers, FiAward, FiHeart, FiCalendar, FiSend, FiInstagram, FiTwitter, FiFacebook } from 'react-icons/fi';

const colors = { primary: '#5B0E2D', gold: '#C8A951', cream: '#FFF8F0', charcoal: '#2C2C2C', light: '#f9f3eb' };
const fonts = { heading: "'Playfair Display', serif", body: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };

const menuItems = {
  Starters: [
    { name: 'Truffle Bruschetta', desc: 'Toasted sourdough with black truffle cream and microgreens', price: '$18' },
    { name: 'Seared Scallops', desc: 'Pan-seared with cauliflower purée and crispy capers', price: '$24' },
    { name: 'French Onion Soup', desc: 'Classic recipe with Gruyère crouton', price: '$14' },
  ],
  Mains: [
    { name: 'Filet Mignon', desc: 'Prime beef with red wine reduction and seasonal vegetables', price: '$48' },
    { name: 'Pan-Roasted Salmon', desc: 'Atlantic salmon with dill beurre blanc and asparagus', price: '$38' },
    { name: 'Duck Confit', desc: 'Slow-cooked with cherry gastrique and pommes sarladaises', price: '$42' },
  ],
  Desserts: [
    { name: 'Crème Brûlée', desc: 'Madagascar vanilla bean with caramelized sugar', price: '$14' },
    { name: 'Chocolate Fondant', desc: 'Valrhona dark chocolate with raspberry coulis', price: '$16' },
    { name: 'Tarte Tatin', desc: 'Caramelized apple with Calvados cream', price: '$15' },
  ],
};

const testimonials = [
  { name: 'James & Sarah W.', text: 'An unforgettable dining experience. The truffle bruschetta alone is worth the visit.', rating: 5 },
  { name: 'Michelle P.', text: 'Chef Laurent\'s attention to detail is extraordinary. Every dish is a masterpiece.', rating: 5 },
  { name: 'Robert K.', text: 'The ambiance, service, and food create a perfect harmony. Our anniversary was magical.', rating: 5 },
];

export default function RestaurantTemplate() {
  const [activeMenu, setActiveMenu] = useState('Starters');
  const [form, setForm] = useState({ name: '', email: '', date: '', time: '', guests: '2', message: '' });

  return (
    <div style={{ fontFamily: fonts.body, color: colors.charcoal, background: colors.cream }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', background: `linear-gradient(135deg, ${colors.primary} 0%, #3d0a1e 50%, #1a0510 100%)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '60px 20px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 30% 20%, rgba(200,169,81,0.1) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(200,169,81,0.05) 0%, transparent 50%)' }} />
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ color: colors.gold, fontSize: '14px', letterSpacing: '6px', textTransform: 'uppercase', fontFamily: fonts.body, fontWeight: 500, marginBottom: '24px' }}>EST. 1998 · FINE DINING</div>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(48px, 8vw, 96px)', color: colors.cream, fontWeight: 700, lineHeight: 1.1, marginBottom: '16px' }}>La Maison</h1>
          <div style={{ width: '60px', height: '2px', background: colors.gold, margin: '0 auto 24px' }} />
          <p style={{ color: 'rgba(255,248,240,0.7)', fontSize: '18px', maxWidth: '500px', margin: '0 auto 40px', lineHeight: 1.7 }}>Where culinary artistry meets timeless elegance</p>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 48px', borderRadius: '0', background: 'transparent', border: `2px solid ${colors.gold}`, color: colors.gold, fontFamily: fonts.body, fontSize: '14px', fontWeight: 600, letterSpacing: '3px', textTransform: 'uppercase', cursor: 'pointer' }}>Reserve a Table</motion.button>
        </motion.div>
      </section>

      {/* About */}
      <section style={{ padding: '100px 20px', maxWidth: 1100, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '60px', alignItems: 'center' }}>
          <div style={{ height: '500px', borderRadius: '4px', background: `linear-gradient(135deg, ${colors.primary}, #8B3A5E)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: 'rgba(255,255,255,0.3)', fontFamily: fonts.heading, fontSize: '24px' }}>Chef Laurent</span>
          </div>
          <div>
            <span style={{ color: colors.gold, fontSize: '13px', letterSpacing: '4px', textTransform: 'uppercase', fontWeight: 600 }}>Our Story</span>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.primary, margin: '12px 0 24px', lineHeight: 1.2 }}>A Passion for Perfection</h2>
            <p style={{ color: '#666', lineHeight: 1.8, marginBottom: '16px' }}>Chef Laurent Dubois brings over 25 years of culinary mastery from the finest kitchens of Paris, Lyon, and New York. Every dish at La Maison tells a story of tradition, innovation, and the finest seasonal ingredients.</p>
            <p style={{ color: '#666', lineHeight: 1.8, marginBottom: '32px' }}>Our philosophy is simple: source the best, respect the ingredient, and create moments of pure joy at every table.</p>
            <div style={{ display: 'flex', gap: '40px' }}>
              {[{ num: '25+', label: 'Years' }, { num: '3', label: 'Michelin Stars' }, { num: '50K+', label: 'Guests Served' }].map((s, i) => (
                <div key={i}><div style={{ fontFamily: fonts.heading, fontSize: '32px', color: colors.gold, fontWeight: 700 }}>{s.num}</div><div style={{ fontSize: '13px', color: '#999' }}>{s.label}</div></div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Menu */}
      <section style={{ padding: '100px 20px', background: colors.primary }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span style={{ color: colors.gold, fontSize: '13px', letterSpacing: '4px', textTransform: 'uppercase' }}>Culinary Excellence</span>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.cream, margin: '12px 0' }}>Our Menu</h2>
            <div style={{ width: '60px', height: '2px', background: colors.gold, margin: '0 auto' }} />
          </motion.div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '48px' }}>
            {Object.keys(menuItems).map(cat => (
              <motion.button key={cat} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setActiveMenu(cat)} style={{ padding: '10px 28px', border: `1px solid ${colors.gold}`, background: activeMenu === cat ? colors.gold : 'transparent', color: activeMenu === cat ? colors.primary : colors.gold, fontFamily: fonts.body, fontSize: '13px', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase', cursor: 'pointer' }}>{cat}</motion.button>
            ))}
          </div>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            {menuItems[activeMenu].map((item, i) => (
              <motion.div key={i} variants={fadeUp} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '28px 0', borderBottom: '1px solid rgba(200,169,81,0.2)' }}>
                <div><h3 style={{ fontFamily: fonts.heading, fontSize: '22px', color: colors.cream, marginBottom: '6px' }}>{item.name}</h3><p style={{ color: 'rgba(255,248,240,0.5)', fontSize: '14px' }}>{item.desc}</p></div>
                <span style={{ fontFamily: fonts.heading, fontSize: '22px', color: colors.gold, fontWeight: 700, whiteSpace: 'nowrap', marginLeft: '24px' }}>{item.price}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section style={{ padding: '100px 20px', maxWidth: 1200, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span style={{ color: colors.gold, fontSize: '13px', letterSpacing: '4px', textTransform: 'uppercase' }}>Visual Feast</span>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.primary, margin: '12px 0' }}>Gallery</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          {['Truffle Risotto', 'Wine Cellar', 'Dining Room', 'Dessert Art', 'Kitchen', 'Garden Terrace'].map((label, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ scale: 1.03 }} style={{ height: i === 0 || i === 5 ? '350px' : '250px', borderRadius: '4px', background: `linear-gradient(${135 + i * 20}deg, ${colors.primary}, ${colors.gold}40)`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <span style={{ color: 'rgba(255,255,255,0.4)', fontFamily: fonts.heading, fontSize: '16px' }}>{label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '100px 20px', background: colors.light }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span style={{ color: colors.gold, fontSize: '13px', letterSpacing: '4px', textTransform: 'uppercase' }}>Guest Reviews</span>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.primary, margin: '12px 0' }}>What Our Guests Say</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            {testimonials.map((t, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -8 }} style={{ background: '#fff', padding: '40px', borderRadius: '4px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)', borderTop: `3px solid ${colors.gold}` }}>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>{[...Array(t.rating)].map((_, j) => <FiStar key={j} size={16} style={{ color: colors.gold, fill: colors.gold }} />)}</div>
                <p style={{ color: '#555', lineHeight: 1.8, fontStyle: 'italic', marginBottom: '20px' }}>"{t.text}"</p>
                <div style={{ fontFamily: fonts.heading, color: colors.primary, fontWeight: 600 }}>{t.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reservation */}
      <section style={{ padding: '100px 20px', background: colors.primary }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span style={{ color: colors.gold, fontSize: '13px', letterSpacing: '4px', textTransform: 'uppercase' }}>Book Your Table</span>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.cream, margin: '12px 0' }}>Reservation</h2>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            {[{ key: 'name', ph: 'Your Name', type: 'text' }, { key: 'email', ph: 'Email Address', type: 'email' }, { key: 'date', ph: 'Date', type: 'date' }, { key: 'time', ph: 'Time', type: 'time' }].map(f => (
              <input key={f.key} type={f.type} placeholder={f.ph} value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} style={{ padding: '16px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(200,169,81,0.3)', color: colors.cream, fontFamily: fonts.body, fontSize: '14px' }} />
            ))}
            <select value={form.guests} onChange={e => setForm({ ...form, guests: e.target.value })} style={{ padding: '16px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(200,169,81,0.3)', color: colors.cream, fontFamily: fonts.body, fontSize: '14px', gridColumn: 'span 2' }}>
              {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>)}
            </select>
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ gridColumn: 'span 2', padding: '18px', background: colors.gold, color: colors.primary, fontFamily: fonts.body, fontSize: '14px', fontWeight: 700, letterSpacing: '3px', textTransform: 'uppercase', border: 'none', cursor: 'pointer' }}>Reserve Now</motion.button>
          </motion.div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '48px', marginTop: '60px' }}>
            {[{ icon: <FiMapPin />, text: '42 Rue de Rivoli, Paris' }, { icon: <FiPhone />, text: '+33 1 42 60 82 00' }, { icon: <FiClock />, text: 'Tue-Sun, 6PM-11PM' }].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'rgba(255,248,240,0.6)', fontSize: '14px' }}>{item.icon} {item.text}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', background: '#1a0510', textAlign: 'center' }}>
        <div style={{ fontFamily: fonts.heading, fontSize: '28px', color: colors.gold, marginBottom: '16px' }}>La Maison</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '16px' }}>
          {[FiInstagram, FiFacebook, FiTwitter].map((Icon, i) => <Icon key={i} size={18} style={{ color: 'rgba(255,248,240,0.4)', cursor: 'pointer' }} />)}
        </div>
        <p style={{ color: 'rgba(255,248,240,0.3)', fontSize: '13px' }}>© 2024 La Maison. All rights reserved.</p>
      </footer>
    </div>
  );
}
