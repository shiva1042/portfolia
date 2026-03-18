import React from 'react';
import { motion } from 'framer-motion';
import { FiPhone, FiMail, FiMapPin, FiClock, FiGift, FiCalendar, FiStar, FiSend } from 'react-icons/fi';

const colors = { gold: '#C9B980', sage: '#7C9070', cream: '#FAF6F0', dark: '#2C2C2C' };
const fonts = { heading: "'Playfair Display', serif", body: "'Raleway', sans-serif" };
const fade = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

const Section = ({ children, bg, style }) => (
  <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={stagger}
    style={{ padding: '80px 20px', background: bg || colors.cream, ...style }}>
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>{children}</div>
  </motion.section>
);

const Heading = ({ children, color }) => (
  <motion.h2 variants={fade} style={{ fontFamily: fonts.heading, fontSize: '2.2rem', color: color || colors.dark, textAlign: 'center', marginBottom: 40 }}>
    {children}
  </motion.h2>
);

const treatments = [
  { name: 'Therapeutic Massage', price: '$95 / 60 min', desc: 'Deep tissue and Swedish techniques for total relaxation.' },
  { name: 'Luxury Facial', price: '$120 / 75 min', desc: 'Customized facial with organic products and LED therapy.' },
  { name: 'Detox Body Wrap', price: '$110 / 60 min', desc: 'Purifying wrap with mineral-rich clay and essential oils.' },
  { name: 'Manicure & Pedicure', price: '$75 / 90 min', desc: 'Complete nail care with hot stone massage and paraffin.' },
  { name: 'Aromatherapy Session', price: '$85 / 50 min', desc: 'Essential oil therapy tailored to your wellness needs.' },
  { name: 'Couples Package', price: '$250 / 120 min', desc: 'Side-by-side massage, champagne, and private suite.' },
];

const packages = [
  { tier: 'Serenity', price: '$180', features: ['60-min massage', 'Express facial', 'Herbal tea service', 'Robe & slippers'] },
  { tier: 'Harmony', price: '$320', features: ['90-min massage', 'Luxury facial', 'Body scrub', 'Lunch included', 'Full-day access'] },
  { tier: 'Bliss', price: '$480', features: ['120-min massage', 'Facial & body wrap', 'Manicure & pedicure', 'Gourmet lunch', 'Private suite', 'Take-home kit'] },
];

const testimonials = [
  { name: 'Olivia M.', text: 'An absolute sanctuary. The Harmony package was the most restorative experience of my life.' },
  { name: 'Daniel K.', text: 'The couples package made our anniversary unforgettable. Impeccable attention to detail.' },
  { name: 'Priya S.', text: 'I come monthly for the facial. My skin has never looked better. The staff are wonderful.' },
];

const galleryGradients = ['linear-gradient(135deg,#C9B980,#e8dcc0)', 'linear-gradient(135deg,#7C9070,#b5c9a8)', 'linear-gradient(135deg,#2C2C2C,#7C9070)',
  'linear-gradient(135deg,#C9B980,#7C9070)', 'linear-gradient(135deg,#e8dcc0,#C9B980)', 'linear-gradient(135deg,#7C9070,#2C2C2C)'];

