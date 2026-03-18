import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSun, FiDroplet, FiFeather, FiCalendar, FiMapPin, FiPhone, FiMail, FiStar, FiTruck, FiPackage, FiSend, FiInstagram, FiFacebook } from 'react-icons/fi';

const colors = { green: '#4A7C59', gold: '#DAA520', brown: '#5C4033', cream: '#FFF8E7', sky: '#87CEEB', text: '#444', muted: '#888' };
const fonts = { heading: "'Playfair Display', serif", body: "'Lora', serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

const products = [
  { name: 'Organic Vegetables', desc: 'Seasonal heirloom varieties grown without pesticides.', icon: '🥬', color: colors.green },
  { name: 'Free-Range Eggs', desc: 'From our happy pasture-raised heritage chickens.', icon: '🥚', color: colors.gold },
  { name: 'Raw Honey', desc: 'Wildflower honey from our on-farm apiaries.', icon: '🍯', color: colors.brown },
  { name: 'Fresh Herbs', desc: 'Basil, rosemary, thyme, and seasonal herbs.', icon: '🌿', color: colors.green },
  { name: 'Artisan Dairy', desc: 'Small-batch cheese, butter, and fresh milk.', icon: '🧀', color: colors.gold },
  { name: 'Seasonal Fruits', desc: 'Tree-ripened apples, berries, and stone fruits.', icon: '🍎', color: colors.brown },
];

const process = [
  { num: '01', title: 'Plant', desc: 'We start with heirloom seeds and healthy, living soil.', icon: '🌱' },
  { num: '02', title: 'Grow', desc: 'Nature does its work with our organic, sustainable practices.', icon: '☀️' },
  { num: '03', title: 'Harvest', desc: 'Hand-picked at peak ripeness for maximum flavor.', icon: '🌾' },
  { num: '04', title: 'Deliver', desc: 'Farm-fresh to your door within 24 hours of harvest.', icon: '🚜' },
];

const csaPlans = [
  { name: 'Weekly Box', price: '$45/week', items: ['8-10 seasonal vegetables', '1 dozen eggs', 'Fresh herb bundle', 'Recipe card'], popular: false },
  { name: 'Family Box', price: '$75/week', items: ['12-15 seasonal vegetables', '2 dozen eggs', 'Fresh herbs & fruit', 'Honey jar (monthly)', 'Cheese selection'], popular: true },
  { name: 'Market Share', price: '$150/month', items: ['Bi-weekly produce box', '1 dozen eggs', 'Seasonal fruit', 'Farm newsletter'], popular: false },
];

const testimonials = [
  { name: 'The Williams Family', text: 'We switched to Green Valley\'s CSA box and our kids actually ask for vegetables now. The quality is unbelievable.', rating: 5 },
  { name: 'Chef Maria L.', text: 'As a restaurant owner, I need the freshest ingredients. Green Valley delivers consistently incredible produce.', rating: 5 },
  { name: 'John & Patricia K.', text: 'The farm tour was wonderful. Knowing where our food comes from makes every meal more meaningful.', rating: 5 },
];

const seasons = [
  { season: 'Spring', months: 'Mar-May', items: 'Asparagus, Peas, Lettuce, Radishes, Strawberries', color: '#90EE90' },
  { season: 'Summer', months: 'Jun-Aug', items: 'Tomatoes, Corn, Peppers, Berries, Squash', color: '#FFD700' },
  { season: 'Fall', months: 'Sep-Nov', items: 'Pumpkins, Apples, Root Vegetables, Greens', color: '#D2691E' },
  { season: 'Winter', months: 'Dec-Feb', items: 'Kale, Carrots, Potatoes, Citrus, Honey', color: '#87CEEB' },
];

export default function AgricultureTemplate() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  return (
    <div style={{ fontFamily: fonts.body, color: colors.text, background: colors.cream }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', background: `linear-gradient(135deg, ${colors.green} 0%, #2d5a3a 50%, ${colors.brown} 100%)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 20px', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 40%, rgba(218,165,32,0.1) 0%, transparent 60%)' }} />
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🌾</div>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(40px, 7vw, 72px)', color: colors.cream, fontWeight: 700, lineHeight: 1.1, marginBottom: '16px' }}>Green Valley Farm</h1>
          <div style={{ width: '60px', height: '2px', background: colors.gold, margin: '0 auto 20px' }} />
          <p style={{ color: 'rgba(255,248,231,0.7)', fontSize: '20px', fontFamily: fonts.heading, fontStyle: 'italic', marginBottom: '40px' }}>From Our Fields to Your Table</p>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 48px', borderRadius: '50px', background: colors.gold, color: colors.brown, fontFamily: fonts.body, fontSize: '15px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>Shop Fresh</motion.button>
        </motion.div>
      </section>

      {/* About */}
      <section style={{ padding: '100px 20px', maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span style={{ color: colors.green, fontSize: '13px', letterSpacing: '4px', textTransform: 'uppercase' }}>Since 1952</span>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '38px', color: colors.brown, margin: '16px 0 24px' }}>Three Generations of Sustainable Farming</h2>
          <p style={{ color: colors.muted, lineHeight: 2, fontSize: '16px' }}>For over 70 years, the Miller family has cultivated these 200 acres with love and respect for the land. We practice regenerative agriculture, maintaining healthy soil, clean waterways, and thriving ecosystems. Every product that leaves our farm carries our promise of quality and sustainability.</p>
        </motion.div>
      </section>

      {/* Products */}
      <section style={{ padding: '100px 20px', background: '#fff' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.brown }}>Our Products</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
            {products.map((p, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -6 }} style={{ padding: '32px', borderRadius: '16px', background: colors.cream, borderLeft: `4px solid ${p.color}` }}>
                <div style={{ fontSize: '36px', marginBottom: '12px' }}>{p.icon}</div>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '22px', color: colors.brown, marginBottom: '8px' }}>{p.name}</h3>
                <p style={{ color: colors.muted, fontSize: '14px', lineHeight: 1.7 }}>{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section style={{ padding: '100px 20px', background: colors.green }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.cream }}>Farm to Table</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '32px' }}>
            {process.map((step, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '40px', marginBottom: '16px' }}>{step.icon}</div>
                <div style={{ fontFamily: fonts.heading, fontSize: '16px', color: colors.gold, marginBottom: '8px' }}>{step.num}</div>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '24px', color: colors.cream, marginBottom: '8px' }}>{step.title}</h3>
                <p style={{ color: 'rgba(255,248,231,0.6)', fontSize: '14px', lineHeight: 1.7 }}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Seasons */}
      <section style={{ padding: '100px 20px', maxWidth: 1000, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.brown }}>What's Growing</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px' }}>
          {seasons.map((s, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ padding: '28px', borderRadius: '16px', background: '#fff', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', borderTop: `4px solid ${s.color}` }}>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '22px', color: colors.brown, marginBottom: '4px' }}>{s.season}</h3>
              <div style={{ color: colors.green, fontSize: '13px', fontWeight: 600, marginBottom: '12px' }}>{s.months}</div>
              <p style={{ color: colors.muted, fontSize: '14px', lineHeight: 1.7 }}>{s.items}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section style={{ padding: '100px 20px', background: '#fff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.brown }}>Farm Life</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
            {['Morning Harvest', 'Chicken Coop', 'Sunflower Fields', 'Farmers Market', 'Bee Apiaries', 'Barn at Sunset'].map((label, i) => (
              <motion.div key={i} whileHover={{ scale: 1.03 }} style={{ height: i % 2 === 0 ? '280px' : '220px', borderRadius: '12px', background: `linear-gradient(${120 + i * 25}deg, ${colors.green}60, ${colors.gold}40)`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <span style={{ color: 'rgba(255,255,255,0.35)', fontFamily: fonts.heading, fontSize: '16px' }}>{label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CSA */}
      <section style={{ padding: '100px 20px', background: colors.brown }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.cream }}>CSA Memberships</h2>
            <p style={{ color: 'rgba(255,248,231,0.6)', marginTop: '12px' }}>Join our Community Supported Agriculture program</p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
            {csaPlans.map((p, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ padding: '36px', borderRadius: '16px', background: p.popular ? colors.gold : 'rgba(255,255,255,0.05)', border: p.popular ? 'none' : '1px solid rgba(255,255,255,0.1)', position: 'relative' }}>
                {p.popular && <div style={{ position: 'absolute', top: '-10px', left: '50%', transform: 'translateX(-50%)', padding: '4px 16px', borderRadius: '20px', background: colors.brown, color: colors.gold, fontSize: '11px', fontWeight: 700 }}>BEST VALUE</div>}
                <h3 style={{ fontFamily: fonts.heading, fontSize: '24px', color: p.popular ? colors.brown : colors.cream, marginBottom: '8px' }}>{p.name}</h3>
                <div style={{ fontFamily: fonts.heading, fontSize: '32px', fontWeight: 700, color: p.popular ? colors.brown : colors.gold, marginBottom: '24px' }}>{p.price}</div>
                {p.items.map((item, j) => (
                  <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', color: p.popular ? `${colors.brown}B0` : 'rgba(255,255,255,0.7)', fontSize: '14px' }}>✓ {item}</div>
                ))}
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ width: '100%', padding: '14px', borderRadius: '50px', background: p.popular ? colors.brown : colors.gold, color: p.popular ? colors.gold : colors.brown, fontFamily: fonts.body, fontSize: '14px', fontWeight: 700, border: 'none', cursor: 'pointer', marginTop: '16px' }}>Subscribe</motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '100px 20px', maxWidth: 1100, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.brown }}>From Our Community</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {testimonials.map((t, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ padding: '32px', borderRadius: '16px', background: '#fff', borderTop: `3px solid ${colors.green}` }}>
              <div style={{ display: 'flex', gap: '4px', marginBottom: '12px' }}>{[...Array(t.rating)].map((_, j) => <FiStar key={j} size={14} style={{ color: colors.gold, fill: colors.gold }} />)}</div>
              <p style={{ color: colors.text, lineHeight: 1.8, fontStyle: 'italic', marginBottom: '16px' }}>"{t.text}"</p>
              <div style={{ fontFamily: fonts.heading, fontWeight: 600, color: colors.brown }}>{t.name}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section style={{ padding: '100px 20px', background: '#fff' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', color: colors.brown }}>Visit the Farm</h2>
            <p style={{ color: colors.muted, marginTop: '8px' }}>Tours available Saturdays 10AM-2PM. Farm stand open daily.</p>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ padding: '14px', borderRadius: '10px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px' }} />
            <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ padding: '14px', borderRadius: '10px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px' }} />
            <textarea placeholder="Questions or order request" rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ padding: '14px', borderRadius: '10px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px', resize: 'vertical' }} />
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ padding: '16px', borderRadius: '10px', background: colors.green, color: '#fff', fontFamily: fonts.body, fontSize: '15px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>Send Message</motion.button>
          </motion.div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', marginTop: '32px' }}>
            {[{ icon: <FiMapPin />, text: '456 Valley Road, Greenfield' }, { icon: <FiPhone />, text: '(555) 345-6789' }].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: colors.muted, fontSize: '14px' }}>{item.icon} {item.text}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', background: colors.brown, textAlign: 'center' }}>
        <div style={{ fontSize: '28px', marginBottom: '8px' }}>🌾</div>
        <div style={{ fontFamily: fonts.heading, fontSize: '24px', color: colors.cream, marginBottom: '12px' }}>Green Valley Farm</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '12px' }}>{[FiInstagram, FiFacebook].map((Icon, i) => <Icon key={i} size={16} style={{ color: 'rgba(255,248,231,0.4)', cursor: 'pointer' }} />)}</div>
        <p style={{ color: 'rgba(255,248,231,0.3)', fontSize: '13px' }}>© 2024 Green Valley Farm. Grown with love.</p>
      </footer>
    </div>
  );
}
