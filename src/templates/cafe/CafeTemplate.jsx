import React from 'react';
import { motion } from 'framer-motion';
import { FiClock, FiMapPin, FiPhone, FiMail, FiCoffee, FiMusic, FiCamera, FiSend, FiInstagram } from 'react-icons/fi';

const colors = { coffee: '#3E2723', caramel: '#C8956E', cream: '#FFF8F0', green: '#4A7C59' };
const heading = { fontFamily: "'Playfair Display', serif" };
const body = { fontFamily: "'Raleway', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const section = { padding: '80px 20px', maxWidth: 1100, margin: '0 auto' };

const menu = [
  { name: 'Espresso', desc: 'Rich, bold, classic shots pulled to perfection' },
  { name: 'Pour Over', desc: 'Single-origin beans brewed slow for depth' },
  { name: 'Cold Brew', desc: 'Smooth 24-hour steeped cold coffee' },
  { name: 'Pastries', desc: 'Fresh croissants, muffins, and scones daily' },
  { name: 'Lunch', desc: 'Artisan sandwiches, soups, and salads' },
];
const events = [
  { icon: FiMusic, title: 'Open Mic Nights', desc: 'Every Friday 7pm - live music, poetry, and performances.' },
  { icon: FiCoffee, title: 'Latte Art Classes', desc: 'Saturday mornings - learn to pour like a pro barista.' },
];

const CafeTemplate = () => (
  <div style={{ ...body, background: colors.cream, color: colors.coffee }}>
    {/* Hero */}
    <motion.section
      initial="hidden" whileInView="visible" variants={fadeUp} viewport={{ once: true }}
      style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: `linear-gradient(160deg, ${colors.coffee}, ${colors.green})`, color: '#fff', textAlign: 'center', padding: 40 }}
    >
      <FiCoffee size={52} style={{ color: colors.caramel, marginBottom: 16 }} />
      <h1 style={{ ...heading, fontSize: '3.5rem', marginBottom: 12 }}>The Brew House</h1>
      <p style={{ fontSize: '1.3rem', color: colors.caramel, letterSpacing: 2 }}>Specialty Coffee</p>
      <p style={{ fontSize: '1rem', maxWidth: 550, marginTop: 16, opacity: 0.9 }}>Where every cup tells a story. Ethically sourced, expertly roasted, lovingly brewed.</p>
    </motion.section>

    {/* About */}
    <motion.section initial="hidden" whileInView="visible" variants={fadeUp} viewport={{ once: true }} style={section}>
      <h2 style={{ ...heading, fontSize: '2.2rem', color: colors.green, textAlign: 'center', marginBottom: 24 }}>Our Passion</h2>
      <p style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto', lineHeight: 1.8 }}>
        Founded by two coffee-obsessed travelers, The Brew House brings beans from the world's finest farms to your cup.
        We roast in small batches on-site and believe great coffee builds community.
      </p>
    </motion.section>

    {/* Menu */}
    <section style={{ background: colors.coffee, padding: '80px 20px', color: '#fff' }}>
      <h2 style={{ ...heading, fontSize: '2.2rem', color: colors.caramel, textAlign: 'center', marginBottom: 40 }}>Our Menu</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 24, maxWidth: 1100, margin: '0 auto' }}>
        {menu.map((item, i) => (
          <motion.div key={item.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}
            style={{ background: '#ffffff10', backdropFilter: 'blur(4px)', borderRadius: 12, padding: 28, borderTop: `3px solid ${colors.caramel}` }}>
            <h3 style={{ ...heading, fontSize: '1.2rem', color: colors.caramel, marginBottom: 8 }}>{item.name}</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.85, lineHeight: 1.6 }}>{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Gallery */}
    <motion.section initial="hidden" whileInView="visible" variants={fadeUp} viewport={{ once: true }} style={section}>
      <h2 style={{ ...heading, fontSize: '2.2rem', color: colors.green, textAlign: 'center', marginBottom: 40 }}>Gallery</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
        {[0, 1, 2, 3, 4, 5].map(i => (
          <div key={i} style={{ height: 200, borderRadius: 12, background: `linear-gradient(${120 + i * 40}deg, ${colors.caramel}, ${colors.green})`, opacity: 0.75 }} />
        ))}
      </div>
    </motion.section>

    {/* Events */}
    <section style={{ background: `${colors.green}11`, padding: '80px 20px' }}>
      <h2 style={{ ...heading, fontSize: '2.2rem', color: colors.green, textAlign: 'center', marginBottom: 40 }}>Events</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 32, maxWidth: 800, margin: '0 auto' }}>
        {events.map((e, i) => (
          <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            style={{ flex: '1 1 300px', background: '#fff', borderRadius: 12, padding: 32, boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
            <e.icon size={32} style={{ color: colors.green, marginBottom: 12 }} />
            <h3 style={{ ...heading, fontSize: '1.2rem', marginBottom: 8 }}>{e.title}</h3>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.7 }}>{e.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Hours & Location */}
    <motion.section initial="hidden" whileInView="visible" variants={fadeUp} viewport={{ once: true }} style={section}>
      <h2 style={{ ...heading, fontSize: '2.2rem', color: colors.green, textAlign: 'center', marginBottom: 32 }}>Hours & Location</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 48, textAlign: 'center' }}>
        <div><FiClock size={28} style={{ color: colors.caramel }} /><p style={{ fontWeight: 600, marginTop: 8 }}>Mon-Fri: 6am - 8pm</p><p>Sat-Sun: 7am - 9pm</p></div>
        <div><FiMapPin size={28} style={{ color: colors.caramel }} /><p style={{ fontWeight: 600, marginTop: 8 }}>17 Bean Street</p><p>Brooklyn, NY 11201</p></div>
        <div><FiPhone size={28} style={{ color: colors.caramel }} /><p style={{ marginTop: 8 }}>(718) 555-0234</p></div>
      </div>
    </motion.section>

    {/* Instagram Feed */}
    <section style={{ background: colors.coffee, padding: '60px 20px', textAlign: 'center', color: '#fff' }}>
      <FiInstagram size={36} style={{ color: colors.caramel, marginBottom: 12 }} />
      <h2 style={{ ...heading, fontSize: '1.8rem', color: colors.caramel, marginBottom: 16 }}>Follow Us @thebrewhouse</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 8, maxWidth: 800, margin: '0 auto' }}>
        {[0, 1, 2, 3, 4, 5, 6, 7].map(i => (
          <div key={i} style={{ height: 120, borderRadius: 8, background: `linear-gradient(${i * 45}deg, ${colors.caramel}88, ${colors.green}88)` }} />
        ))}
      </div>
    </section>

    {/* Contact */}
    <motion.section initial="hidden" whileInView="visible" variants={fadeUp} viewport={{ once: true }} style={section}>
      <h2 style={{ ...heading, fontSize: '2.2rem', color: colors.green, textAlign: 'center', marginBottom: 32 }}>Get In Touch</h2>
      <div style={{ maxWidth: 500, margin: '0 auto' }}>
        {['Name', 'Email', 'Message'].map((label, i) => (
          <div key={label} style={{ marginBottom: 16 }}>
            {i === 2 ? (
              <textarea rows={4} placeholder={label} style={{ width: '100%', padding: 12, borderRadius: 8, border: `1px solid ${colors.caramel}`, fontFamily: 'inherit', boxSizing: 'border-box' }} />
            ) : (
              <input placeholder={label} style={{ width: '100%', padding: 12, borderRadius: 8, border: `1px solid ${colors.caramel}`, fontFamily: 'inherit', boxSizing: 'border-box' }} />
            )}
          </div>
        ))}
        <button style={{ background: colors.green, color: '#fff', border: 'none', padding: '14px 36px', borderRadius: 8, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
          <FiSend /> Send Message
        </button>
      </div>
    </motion.section>

    {/* Footer */}
    <footer style={{ background: colors.coffee, color: '#fff', textAlign: 'center', padding: '40px 20px' }}>
      <FiCoffee style={{ color: colors.caramel, marginBottom: 8 }} size={24} />
      <p style={{ ...heading, fontSize: '1.3rem', marginBottom: 8 }}>The Brew House</p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 20, marginBottom: 16 }}>
        <FiInstagram style={{ cursor: 'pointer' }} /> <FiMail style={{ cursor: 'pointer' }} /> <FiPhone style={{ cursor: 'pointer' }} />
      </div>
      <p style={{ fontSize: '0.85rem', opacity: 0.7 }}>&copy; {new Date().getFullYear()} The Brew House. All rights reserved.</p>
    </footer>
  </div>
);

export default CafeTemplate;
