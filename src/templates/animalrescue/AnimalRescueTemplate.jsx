import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiHome, FiUsers, FiDollarSign, FiCalendar, FiMapPin, FiMail, FiPhone, FiSend, FiArrowRight, FiStar, FiGift } from 'react-icons/fi';

const colors = { orange: '#E8752A', brown: '#5C3D2E', cream: '#FFF5EB', teal: '#0D9488', text: '#444', muted: '#777' };
const fonts = { heading: "'Montserrat', sans-serif", body: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

const pets = [
  { name: 'Buddy', breed: 'Golden Retriever', age: '3 years', gradient: 'linear-gradient(135deg, #E8752A, #FACC15)' },
  { name: 'Luna', breed: 'Tabby Cat', age: '2 years', gradient: 'linear-gradient(135deg, #0D9488, #5C3D2E)' },
  { name: 'Max', breed: 'German Shepherd', age: '4 years', gradient: 'linear-gradient(135deg, #5C3D2E, #E8752A)' },
  { name: 'Daisy', breed: 'Beagle Mix', age: '1 year', gradient: 'linear-gradient(135deg, #0D9488, #E8752A)' },
  { name: 'Whiskers', breed: 'Persian Cat', age: '5 years', gradient: 'linear-gradient(135deg, #E8752A, #5C3D2E)' },
  { name: 'Rocky', breed: 'Pit Bull Mix', age: '2 years', gradient: 'linear-gradient(135deg, #5C3D2E, #0D9488)' },
];

const successStories = [
  { name: 'Bella & The Johnsons', text: 'Bella was found abandoned and malnourished. Today she is the happiest pup, thriving with her forever family.', gradient: 'linear-gradient(135deg, #E8752A, #0D9488)' },
  { name: 'Oliver Finds Home', text: 'After 8 months in our shelter, Oliver the cat found his perfect match with a retired teacher who adores him.', gradient: 'linear-gradient(135deg, #5C3D2E, #E8752A)' },
  { name: 'Duke\'s Second Chance', text: 'Duke overcame a leg injury with our vet team and now runs freely in his new backyard every single day.', gradient: 'linear-gradient(135deg, #0D9488, #5C3D2E)' },
];

const helpOptions = [
  { icon: <FiHeart />, title: 'Adopt', desc: 'Give a furry friend their forever home and change two lives at once.', color: colors.orange },
  { icon: <FiHome />, title: 'Foster', desc: 'Provide temporary care while we find permanent loving homes.', color: colors.teal },
  { icon: <FiDollarSign />, title: 'Donate', desc: 'Fund food, medical care, and shelter for animals in need.', color: colors.brown },
  { icon: <FiUsers />, title: 'Volunteer', desc: 'Walk dogs, socialize cats, or help at our community events.', color: colors.orange },
];

const events = [
  { title: 'Adoption Day Fair', date: 'March 15, 2025', location: 'City Park Pavilion', type: 'Adoption' },
  { title: 'Paws & Paint Night', date: 'April 5, 2025', location: 'Community Center', type: 'Fundraiser' },
  { title: 'Pet Wellness Workshop', date: 'April 22, 2025', location: 'Main Shelter', type: 'Education' },
];

export default function AnimalRescueTemplate() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  return (
    <div style={{ fontFamily: fonts.body, color: colors.text, background: colors.cream }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', background: `linear-gradient(135deg, ${colors.brown} 0%, ${colors.orange} 100%)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 20px', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 40%, rgba(255,245,235,0.1) 0%, transparent 60%)' }} />
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={{ position: 'relative', zIndex: 1, maxWidth: 700 }}>
          <div style={{ fontSize: '60px', marginBottom: '20px' }}>🐾</div>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(36px, 7vw, 64px)', color: '#fff', fontWeight: 800, lineHeight: 1.1, marginBottom: '16px' }}>Safe Haven Animal Rescue</h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '18px', lineHeight: 1.7, marginBottom: '40px' }}>Every animal deserves love, safety, and a second chance at a happy life.</p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 40px', borderRadius: '50px', background: colors.teal, color: '#fff', fontFamily: fonts.body, fontSize: '15px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>Meet Our Pets</motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 40px', borderRadius: '50px', background: 'transparent', border: '2px solid rgba(255,255,255,0.3)', color: '#fff', fontFamily: fonts.body, fontSize: '15px', fontWeight: 700, cursor: 'pointer' }}>Donate Now</motion.button>
          </div>
        </motion.div>
      </section>

      {/* About */}
      <section style={{ padding: '100px 20px', maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span style={{ color: colors.teal, fontSize: '13px', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: 600 }}>Our Story</span>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '36px', fontWeight: 800, color: colors.brown, margin: '12px 0 24px' }}>A Safe Place for Every Paw</h2>
          <p style={{ color: colors.muted, lineHeight: 1.9, fontSize: '16px' }}>Since 2010, Safe Haven Animal Rescue has been dedicated to rescuing, rehabilitating, and rehoming abandoned and neglected animals. Our no-kill shelter provides medical care, behavioral training, and endless love until every animal finds their perfect forever home.</p>
        </motion.div>
      </section>

      {/* Adoptable Pets */}
      <section style={{ padding: '100px 20px', background: '#fff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.brown }}>Adoptable Pets</h2>
            <p style={{ color: colors.muted, marginTop: '12px' }}>These lovable friends are waiting for you.</p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
            {pets.map((p, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -8 }} style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
                <div style={{ height: '200px', background: p.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><FiHeart size={40} style={{ color: 'rgba(255,255,255,0.2)' }} /></div>
                <div style={{ padding: '20px', background: '#fff' }}>
                  <h3 style={{ fontFamily: fonts.heading, fontSize: '20px', fontWeight: 700, color: colors.brown, marginBottom: '6px' }}>{p.name}</h3>
                  <p style={{ color: colors.muted, fontSize: '14px' }}>{p.breed} &bull; {p.age}</p>
                  <motion.button whileHover={{ scale: 1.03 }} style={{ marginTop: '14px', padding: '10px 24px', borderRadius: '25px', background: colors.orange, color: '#fff', border: 'none', fontSize: '13px', fontWeight: 600, cursor: 'pointer', fontFamily: fonts.body }}>Learn More</motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section style={{ padding: '100px 20px', maxWidth: 1100, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.brown }}>Success Stories</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {successStories.map((s, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -6 }} style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
              <div style={{ height: '160px', background: s.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><FiStar size={36} style={{ color: 'rgba(255,255,255,0.25)' }} /></div>
              <div style={{ padding: '24px', background: '#fff' }}>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '18px', fontWeight: 700, color: colors.brown, marginBottom: '10px' }}>{s.name}</h3>
                <p style={{ color: colors.muted, fontSize: '14px', lineHeight: 1.7 }}>{s.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How To Help */}
      <section style={{ padding: '100px 20px', background: '#fff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.brown }}>How You Can Help</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '24px' }}>
            {helpOptions.map((h, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -8 }} style={{ padding: '36px', borderRadius: '16px', background: colors.cream, boxShadow: '0 4px 20px rgba(0,0,0,0.05)', borderTop: `4px solid ${h.color}` }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '14px', background: `${h.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: h.color, fontSize: '24px', marginBottom: '20px' }}>{h.icon}</div>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '20px', fontWeight: 700, color: colors.brown, marginBottom: '10px' }}>{h.title}</h3>
                <p style={{ color: colors.muted, fontSize: '14px', lineHeight: 1.7 }}>{h.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: '60px 20px', background: colors.teal }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', textAlign: 'center' }}>
          {[{ num: '5,000+', label: 'Animals Rescued' }, { num: '3,800+', label: 'Successful Adoptions' }, { num: '1,200+', label: 'Foster Families' }].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <div style={{ fontFamily: fonts.heading, fontSize: '40px', fontWeight: 800, color: '#fff' }}>{s.num}</div>
              <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Events */}
      <section style={{ padding: '100px 20px', maxWidth: 800, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.brown }}>Upcoming Events</h2>
        </motion.div>
        {events.map((e, i) => (
          <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ x: 5 }} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px', borderBottom: '1px solid #eee', cursor: 'pointer' }}>
            <div>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '18px', fontWeight: 700, color: colors.brown, marginBottom: '6px' }}>{e.title}</h3>
              <div style={{ display: 'flex', gap: '16px', color: colors.muted, fontSize: '13px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><FiCalendar size={12} /> {e.date}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><FiMapPin size={12} /> {e.location}</span>
              </div>
            </div>
            <span style={{ padding: '6px 14px', borderRadius: '20px', background: `${colors.teal}15`, color: colors.teal, fontSize: '12px', fontWeight: 600 }}>{e.type}</span>
          </motion.div>
        ))}
      </section>

      {/* Donate CTA */}
      <section style={{ padding: '80px 20px', background: `linear-gradient(135deg, ${colors.brown}, ${colors.orange})`, textAlign: 'center' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ maxWidth: 600, margin: '0 auto' }}>
          <FiGift size={40} style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '20px' }} />
          <h2 style={{ fontFamily: fonts.heading, fontSize: '36px', fontWeight: 800, color: '#fff', marginBottom: '16px' }}>Help Us Save More Lives</h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '32px', lineHeight: 1.7 }}>Your donation provides food, shelter, and medical care for animals who need it most.</p>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '18px 50px', borderRadius: '50px', background: '#fff', color: colors.orange, fontFamily: fonts.body, fontSize: '16px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>Donate Today</motion.button>
        </motion.div>
      </section>

      {/* Contact */}
      <section style={{ padding: '100px 20px', background: '#fff' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.brown }}>Contact Us</h2>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ padding: '14px', borderRadius: '10px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px' }} />
            <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ padding: '14px', borderRadius: '10px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px' }} />
            <textarea placeholder="Your message..." rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ padding: '14px', borderRadius: '10px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px', resize: 'vertical' }} />
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ padding: '16px', borderRadius: '10px', background: colors.orange, color: '#fff', fontFamily: fonts.body, fontSize: '15px', fontWeight: 700, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}><FiSend size={16} /> Send Message</motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', background: colors.brown, textAlign: 'center' }}>
        <div style={{ fontFamily: fonts.heading, fontSize: '24px', fontWeight: 800, color: '#fff', marginBottom: '12px' }}>Safe Haven Animal Rescue 🐾</div>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '13px', marginBottom: '8px' }}>Every animal deserves a loving home.</p>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px' }}>&copy; 2025 Safe Haven Animal Rescue. All rights reserved.</p>
      </footer>
    </div>
  );
}
