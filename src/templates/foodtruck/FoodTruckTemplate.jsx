import React from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiPhone, FiMail, FiStar, FiTruck, FiCalendar, FiSend, FiInstagram, FiTwitter, FiYoutube } from 'react-icons/fi';

const colors = { red: '#DC2626', yellow: '#FACC15', dark: '#1F1F1F', white: '#FFFFFF' };
const heading = { fontFamily: "'Montserrat', sans-serif", fontWeight: 800 };
const body = { fontFamily: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const section = { padding: '80px 20px', maxWidth: 1100, margin: '0 auto' };

const menu = [
  { cat: 'Tacos', items: [{ name: 'Classic Carne Asada', price: '$4.50' }, { name: 'Baja Fish', price: '$5.00' }, { name: 'Al Pastor', price: '$4.50' }] },
  { cat: 'Burritos', items: [{ name: 'Loaded Burrito', price: '$10.00' }, { name: 'Veggie Burrito', price: '$9.00' }] },
  { cat: 'Bowls', items: [{ name: 'Burrito Bowl', price: '$11.00' }, { name: 'Poke Style Bowl', price: '$12.00' }] },
  { cat: 'Sides', items: [{ name: 'Elote', price: '$3.50' }, { name: 'Chips & Guac', price: '$4.00' }] },
  { cat: 'Drinks', items: [{ name: 'Horchata', price: '$3.00' }, { name: 'Jamaica', price: '$3.00' }] },
];
const schedule = [
  { day: 'Mon-Wed', location: 'Downtown Food Park, 5th & Main', time: '11am - 3pm' },
  { day: 'Thu-Fri', location: 'Tech Campus, Innovation Dr', time: '11am - 8pm' },
  { day: 'Saturday', location: 'Farmers Market, Riverside', time: '9am - 4pm' },
  { day: 'Sunday', location: 'Beach Boardwalk', time: '12pm - 6pm' },
];
const reviews = [
  { name: 'Mike R.', text: 'Best street tacos in the entire city. The al pastor is unreal!', stars: 5 },
  { name: 'Jen P.', text: 'We book them for every office party. Always a hit!', stars: 5 },
  { name: 'Carlos D.', text: 'Authentic flavors, generous portions, friendly crew.', stars: 5 },
];

const FoodTruckTemplate = () => (
  <div style={{ ...body, background: colors.white, color: colors.dark }}>
    {/* Hero */}
    <motion.section
      initial="hidden" whileInView="visible" variants={fadeUp} viewport={{ once: true }}
      style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: colors.dark, color: colors.white, textAlign: 'center', padding: 40 }}
    >
      <FiTruck size={56} style={{ color: colors.yellow, marginBottom: 16 }} />
      <h1 style={{ ...heading, fontSize: '3.5rem', marginBottom: 8 }}>ROLLING TACOS</h1>
      <p style={{ ...heading, fontSize: '1.4rem', color: colors.red, letterSpacing: 4, marginBottom: 16 }}>STREET FOOD REVOLUTION</p>
      <p style={{ fontSize: '1rem', maxWidth: 500, opacity: 0.8 }}>Bold flavors on four wheels. Find us on the streets, taste the difference.</p>
    </motion.section>

    {/* About */}
    <motion.section initial="hidden" whileInView="visible" variants={fadeUp} viewport={{ once: true }} style={section}>
      <h2 style={{ ...heading, fontSize: '2.2rem', color: colors.red, textAlign: 'center', marginBottom: 24 }}>WHO WE ARE</h2>
      <p style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto', lineHeight: 1.8 }}>
        Started in 2019 with one truck and a dream, Rolling Tacos brings authentic Mexican street food with a modern twist.
        Every tortilla is pressed fresh, every salsa made that morning. No freezers, no shortcuts.
      </p>
    </motion.section>

    {/* Menu */}
    <section style={{ background: colors.dark, padding: '80px 20px', color: colors.white }}>
      <h2 style={{ ...heading, fontSize: '2.2rem', color: colors.yellow, textAlign: 'center', marginBottom: 40 }}>THE MENU</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 24, maxWidth: 1100, margin: '0 auto' }}>
        {menu.map((cat, i) => (
          <motion.div key={cat.cat} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }}
            style={{ background: '#2a2a2a', borderRadius: 12, padding: 24, borderTop: `4px solid ${colors.red}` }}>
            <h3 style={{ ...heading, color: colors.yellow, fontSize: '1.1rem', marginBottom: 16 }}>{cat.cat}</h3>
            {cat.items.map(item => (
              <div key={item.name} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: '0.9rem' }}>
                <span>{item.name}</span><span style={{ color: colors.yellow, fontWeight: 600 }}>{item.price}</span>
              </div>
            ))}
          </motion.div>
        ))}
      </div>
    </section>

    {/* Where To Find Us */}
    <motion.section initial="hidden" whileInView="visible" variants={fadeUp} viewport={{ once: true }} style={section}>
      <h2 style={{ ...heading, fontSize: '2.2rem', color: colors.red, textAlign: 'center', marginBottom: 40 }}>WHERE TO FIND US</h2>
      <div style={{ maxWidth: 700, margin: '0 auto' }}>
        {schedule.map((s, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: '1px solid #eee', flexWrap: 'wrap', gap: 8 }}>
            <span style={{ ...heading, color: colors.red, minWidth: 100 }}>{s.day}</span>
            <span style={{ flex: 1, textAlign: 'center' }}><FiMapPin style={{ marginRight: 4 }} />{s.location}</span>
            <span style={{ color: '#666', fontSize: '0.9rem' }}>{s.time}</span>
          </div>
        ))}
      </div>
    </motion.section>

    {/* Catering */}
    <section style={{ background: colors.red, padding: '80px 20px', color: colors.white, textAlign: 'center' }}>
      <FiCalendar size={40} style={{ marginBottom: 16 }} />
      <h2 style={{ ...heading, fontSize: '2.2rem', marginBottom: 16 }}>CATERING SERVICES</h2>
      <p style={{ maxWidth: 600, margin: '0 auto 24px', lineHeight: 1.7 }}>
        Bring Rolling Tacos to your next event! We cater corporate lunches, weddings, birthdays, and festivals.
        Custom menus available for groups of 20 to 500+.
      </p>
    </section>

    {/* Gallery */}
    <motion.section initial="hidden" whileInView="visible" variants={fadeUp} viewport={{ once: true }} style={section}>
      <h2 style={{ ...heading, fontSize: '2.2rem', color: colors.red, textAlign: 'center', marginBottom: 40 }}>GALLERY</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
        {[0, 1, 2, 3, 4, 5].map(i => (
          <div key={i} style={{ height: 200, borderRadius: 12, background: `linear-gradient(${i * 60}deg, ${colors.red}, ${colors.yellow})` }} />
        ))}
      </div>
    </motion.section>

    {/* Reviews */}
    <section style={{ background: '#f9f9f9', padding: '80px 20px' }}>
      <h2 style={{ ...heading, fontSize: '2.2rem', color: colors.red, textAlign: 'center', marginBottom: 40 }}>REVIEWS</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 24, maxWidth: 1100, margin: '0 auto' }}>
        {reviews.map((r, i) => (
          <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: i * 0.15 }} viewport={{ once: true }}
            style={{ background: '#fff', padding: 28, borderRadius: 12, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
            <div style={{ color: colors.yellow, marginBottom: 8 }}>{Array(r.stars).fill(null).map((_, j) => <FiStar key={j} style={{ fill: colors.yellow }} />)}</div>
            <p style={{ fontStyle: 'italic', lineHeight: 1.7, marginBottom: 12 }}>"{r.text}"</p>
            <p style={{ fontWeight: 600, color: colors.red }}>- {r.name}</p>
          </motion.div>
        ))}
      </div>
    </section>

    {/* Social Media */}
    <section style={{ background: colors.dark, padding: '50px 20px', textAlign: 'center', color: colors.white }}>
      <h2 style={{ ...heading, fontSize: '1.6rem', color: colors.yellow, marginBottom: 20 }}>FOLLOW THE TRUCK</h2>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 32 }}>
        <FiInstagram size={32} style={{ color: colors.yellow, cursor: 'pointer' }} />
        <FiTwitter size={32} style={{ color: colors.yellow, cursor: 'pointer' }} />
        <FiYoutube size={32} style={{ color: colors.yellow, cursor: 'pointer' }} />
      </div>
    </section>

    {/* Contact / Book */}
    <motion.section initial="hidden" whileInView="visible" variants={fadeUp} viewport={{ once: true }} style={section}>
      <h2 style={{ ...heading, fontSize: '2.2rem', color: colors.red, textAlign: 'center', marginBottom: 32 }}>BOOK US FOR YOUR EVENT</h2>
      <div style={{ maxWidth: 550, margin: '0 auto' }}>
        {['Your Name', 'Email', 'Phone', 'Event Date', 'Tell us about your event'].map((label, i) => (
          <div key={label} style={{ marginBottom: 16 }}>
            {i === 4 ? (
              <textarea rows={4} placeholder={label} style={{ width: '100%', padding: 12, borderRadius: 8, border: `2px solid ${colors.dark}22`, fontFamily: 'inherit', boxSizing: 'border-box' }} />
            ) : (
              <input placeholder={label} style={{ width: '100%', padding: 12, borderRadius: 8, border: `2px solid ${colors.dark}22`, fontFamily: 'inherit', boxSizing: 'border-box' }} />
            )}
          </div>
        ))}
        <button style={{ background: colors.red, color: colors.white, border: 'none', padding: '14px 40px', borderRadius: 8, fontWeight: 700, cursor: 'pointer', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: 8 }}>
          <FiSend /> Submit Request
        </button>
      </div>
    </motion.section>

    {/* Footer */}
    <footer style={{ background: colors.dark, color: colors.white, textAlign: 'center', padding: '40px 20px' }}>
      <FiTruck style={{ color: colors.yellow, marginBottom: 8 }} size={28} />
      <p style={{ ...heading, fontSize: '1.3rem', marginBottom: 8 }}>ROLLING TACOS</p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 20, marginBottom: 16 }}>
        <FiMail style={{ cursor: 'pointer' }} /> <FiPhone style={{ cursor: 'pointer' }} /> <FiMapPin style={{ cursor: 'pointer' }} />
      </div>
      <p style={{ fontSize: '0.85rem', opacity: 0.7 }}>&copy; {new Date().getFullYear()} Rolling Tacos. All rights reserved.</p>
    </footer>
  </div>
);

export default FoodTruckTemplate;
