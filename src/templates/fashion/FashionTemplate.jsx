import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiCamera, FiStar, FiAward, FiMail, FiInstagram, FiTwitter, FiSend, FiExternalLink } from 'react-icons/fi';

const colors = { black: '#000000', rose: '#E8A0BF', offWhite: '#F5F0EB', gold: '#C9B037', gray: '#888' };
const fonts = { heading: "'Oswald', sans-serif", body: "'Raleway', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

const portfolio = [
  { title: 'Vogue Italia', type: 'Editorial', gradient: 'linear-gradient(135deg, #E8A0BF, #C9B037)', size: 'tall' },
  { title: 'Milan Fashion Week', type: 'Runway', gradient: 'linear-gradient(135deg, #000, #444)', size: 'normal' },
  { title: 'Dior Campaign', type: 'Campaign', gradient: 'linear-gradient(135deg, #C9B037, #E8A0BF)', size: 'normal' },
  { title: 'Harper\'s Bazaar', type: 'Editorial', gradient: 'linear-gradient(135deg, #1a1a1a, #E8A0BF40)', size: 'normal' },
  { title: 'Paris Couture', type: 'Runway', gradient: 'linear-gradient(135deg, #444, #000)', size: 'tall' },
  { title: 'Chanel Beauty', type: 'Campaign', gradient: 'linear-gradient(135deg, #E8A0BF40, #C9B037)', size: 'normal' },
];

const brands = ['GUCCI', 'VOGUE', 'CHANEL', 'DIOR', 'PRADA', 'VERSACE', 'LOUIS VUITTON', 'BALENCIAGA'];

const services = [
  { title: 'Runway', desc: 'High fashion runway shows for luxury and emerging designers worldwide.' },
  { title: 'Editorial', desc: 'Magazine editorials and cover shoots for top fashion publications.' },
  { title: 'Commercial', desc: 'Brand campaigns, product launches, and commercial advertising.' },
  { title: 'Brand Ambassador', desc: 'Long-term brand partnerships and ambassadorship programs.' },
];

const press = [
  { publication: 'Vogue', title: 'Rising Star: The Face of Modern Fashion', year: '2024' },
  { publication: 'Elle', title: '30 Under 30: Fashion Icons to Watch', year: '2023' },
  { publication: 'Harper\'s Bazaar', title: 'Redefining Beauty Standards', year: '2023' },
  { publication: 'W Magazine', title: 'The New Supermodels', year: '2022' },
];

export default function FashionTemplate() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  return (
    <div style={{ fontFamily: fonts.body, color: colors.black, background: colors.offWhite }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', background: colors.black, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 20px', position: 'relative' }}>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5 }} style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ color: colors.rose, fontSize: '12px', letterSpacing: '8px', textTransform: 'uppercase', fontFamily: fonts.body, fontWeight: 500, marginBottom: '32px' }}>International Model</div>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(60px, 12vw, 140px)', color: colors.offWhite, fontWeight: 700, lineHeight: 0.95, letterSpacing: '8px', textTransform: 'uppercase', marginBottom: '24px' }}>ARIA<br />VOSS</h1>
          <div style={{ width: '80px', height: '1px', background: colors.rose, margin: '0 auto 24px' }} />
          <p style={{ color: colors.gray, fontSize: '14px', letterSpacing: '4px', textTransform: 'uppercase' }}>New York · Milan · Paris</p>
        </motion.div>
      </section>

      {/* About */}
      <section style={{ padding: '100px 20px', maxWidth: 1000, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '60px', alignItems: 'center' }}>
          <div>
            <span style={{ color: colors.rose, fontSize: '12px', letterSpacing: '4px', textTransform: 'uppercase', fontWeight: 600 }}>About</span>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '48px', color: colors.black, margin: '12px 0 24px', letterSpacing: '3px', textTransform: 'uppercase' }}>The Model</h2>
            <p style={{ color: colors.gray, lineHeight: 1.9, marginBottom: '24px', fontSize: '15px' }}>Represented by Elite Model Management. With campaigns for the world's most prestigious fashion houses, Aria brings an ethereal quality to every frame she inhabits.</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '32px' }}>
              {[{ label: 'Height', value: "5'11\" / 180cm" }, { label: 'Hair', value: 'Auburn' }, { label: 'Eyes', value: 'Green' }, { label: 'Agency', value: 'Elite Model Mgmt' }].map((s, i) => (
                <div key={i} style={{ padding: '16px', borderBottom: `1px solid ${colors.black}10` }}>
                  <div style={{ fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase', color: colors.gray, marginBottom: '4px' }}>{s.label}</div>
                  <div style={{ fontFamily: fonts.heading, fontSize: '16px', letterSpacing: '1px' }}>{s.value}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ height: '550px', background: `linear-gradient(135deg, ${colors.black}, ${colors.rose}40)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FiCamera size={60} style={{ color: 'rgba(255,255,255,0.15)' }} />
          </div>
        </motion.div>
      </section>

      {/* Portfolio */}
      <section style={{ padding: '100px 20px', background: colors.black }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '48px', color: colors.offWhite, letterSpacing: '6px', textTransform: 'uppercase' }}>Portfolio</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
            {portfolio.map((item, i) => (
              <motion.div key={i} whileHover={{ scale: 1.02 }} style={{ height: item.size === 'tall' ? '450px' : '300px', background: item.gradient, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', padding: '24px', cursor: 'pointer', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)' }} />
                <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
                  <div style={{ color: colors.rose, fontSize: '11px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '6px' }}>{item.type}</div>
                  <div style={{ color: colors.offWhite, fontFamily: fonts.heading, fontSize: '20px', letterSpacing: '2px', textTransform: 'uppercase' }}>{item.title}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands */}
      <section style={{ padding: '80px 20px', background: colors.offWhite }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', textAlign: 'center' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <span style={{ fontSize: '12px', letterSpacing: '4px', textTransform: 'uppercase', color: colors.gray }}>Collaborated With</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '32px', marginTop: '40px' }}>
              {brands.map((brand, i) => (
                <motion.span key={i} whileHover={{ color: colors.rose }} style={{ fontFamily: fonts.heading, fontSize: '24px', letterSpacing: '4px', color: `${colors.black}40`, cursor: 'default', transition: 'color 0.3s' }}>{brand}</motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section style={{ padding: '100px 20px', maxWidth: 1100, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '48px', letterSpacing: '4px', textTransform: 'uppercase' }}>Services</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '24px' }}>
          {services.map((s, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -6, borderColor: colors.rose }} style={{ padding: '36px', border: '1px solid #ddd', transition: 'all 0.3s' }}>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '22px', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '12px' }}>{s.title}</h3>
              <p style={{ color: colors.gray, fontSize: '14px', lineHeight: 1.8 }}>{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Press */}
      <section style={{ padding: '100px 20px', background: colors.black }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '48px', color: colors.offWhite, letterSpacing: '4px', textTransform: 'uppercase' }}>Press</h2>
          </motion.div>
          {press.map((p, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ x: 10 }} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 0', borderBottom: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer' }}>
              <div>
                <div style={{ color: colors.rose, fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '6px' }}>{p.publication}</div>
                <div style={{ color: colors.offWhite, fontSize: '16px', fontWeight: 500 }}>{p.title}</div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <span style={{ color: colors.gray, fontSize: '14px' }}>{p.year}</span>
                <FiExternalLink size={14} style={{ color: colors.rose }} />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section style={{ padding: '100px 20px', maxWidth: 600, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '48px', letterSpacing: '4px', textTransform: 'uppercase' }}>Booking</h2>
        </motion.div>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[{ key: 'name', ph: 'Name', type: 'text' }, { key: 'email', ph: 'Email', type: 'email' }, { key: 'subject', ph: 'Subject', type: 'text' }].map(f => (
            <input key={f.key} type={f.type} placeholder={f.ph} value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} style={{ padding: '16px', border: 'none', borderBottom: '1px solid #ccc', background: 'transparent', fontFamily: fonts.body, fontSize: '14px', letterSpacing: '1px' }} />
          ))}
          <textarea placeholder="Message" rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ padding: '16px', border: 'none', borderBottom: '1px solid #ccc', background: 'transparent', fontFamily: fonts.body, fontSize: '14px', letterSpacing: '1px', resize: 'vertical' }} />
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ padding: '16px', background: colors.black, color: colors.offWhite, fontFamily: fonts.heading, fontSize: '14px', fontWeight: 600, letterSpacing: '4px', textTransform: 'uppercase', border: 'none', cursor: 'pointer', marginTop: '12px' }}>Send Inquiry</motion.button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', background: colors.black, textAlign: 'center' }}>
        <div style={{ fontFamily: fonts.heading, fontSize: '28px', color: colors.offWhite, letterSpacing: '6px', marginBottom: '16px' }}>ARIA VOSS</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '16px' }}>{[FiInstagram, FiTwitter].map((Icon, i) => <Icon key={i} size={18} style={{ color: colors.gray, cursor: 'pointer' }} />)}</div>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px', letterSpacing: '2px' }}>© 2024 ARIA VOSS. ALL RIGHTS RESERVED.</p>
      </footer>
    </div>
  );
}
