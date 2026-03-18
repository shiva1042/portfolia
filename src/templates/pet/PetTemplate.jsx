import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiShield, FiThermometer, FiCalendar, FiClock, FiMapPin, FiPhone, FiMail, FiStar, FiAlertCircle, FiScissors, FiSend } from 'react-icons/fi';

const colors = { teal: '#2A9D8F', coral: '#E76F51', cream: '#FEFCF3', sage: '#52796F', dark: '#264653', muted: '#777' };
const fonts = { heading: "'Montserrat', sans-serif", body: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

const services = [
  { icon: <FiHeart />, title: 'Wellness Exams', desc: 'Comprehensive annual health checkups for your furry friends.', color: colors.teal },
  { icon: <FiShield />, title: 'Vaccinations', desc: 'Core and lifestyle vaccinations to keep your pet protected.', color: colors.coral },
  { icon: <FiThermometer />, title: 'Surgery', desc: 'State-of-the-art surgical suites for routine and emergency procedures.', color: colors.sage },
  { icon: <FiScissors />, title: 'Grooming', desc: 'Professional grooming services for dogs and cats of all breeds.', color: colors.teal },
  { icon: <FiAlertCircle />, title: 'Emergency Care', desc: '24/7 emergency services because accidents don\'t wait.', color: colors.coral },
  { icon: <FiCalendar />, title: 'Dental Care', desc: 'Complete dental cleaning, X-rays, and oral health services.', color: colors.sage },
];

const teamMembers = [
  { name: 'Dr. Sarah Pawson', specialty: 'Small Animals', initials: 'SP' },
  { name: 'Dr. James Barker', specialty: 'Surgery', initials: 'JB' },
  { name: 'Dr. Lisa Meowland', specialty: 'Feline Care', initials: 'LM' },
];

const testimonials = [
  { name: 'The Johnsons', pet: 'Max the Golden Retriever', text: 'Dr. Pawson saved Max\'s life. The entire team was so compassionate and professional.', rating: 5 },
  { name: 'Emily R.', pet: 'Luna the Cat', text: 'Best vet clinic ever! Luna actually doesn\'t mind coming here. The staff is incredible.', rating: 5 },
  { name: 'Mike & Sarah', pet: 'Buddy the Lab', text: 'They treated Buddy like family. Affordable, caring, and always available.', rating: 5 },
];

const hours = [
  { day: 'Monday - Friday', time: '8:00 AM - 7:00 PM' },
  { day: 'Saturday', time: '9:00 AM - 5:00 PM' },
  { day: 'Sunday', time: '10:00 AM - 3:00 PM' },
  { day: 'Emergency', time: '24/7 Available' },
];

export default function PetTemplate() {
  const [form, setForm] = useState({ name: '', email: '', pet: '', date: '', message: '' });

  return (
    <div style={{ fontFamily: fonts.body, color: '#444', background: colors.cream }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', background: `linear-gradient(135deg, ${colors.dark} 0%, ${colors.teal} 100%)`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 20px', position: 'relative' }}>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ fontSize: '60px', marginBottom: '16px' }}>🐾</div>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(36px, 7vw, 64px)', color: '#fff', fontWeight: 800, lineHeight: 1.1, marginBottom: '16px' }}>Paws & Care</h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '20px', marginBottom: '8px' }}>Veterinary Clinic</p>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '16px', maxWidth: '500px', margin: '0 auto 40px', lineHeight: 1.7 }}>Where Every Pet is Family</p>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '16px 40px', borderRadius: '50px', background: colors.coral, color: '#fff', fontFamily: fonts.body, fontSize: '15px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>Book Appointment</motion.button>
        </motion.div>
      </section>

      {/* Stats */}
      <section style={{ padding: '60px 20px', background: colors.teal }}>
        <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', textAlign: 'center' }}>
          {[{ num: '50K+', label: 'Pets Treated' }, { num: '20+', label: 'Years Experience' }, { num: '15', label: 'Veterinarians' }, { num: '98%', label: 'Happy Owners' }].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <div style={{ fontFamily: fonts.heading, fontSize: '36px', fontWeight: 800, color: '#fff' }}>{s.num}</div>
              <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '14px' }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section style={{ padding: '100px 20px', maxWidth: 1200, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Our Services</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
          {services.map((s, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -6 }} style={{ padding: '32px', borderRadius: '16px', background: '#fff', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', borderLeft: `4px solid ${s.color}` }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: `${s.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color, fontSize: '22px', marginBottom: '16px' }}>{s.icon}</div>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '18px', fontWeight: 700, color: colors.dark, marginBottom: '8px' }}>{s.title}</h3>
              <p style={{ color: colors.muted, fontSize: '14px', lineHeight: 1.7 }}>{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section style={{ padding: '100px 20px', background: '#fff' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Our Veterinarians</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '32px' }}>
            {teamMembers.map((t, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -6 }} style={{ textAlign: 'center', padding: '36px', borderRadius: '16px', background: colors.cream, boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}>
                <div style={{ width: '90px', height: '90px', borderRadius: '50%', background: `linear-gradient(135deg, ${colors.teal}, ${colors.sage})`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontFamily: fonts.heading, fontSize: '28px', fontWeight: 700, color: '#fff' }}>{t.initials}</div>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '18px', fontWeight: 700, color: colors.dark, marginBottom: '4px' }}>{t.name}</h3>
                <div style={{ color: colors.teal, fontSize: '13px', fontWeight: 600 }}>{t.specialty}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '100px 20px', background: colors.dark }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: '#fff' }}>Happy Pet Parents</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
            {testimonials.map((t, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ padding: '32px', borderRadius: '16px', background: 'rgba(255,255,255,0.05)', borderTop: `3px solid ${colors.teal}` }}>
                <div style={{ display: 'flex', gap: '4px', marginBottom: '12px' }}>{[...Array(t.rating)].map((_, j) => <FiStar key={j} size={14} style={{ color: colors.coral, fill: colors.coral }} />)}</div>
                <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, fontStyle: 'italic', marginBottom: '16px' }}>"{t.text}"</p>
                <div style={{ color: '#fff', fontWeight: 600, fontSize: '14px' }}>{t.name}</div>
                <div style={{ color: colors.teal, fontSize: '12px' }}>{t.pet}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section style={{ padding: '100px 20px', maxWidth: 1100, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Happy Patients</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          {['Golden Retriever', 'Tabby Cat', 'French Bulldog', 'Persian Cat', 'Labrador', 'Corgi'].map((label, i) => (
            <motion.div key={i} whileHover={{ scale: 1.03 }} style={{ height: i % 2 === 0 ? '250px' : '200px', borderRadius: '16px', background: `linear-gradient(${120 + i * 25}deg, ${colors.teal}60, ${colors.coral}40)`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '14px', fontWeight: 500 }}>{label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Hours */}
      <section style={{ padding: '100px 20px', background: '#fff' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Hours & Location</h2>
          </motion.div>
          {hours.map((h, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 0', borderBottom: '1px solid #eee' }}>
              <span style={{ fontWeight: 600, color: colors.dark }}>{h.day}</span>
              <span style={{ color: h.day === 'Emergency' ? colors.coral : colors.muted, fontWeight: h.day === 'Emergency' ? 700 : 400 }}>{h.time}</span>
            </div>
          ))}
          <div style={{ marginTop: '32px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[{ icon: <FiMapPin />, text: '123 Pet Care Lane, Anytown, USA' }, { icon: <FiPhone />, text: '(555) 987-6543' }, { icon: <FiMail />, text: 'hello@pawsandcare.vet' }].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: colors.dark, fontSize: '14px' }}>{item.icon} {item.text}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section style={{ padding: '100px 20px', background: colors.cream }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 800, color: colors.dark }}>Book an Appointment</h2>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '14px', background: '#fff', padding: '36px', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
            <input placeholder="Your Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ padding: '14px', borderRadius: '10px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px' }} />
            <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ padding: '14px', borderRadius: '10px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px' }} />
            <input placeholder="Pet's Name & Species" value={form.pet} onChange={e => setForm({ ...form, pet: e.target.value })} style={{ padding: '14px', borderRadius: '10px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px' }} />
            <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} style={{ padding: '14px', borderRadius: '10px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px' }} />
            <textarea placeholder="Reason for visit" rows={3} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ padding: '14px', borderRadius: '10px', border: '1px solid #ddd', fontFamily: fonts.body, fontSize: '14px', resize: 'vertical' }} />
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ padding: '16px', borderRadius: '10px', background: colors.teal, color: '#fff', fontFamily: fonts.body, fontSize: '15px', fontWeight: 700, border: 'none', cursor: 'pointer' }}>Book Now</motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', background: colors.dark, textAlign: 'center' }}>
        <div style={{ fontSize: '28px', marginBottom: '8px' }}>🐾</div>
        <div style={{ fontFamily: fonts.heading, fontSize: '22px', fontWeight: 800, color: '#fff', marginBottom: '12px' }}>Paws & Care Veterinary</div>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '13px' }}>© 2024 Paws & Care. All rights reserved.</p>
      </footer>
    </div>
  );
}