const SpaTemplate = () => (
  <div style={{ fontFamily: fonts.body, color: colors.dark, background: colors.cream }}>
    {/* Hero */}
    <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}
      style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column',
        background: `linear-gradient(135deg, ${colors.cream}, #efe9df)`, textAlign: 'center', padding: 20 }}>
      <motion.div initial={{ width: 0 }} animate={{ width: 60 }} transition={{ delay: 0.4, duration: 0.8 }}
        style={{ height: 2, background: colors.gold, marginBottom: 24 }} />
      <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(2.5rem,6vw,4rem)', color: colors.dark, margin: '0 0 12px' }}>Tranquil Waters</h1>
      <p style={{ fontSize: '1.2rem', color: colors.gold, letterSpacing: 4, textTransform: 'uppercase' }}>Day Spa & Wellness Center</p>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
        style={{ marginTop: 28, maxWidth: 500, lineHeight: 1.8, color: '#555' }}>
        Escape the everyday. Restore your body, calm your mind, and renew your spirit in our serene sanctuary.
      </motion.p>
    </motion.section>

    {/* About */}
    <Section bg="#fff">
      <Heading>Our Philosophy</Heading>
      <motion.p variants={fade} style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto', lineHeight: 1.9, fontSize: '1.05rem' }}>
        Tranquil Waters was founded on the belief that wellness is not a luxury — it is essential. Our therapists blend ancient healing traditions with modern techniques, using only organic and sustainably sourced products. Every visit is a journey inward.
      </motion.p>
    </Section>

    {/* Treatments */}
    <Section bg={colors.cream}>
      <Heading>Our Treatments</Heading>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 20 }}>
        {treatments.map(t => (
          <motion.div key={t.name} variants={fade} whileHover={{ y: -4 }}
            style={{ background: '#fff', borderRadius: 12, padding: 28, borderBottom: `3px solid ${colors.gold}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '1.15rem', color: colors.dark }}>{t.name}</h3>
              <span style={{ color: colors.gold, fontFamily: fonts.heading, fontSize: '1rem', whiteSpace: 'nowrap' }}>{t.price}</span>
            </div>
            <p style={{ lineHeight: 1.7, fontSize: '0.95rem', color: '#555' }}>{t.desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* Packages */}
    <Section bg="#fff">
      <Heading>Spa Packages</Heading>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 24 }}>
        {packages.map((p, i) => (
          <motion.div key={p.tier} variants={fade} whileHover={{ y: -6 }}
            style={{ background: i === 1 ? colors.dark : colors.cream, color: i === 1 ? colors.cream : colors.dark,
              borderRadius: 16, padding: 36, textAlign: 'center', border: i === 1 ? 'none' : `1px solid ${colors.gold}44` }}>
            <h3 style={{ fontFamily: fonts.heading, fontSize: '1.4rem', marginBottom: 8 }}>{p.tier}</h3>
            <p style={{ fontFamily: fonts.heading, fontSize: '2rem', color: colors.gold, marginBottom: 20 }}>{p.price}</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {p.features.map(f => (
                <li key={f} style={{ padding: '8px 0', borderBottom: `1px solid ${i === 1 ? '#444' : '#ddd'}`, fontSize: '0.95rem' }}>
                  <FiStar style={{ marginRight: 6, color: colors.gold, verticalAlign: 'middle' }} />{f}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* Gallery */}
    <Section bg={colors.cream}>
      <Heading>Our Space</Heading>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 16 }}>
        {galleryGradients.map((g, i) => (
          <motion.div key={i} variants={fade} whileHover={{ scale: 1.03 }}
            style={{ background: g, borderRadius: 12, height: 220, cursor: 'pointer' }} />
        ))}
      </div>
    </Section>

    {/* Testimonials */}
    <Section bg="#fff">
      <Heading>Guest Experiences</Heading>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 24 }}>
        {testimonials.map(t => (
          <motion.div key={t.name} variants={fade} style={{ background: colors.cream, borderRadius: 12, padding: 28, borderLeft: `4px solid ${colors.gold}` }}>
            <p style={{ lineHeight: 1.8, fontStyle: 'italic', marginBottom: 12 }}>"{t.text}"</p>
            <p style={{ fontFamily: fonts.heading, color: colors.gold }}>— {t.name}</p>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* Gift Cards */}
    <Section bg={`linear-gradient(135deg, ${colors.dark}, #3a3a3a)`}>
      <Heading color={colors.gold}>Gift Cards</Heading>
      <motion.div variants={fade} style={{ textAlign: 'center', maxWidth: 550, margin: '0 auto' }}>
        <FiGift style={{ fontSize: '3rem', color: colors.gold, marginBottom: 16 }} />
        <p style={{ color: colors.cream, lineHeight: 1.8, marginBottom: 24 }}>
          Give the gift of tranquility. Our gift cards are available in any amount and never expire. Perfect for birthdays, anniversaries, or simply saying thank you.
        </p>
        <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          style={{ padding: '14px 36px', background: colors.gold, color: colors.dark, border: 'none', borderRadius: 8, fontFamily: fonts.heading, fontSize: '1.1rem', cursor: 'pointer' }}>
          Purchase a Gift Card
        </motion.button>
      </motion.div>
    </Section>

    {/* Booking Form */}
    <Section bg={colors.cream}>
      <Heading>Book Your Visit</Heading>
      <motion.form variants={fade} onSubmit={e => e.preventDefault()} style={{ maxWidth: 500, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {['Full Name', 'Email Address', 'Phone Number'].map(ph => (
          <input key={ph} placeholder={ph} style={{ padding: 14, borderRadius: 8, border: `1px solid ${colors.gold}66`, fontFamily: fonts.body, fontSize: '1rem', outline: 'none', background: '#fff' }} />
        ))}
        <select style={{ padding: 14, borderRadius: 8, border: `1px solid ${colors.gold}66`, fontFamily: fonts.body, fontSize: '1rem', background: '#fff' }}>
          <option>Select Treatment</option>
          {treatments.map(t => <option key={t.name}>{t.name}</option>)}
        </select>
        <input type="date" style={{ padding: 14, borderRadius: 8, border: `1px solid ${colors.gold}66`, fontFamily: fonts.body, fontSize: '1rem', background: '#fff' }} />
        <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
          style={{ padding: 16, background: colors.sage, color: '#fff', border: 'none', borderRadius: 8, fontFamily: fonts.heading, fontSize: '1.1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
          <FiCalendar /> Request Appointment
        </motion.button>
      </motion.form>
    </Section>

    {/* Hours */}
    <Section bg="#fff">
      <Heading>Hours & Location</Heading>
      <motion.div variants={fade} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))', gap: 32, textAlign: 'center' }}>
        <div>
          <FiClock style={{ fontSize: '2rem', color: colors.gold, marginBottom: 12 }} />
          <h3 style={{ fontFamily: fonts.heading, marginBottom: 12 }}>Hours</h3>
          <p style={{ lineHeight: 2 }}>Monday – Friday: 9 AM – 8 PM<br />Saturday: 9 AM – 6 PM<br />Sunday: 10 AM – 5 PM</p>
        </div>
        <div>
          <FiMapPin style={{ fontSize: '2rem', color: colors.gold, marginBottom: 12 }} />
          <h3 style={{ fontFamily: fonts.heading, marginBottom: 12 }}>Location</h3>
          <p style={{ lineHeight: 2 }}>128 Serenity Boulevard<br />Willow Creek, CA 94025<br />Free parking available</p>
        </div>
      </motion.div>
    </Section>

    {/* Footer */}
    <footer style={{ background: colors.dark, color: colors.cream, padding: '50px 20px', textAlign: 'center' }}>
      <h3 style={{ fontFamily: fonts.heading, fontSize: '1.6rem', marginBottom: 16, color: colors.gold }}>Tranquil Waters Day Spa</h3>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginBottom: 20, flexWrap: 'wrap', fontSize: '0.95rem' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><FiPhone /> (555) 234-5678</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><FiMail /> info@tranquilwaters.com</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><FiMapPin /> 128 Serenity Blvd</span>
      </div>
      <p style={{ fontSize: '0.85rem', opacity: 0.6 }}>© 2026 Tranquil Waters Day Spa. Your sanctuary awaits.</p>
    </footer>
  </div>
);

export default SpaTemplate;
