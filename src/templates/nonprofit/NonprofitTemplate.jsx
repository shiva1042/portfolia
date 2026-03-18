import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiUsers, FiGlobe, FiBookOpen, FiSun, FiDroplet, FiCalendar, FiMapPin, FiMail, FiStar, FiArrowRight, FiSend } from 'react-icons/fi';

const colors = { green: '#2D6A4F', blue: '#1B4965', orange: '#E76F51', cream: '#FEFAE0', dark: '#264653', text: '#444', muted: '#777' };
const fonts = { heading: "'Montserrat', sans-serif", body: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

const programs = [
  { icon: <FiBookOpen />, title: 'Education', desc: 'Providing quality education to underprivileged children in 15 countries.', color: '#E76F51' },
  { icon: <FiHeart />, title: 'Healthcare', desc: 'Mobile clinics and health workers bringing care to remote communities.', color: '#2D6A4F' },
  { icon: <FiSun />, title: 'Environment', desc: 'Reforestation projects and sustainable farming initiatives.', color: '#1B4965' },
  { icon: <FiUsers />, title: 'Community', desc: 'Building infrastructure and empowering local leaders for lasting change.', color: '#E9C46A' },
];

const stories = [
  { name: 'Maria\'s Story', location: 'Guatemala', text: 'Thanks to the scholarship program, Maria became the first in her village to attend university.', gradient: 'linear-gradient(135deg, #2D6A4F, #1B4965)' },
  { name: 'Clean Water Project', location: 'Kenya', text: 'Our well project now provides clean water to over 5,000 people in rural Nairobi.', gradient: 'linear-gradient(135deg, #1B4965, #E76F51)' },
  { name: 'Reforestation Drive', location: 'Brazil', text: 'We planted 100,000 trees in the Amazon, restoring habitat for endangered species.', gradient: 'linear-gradient(135deg, #E76F51, #2D6A4F)' },
];

const team = [
  { name: 'Dr. Sarah Chen', role: 'Executive Director', initials: 'SC' },
  { name: 'Marcus Johnson', role: 'Program Director', initials: 'MJ' },
  { name: 'Priya Patel', role: 'Head of Operations', initials: 'PP' },
  { name: 'David Okafor', role: 'Field Coordinator', initials: 'DO' },
];

const events = [
  { title: 'Annual Gala Dinner', date: 'April 20, 2024', location: 'Grand Hotel, NYC', type: 'Fundraiser' },
  { title: 'Marathon for Hope', date: 'May 15, 2024', location: 'Central Park, NYC', type: 'Charity Run' },
  { title: 'Art Auction', date: 'June 8, 2024', location: 'Gallery Row, LA', type: 'Auction' },
];

const donationAmounts = [25, 50, 100, 250, 500, 1000];

export default function NonprofitTemplate() {
  const [selectedAmount, setSelectedAmount] = useState(100);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  return (
    <div style={{ fontFamily: fonts.body, color: colors.text, background: colors.cream }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', background: `linear-gradient(135deg, ${colors.dark} 0%, ${colors.green} 100%)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 20px', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 40%, rgba(233,196,106,0.1) 0%, transparent 60%)' }} />
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={{ position: 'relative', zIndex: 1, maxWidth: '700px' }}>
          <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: `${colors.orange}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}><FiHeart size={28} style={{ color: colors.orange }} /></div>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(40px, 7vw, 68px)', color: '#fff', fontWeight: 800, lineHeight: 1.1, marginBottom: '16px' }}>Hope Foundation</h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '18px', lineHeight: 1.7, marginBottom: '40px' }}>Building a brighter future through education, healthcare, and community empowerment.</p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 40px', borderRadius: '50px', background: colors.orange, color: '#fff', fontFamily: fonts.body, fontSize: '15px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>Donate Now</motion.button>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 40px', borderRadius: '50px', background: 'transparent', border: '2px solid rgba(255,255,255,0.3)', color: '#fff', fontFamily: fonts.body, fontSize: '15px', fontWeight: 700, cursor: 'pointer' }}>Learn More</motion.button>
          </div>
        </motion.div>
      </section>

      {/* Impact Stats */}
      <section style={{ padding: '60px 20px', background: colors.orange }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', textAlign: 'center' }}>
          {[{ num: '500K+', label: 'Lives Impacted' }, { num: '$12M', label: 'Funds Raised' }, { num: '45', label: 'Active Programs' }, { num: '2,500+', label: 'Volunteers' }].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <div style={{ fontFamily: fonts.heading, fontSize: '40px', fontWeight: 800, color: '#fff' }}>{s.num}</div>
              <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About */}
      <section style={{ padding: '100px 20px', maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span style={{ color: colors.green, fontSize: '13px', letterSpacing: '3px', textTransform: 'uppercase', fontWeight: 600 }}>Our Mission</span>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '36px', fontWeight: 800, color: colors.dark, margin: '12px 0 24px' }}>Creating Lasting Change</h2>
          <p style={{ color: colors.muted, lineHeight: 1.9, fontSize: '16px' }}>Founded in 2005, Hope Foundation has been at the forefront of humanitarian work across four continents. We believe every person deserves access to education, healthcare, and opportunities. Our grassroots approach ensures that communities are empowered to sustain progress long after our programs end.</p>
        </motion.div>
      </section>

      {/* Programs */}
      <section style={{ padding: '100px 20px', background: '#fff' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Our Programs</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '24px' }}>
            {programs.map((p, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -8 }} style={{ padding: '36px', borderRadius: '16px', background: colors.cream, boxShadow: '0 4px 20px rgba(0,0,0,0.05)', borderTop: `4px solid ${p.color}` }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '14px', background: `${p.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: p.color, fontSize: '24px', marginBottom: '20px' }}>{p.icon}</div>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '20px', fontWeight: 700, color: colors.dark, marginBottom: '10px' }}>{p.title}</h3>
                <p style={{ color: colors.muted, fontSize: '14px', lineHeight: 1.7 }}>{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stories */}
      <section style={{ padding: '100px 20px', maxWidth: 1100, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Impact Stories</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {stories.map((s, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -6 }} style={{ borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
              <div style={{ height: '200px', background: s.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FiHeart size={40} style={{ color: 'rgba(255,255,255,0.2)' }} />
              </div>
              <div style={{ padding: '24px', background: '#fff' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <h3 style={{ fontFamily: fonts.heading, fontSize: '18px', fontWeight: 700, color: colors.dark }}>{s.name}</h3>
                  <span style={{ fontSize: '13px', color: colors.green, display: 'flex', alignItems: 'center', gap: '4px' }}><FiMapPin size={12} /> {s.location}</span>
                </div>
                <p style={{ color: colors.muted, fontSize: '14px', lineHeight: 1.7 }}>{s.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: '100px 20px', background: '#fff' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Our Team</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '24px' }}>
            {team.map((t, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', padding: '32px' }}>
                <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: `linear-gradient(135deg, ${colors.green}, ${colors.blue})`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontFamily: fonts.heading, fontSize: '24px', fontWeight: 700, color: '#fff' }}>{t.initials}</div>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '16px', fontWeight: 700, color: colors.dark, marginBottom: '4px' }}>{t.name}</h3>
                <div style={{ color: colors.muted, fontSize: '13px' }}>{t.role}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Donate */}
      <section style={{ padding: '100px 20px', background: `linear-gradient(135deg, ${colors.dark}, ${colors.green})` }}>
        <div style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: '#fff', marginBottom: '16px' }}>Make a Difference</h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '40px' }}>Every donation helps us create lasting change.</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '24px' }}>
              {donationAmounts.map(amount => (
                <motion.button key={amount} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setSelectedAmount(amount)} style={{ padding: '16px', borderRadius: '12px', border: 'none', background: selectedAmount === amount ? colors.orange : 'rgba(255,255,255,0.1)', color: '#fff', fontFamily: fonts.heading, fontSize: '20px', fontWeight: 700, cursor: 'pointer' }}>${amount}</motion.button>
              ))}
            </div>
            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} style={{ width: '100%', padding: '18px', borderRadius: '12px', background: colors.orange, color: '#fff', fontFamily: fonts.body, fontSize: '16px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>Donate ${selectedAmount}</motion.button>
          </motion.div>
        </div>
      </section>

      {/* Events */}
      <section style={{ padding: '100px 20px', maxWidth: 800, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Upcoming Events</h2>
        </motion.div>
        {events.map((e, i) => (
          <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ x: 5 }} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px', borderBottom: '1px solid #eee', cursor: 'pointer' }}>
            <div>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '18px', fontWeight: 700, color: colors.dark, marginBottom: '6px' }}>{e.title}</h3>
              <div style={{ display: 'flex', gap: '16px', color: colors.muted, fontSize: '13px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><FiCalendar size={12} /> {e.date}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><FiMapPin size={12} /> {e.location}</span>
              </div>
            </div>
            <span style={{ padding: '6px 14px', borderRadius: '20px', background: `${colors.green}15`, color: colors.green, fontSize: '12px', fontWeight: 600 }}>{e.type}</span>
          </motion.div>
        ))}
      </section>

      {/* Contact */}
      <section style={{ padding: '100px 20px', background: '#fff' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Get Involved</h2>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ padding: '14px', borderRadius: '10px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px' }} />
            <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ padding: '14px', borderRadius: '10px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px' }} />
            <textarea placeholder="How would you like to help?" rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ padding: '14px', borderRadius: '10px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px', resize: 'vertical' }} />
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ padding: '16px', borderRadius: '10px', background: colors.green, color: '#fff', fontFamily: fonts.body, fontSize: '15px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>Send Message</motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', background: colors.dark, textAlign: 'center' }}>
        <div style={{ fontFamily: fonts.heading, fontSize: '24px', fontWeight: 800, color: '#fff', marginBottom: '12px' }}>Hope Foundation</div>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '13px', marginBottom: '8px' }}>Making the world a better place, one community at a time.</p>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '12px' }}>© 2024 Hope Foundation. 501(c)(3) Nonprofit Organization.</p>
      </footer>
    </div>
  );
}
