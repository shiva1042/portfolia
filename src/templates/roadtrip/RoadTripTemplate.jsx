import React from 'react';
import { motion } from 'framer-motion';
import { FiMap, FiNavigation, FiCamera, FiMusic, FiSend, FiTruck, FiStar, FiMapPin, FiCompass, FiClock } from 'react-icons/fi';

const colors = { desert: '#C2956B', teal: '#2A9D8F', red: '#C41E3A', dark: '#1A1A1A' };
const fonts = { heading: "'Montserrat', sans-serif", body: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

const tripStatus = { route: 'Pacific Coast Highway', day: 'Day 14', miles: '1,847 mi', state: 'California' };

const stories = [
  { title: 'Route 66 Revival', excerpt: 'From Chicago to Santa Monica, chasing the ghost of old America across cracked asphalt and neon signs.', miles: '2,448 mi', gradient: `linear-gradient(135deg, ${colors.red}, ${colors.desert})` },
  { title: 'Blue Ridge Parkway', excerpt: 'Mountain curves, misty mornings, and the smell of pine at every overlook from Virginia to Carolina.', miles: '469 mi', gradient: `linear-gradient(135deg, ${colors.teal}, ${colors.dark})` },
  { title: 'Desert Southwest Loop', excerpt: 'Monument Valley, Grand Canyon, Joshua Tree — the raw beauty of the American desert laid bare.', miles: '1,920 mi', gradient: `linear-gradient(135deg, ${colors.desert}, ${colors.red})` },
];

const stops = ['Grand Canyon', 'Yellowstone', 'Big Sur', 'Moab', 'Glacier NP', 'Olympic Peninsula'];
const gear = [
  { item: 'Vehicle', detail: '2019 Ford Transit Custom Build' },
  { item: 'Solar', detail: '400W Panel + 200Ah Lithium' },
  { item: 'Kitchen', detail: 'Dual-burner stove & cooler' },
  { item: 'Sleep', detail: 'Queen platform bed & down quilt' },
];

const playlist = ['Born to Be Wild', 'Take It Easy', 'On the Road Again', 'Life Is a Highway', 'Ramblin Man', 'Free Fallin'];

const Section = ({ children, bg, style }) => (
  <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={stagger} style={{ padding: '80px 20px', background: bg || '#F5F0EB', ...style }}>
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>{children}</div>
  </motion.section>
);

const Heading = ({ children, color }) => (
  <motion.h2 variants={fadeUp} style={{ fontFamily: fonts.heading, fontSize: '2.2rem', color: color || colors.dark, marginBottom: 40, textAlign: 'center', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 2 }}>{children}</motion.h2>
);

const RoadTripTemplate = () => (
  <div style={{ fontFamily: fonts.body, color: colors.dark, background: '#F5F0EB' }}>
    {/* Hero */}
    <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: `linear-gradient(135deg, ${colors.dark} 0%, #3a2a1a 50%, ${colors.desert} 100%)`, textAlign: 'center', padding: 20 }}>
      <motion.div initial={{ rotate: -180, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} transition={{ delay: 0.3, duration: 0.8 }}><FiNavigation size={60} color={colors.red} /></motion.div>
      <motion.h1 initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} style={{ fontFamily: fonts.heading, fontSize: '3.5rem', color: '#fff', fontWeight: 900, marginTop: 20, textTransform: 'uppercase', letterSpacing: 4 }}>Open Road Adventures</motion.h1>
      <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.7 }} style={{ color: colors.desert, marginTop: 12, fontSize: '1.2rem' }}>Life is too short for the same route twice</motion.p>
      <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ marginTop: 36, padding: '14px 40px', background: colors.red, color: '#fff', border: 'none', borderRadius: 4, fontSize: '1rem', fontFamily: fonts.body, cursor: 'pointer', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 2 }}>View Trips</motion.button>
    </motion.section>

    {/* Current Trip */}
    <Section bg={colors.dark}>
      <Heading color="#fff">Current Trip</Heading>
      <motion.div variants={fadeUp} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 20 }}>
        {[{ icon: FiMap, label: 'Route', val: tripStatus.route }, { icon: FiClock, label: 'Progress', val: tripStatus.day }, { icon: FiNavigation, label: 'Distance', val: tripStatus.miles }, { icon: FiMapPin, label: 'Location', val: tripStatus.state }].map((s, i) => (
          <motion.div key={i} variants={fadeUp} style={{ background: '#2a2a2a', padding: 24, borderRadius: 8, textAlign: 'center', borderTop: `3px solid ${colors.red}` }}>
            <s.icon size={28} color={colors.desert} />
            <p style={{ color: '#999', fontSize: '0.8rem', marginTop: 10, textTransform: 'uppercase', letterSpacing: 2 }}>{s.label}</p>
            <p style={{ color: '#fff', fontWeight: 700, marginTop: 6, fontFamily: fonts.heading }}>{s.val}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>

    {/* Route Map */}
    <Section>
      <Heading>Route Map</Heading>
      <motion.div variants={fadeUp} style={{ height: 320, borderRadius: 12, background: `linear-gradient(135deg, ${colors.teal}44, ${colors.desert}44)`, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `2px dashed ${colors.desert}` }}>
        <div style={{ textAlign: 'center' }}><FiCompass size={48} color={colors.teal} /><p style={{ marginTop: 12, color: colors.dark, opacity: 0.6 }}>Interactive map coming soon</p></div>
      </motion.div>
    </Section>

    {/* Trip Stories */}
    <Section bg={colors.dark}>
      <Heading color="#fff">Trip Stories</Heading>
      <motion.div variants={stagger} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
        {stories.map((s, i) => (
          <motion.div key={i} variants={fadeUp} whileHover={{ y: -6 }} style={{ background: s.gradient, borderRadius: 12, padding: 32, color: '#fff' }}>
            <h3 style={{ fontFamily: fonts.heading, fontSize: '1.4rem', fontWeight: 800, marginBottom: 12 }}>{s.title}</h3>
            <p style={{ lineHeight: 1.7, opacity: 0.9, marginBottom: 16 }}>{s.excerpt}</p>
            <p style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}><FiNavigation size={14} /> {s.miles}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>

    {/* Must-Visit Stops */}
    <Section>
      <Heading>Must-Visit Stops</Heading>
      <motion.div variants={stagger} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 16 }}>
        {stops.map((s, i) => (
          <motion.div key={i} variants={fadeUp} whileHover={{ scale: 1.05 }} style={{ padding: 20, background: colors.dark, borderRadius: 10, textAlign: 'center', color: '#fff', cursor: 'pointer' }}>
            <FiMapPin size={22} color={colors.red} />
            <p style={{ marginTop: 10, fontWeight: 600, fontFamily: fonts.heading, fontSize: '0.9rem' }}>{s}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>

    {/* Vehicle & Gear */}
    <Section bg={colors.desert}>
      <Heading color="#fff">Vehicle & Gear</Heading>
      <motion.div variants={stagger} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 18 }}>
        {gear.map((g, i) => (
          <motion.div key={i} variants={fadeUp} style={{ background: 'rgba(255,255,255,0.2)', padding: 24, borderRadius: 10, color: '#fff' }}>
            <FiTruck size={22} color={colors.dark} />
            <p style={{ fontWeight: 700, marginTop: 10, fontFamily: fonts.heading }}>{g.item}</p>
            <p style={{ opacity: 0.85, marginTop: 6, fontSize: '0.9rem' }}>{g.detail}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>

    {/* Photo Gallery */}
    <Section bg={colors.dark}>
      <Heading color="#fff">Photo Gallery</Heading>
      <motion.div variants={stagger} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14 }}>
        {[1, 2, 3, 4, 5, 6].map(n => (
          <motion.div key={n} variants={fadeUp} whileHover={{ scale: 1.04 }} style={{ height: 180, borderRadius: 10, background: `linear-gradient(${n * 60}deg, ${colors.desert}, ${colors.teal})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FiCamera size={28} color="#fff" />
          </motion.div>
        ))}
      </motion.div>
    </Section>

    {/* Playlist */}
    <Section>
      <Heading>Road Trip Playlist</Heading>
      <motion.div variants={stagger} style={{ maxWidth: 500, margin: '0 auto' }}>
        {playlist.map((song, i) => (
          <motion.div key={i} variants={fadeUp} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 0', borderBottom: `1px solid ${colors.desert}44` }}>
            <FiMusic size={18} color={colors.red} />
            <span style={{ fontWeight: 500 }}>{song}</span>
            <span style={{ marginLeft: 'auto', opacity: 0.4, fontSize: '0.85rem' }}>#{i + 1}</span>
          </motion.div>
        ))}
      </motion.div>
    </Section>

    {/* Contact */}
    <Section bg={colors.dark}>
      <Heading color="#fff">Get in Touch</Heading>
      <motion.form variants={fadeUp} onSubmit={e => e.preventDefault()} style={{ display: 'flex', gap: 12, maxWidth: 500, margin: '0 auto', flexWrap: 'wrap', justifyContent: 'center' }}>
        <input placeholder="Your email" style={{ flex: 1, minWidth: 220, padding: '14px 20px', borderRadius: 6, border: 'none', fontFamily: fonts.body, fontSize: '1rem' }} />
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ padding: '14px 28px', background: colors.red, color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer', fontFamily: fonts.body, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}><FiSend /> Send</motion.button>
      </motion.form>
    </Section>

    {/* Footer */}
    <footer style={{ background: colors.dark, color: '#fff', textAlign: 'center', padding: '40px 20px', borderTop: `2px solid ${colors.red}` }}>
      <FiNavigation size={24} color={colors.desert} />
      <p style={{ fontFamily: fonts.heading, fontWeight: 800, fontSize: '1.1rem', marginTop: 10, textTransform: 'uppercase', letterSpacing: 2 }}>Open Road Adventures</p>
      <p style={{ marginTop: 8, opacity: 0.5, fontSize: '0.85rem' }}>Keep moving. Keep exploring.</p>
      <p style={{ marginTop: 16, opacity: 0.3, fontSize: '0.75rem' }}>&copy; 2026 Open Road Adventures. All rights reserved.</p>
    </footer>
  </div>
);

export default RoadTripTemplate;
