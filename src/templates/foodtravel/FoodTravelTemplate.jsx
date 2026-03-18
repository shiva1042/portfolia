import React from 'react';
import { motion } from 'framer-motion';
import { FiStar, FiMapPin, FiCamera, FiBookOpen, FiSend, FiHeart, FiCoffee, FiAward, FiGlobe, FiMail } from 'react-icons/fi';

const colors = { tomato: '#E63946', olive: '#606C38', cream: '#FEFAE0', dark: '#333333' };
const fonts = { heading: "'Playfair Display', serif", body: "'Poppins', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

const cuisines = [
  { name: 'Italian', emoji: 'Pasta & Beyond', gradient: `linear-gradient(135deg, ${colors.tomato}, #ff8a65)` },
  { name: 'Japanese', emoji: 'Umami Mastery', gradient: `linear-gradient(135deg, #1a1a2e, ${colors.tomato})` },
  { name: 'Mexican', emoji: 'Fire & Flavor', gradient: `linear-gradient(135deg, ${colors.olive}, #ffb703)` },
  { name: 'Thai', emoji: 'Sweet Heat', gradient: `linear-gradient(135deg, #2A9D8F, ${colors.olive})` },
  { name: 'French', emoji: 'Haute Cuisine', gradient: `linear-gradient(135deg, #0A1628, ${colors.tomato})` },
  { name: 'Indian', emoji: 'Spice Symphony', gradient: `linear-gradient(135deg, #ff6b35, ${colors.tomato})` },
];

const dishes = ['Neapolitan Margherita', 'Tokyo Ramen', 'Oaxacan Mole', 'Pad Thai', 'Coq au Vin', 'Butter Chicken'];

const reviews = [
  { restaurant: 'Osteria Francescana', location: 'Modena, Italy', rating: 5, note: 'Three Michelin stars of pure emotion on a plate.' },
  { restaurant: 'Gaggan Anand', location: 'Bangkok, Thailand', rating: 5, note: 'Progressive Indian cuisine that redefines everything you thought you knew.' },
  { restaurant: 'Quintonil', location: 'Mexico City, Mexico', rating: 4, note: 'Modern Mexican with deep roots in indigenous ingredients.' },
];

const recipes = [
  { name: 'Handmade Pasta', time: '45 min', difficulty: 'Medium' },
  { name: 'Green Curry', time: '30 min', difficulty: 'Easy' },
  { name: 'Croissants', time: '4 hours', difficulty: 'Hard' },
];

const guides = ['Street Food Bangkok', 'Wine Regions of France', 'Markets of Marrakech', 'Izakayas of Tokyo'];

const Section = ({ children, bg, style }) => (
  <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={stagger} style={{ padding: '80px 20px', background: bg || colors.cream, ...style }}>
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>{children}</div>
  </motion.section>
);

const Heading = ({ children, color, sub }) => (
  <div style={{ textAlign: 'center', marginBottom: 44 }}>
    {sub && <motion.p variants={fadeUp} style={{ color: colors.tomato, fontFamily: fonts.body, fontSize: '0.85rem', letterSpacing: 3, textTransform: 'uppercase', marginBottom: 8 }}>{sub}</motion.p>}
    <motion.h2 variants={fadeUp} style={{ fontFamily: fonts.heading, fontSize: '2.2rem', color: color || colors.dark, fontWeight: 700 }}>{children}</motion.h2>
  </div>
);

const FoodTravelTemplate = () => (
  <div style={{ fontFamily: fonts.body, color: colors.dark, background: colors.cream }}>
    {/* Hero */}
    <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: `linear-gradient(135deg, ${colors.dark} 0%, ${colors.tomato} 100%)`, textAlign: 'center', padding: 20 }}>
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3 }}><FiCoffee size={58} color={colors.cream} /></motion.div>
      <motion.h1 initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} style={{ fontFamily: fonts.heading, fontSize: '3.2rem', color: colors.cream, fontWeight: 700, marginTop: 20 }}>Flavors Around the World</motion.h1>
      <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.7 }} style={{ color: '#ffb4a2', marginTop: 12, fontSize: '1.2rem' }}>A Food & Travel Blog</motion.p>
      <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} style={{ marginTop: 32, padding: '14px 40px', background: colors.cream, color: colors.tomato, border: 'none', borderRadius: 30, fontSize: '1rem', fontFamily: fonts.body, cursor: 'pointer', fontWeight: 700 }}>Explore Flavors</motion.button>
    </motion.section>

    {/* About */}
    <Section>
      <Heading sub="About">The Foodie Behind the Fork</Heading>
      <motion.div variants={fadeUp} style={{ display: 'flex', gap: 36, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center' }}>
        <div style={{ width: 170, height: 170, borderRadius: '50%', background: `linear-gradient(135deg, ${colors.tomato}, ${colors.olive})`, flexShrink: 0 }} />
        <p style={{ maxWidth: 520, lineHeight: 1.9, fontSize: '1.05rem' }}>I believe the fastest way to understand a culture is through its food. From Michelin-starred restaurants to dusty street carts, I chase flavors across continents and bring the stories — and recipes — back home.</p>
      </motion.div>
    </Section>

    {/* Cuisine Categories */}
    <Section bg={colors.dark}>
      <Heading color={colors.cream} sub="Cuisines">World on a Plate</Heading>
      <motion.div variants={stagger} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 20 }}>
        {cuisines.map((c, i) => (
          <motion.div key={i} variants={fadeUp} whileHover={{ y: -6 }} style={{ background: c.gradient, borderRadius: 14, padding: 32, color: '#fff' }}>
            <h3 style={{ fontFamily: fonts.heading, fontSize: '1.6rem', marginBottom: 8 }}>{c.name}</h3>
            <p style={{ opacity: 0.85 }}>{c.emoji}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>

    {/* Best Dishes */}
    <Section>
      <Heading sub="Gallery">Best Dishes</Heading>
      <motion.div variants={stagger} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 16 }}>
        {dishes.map((d, i) => (
          <motion.div key={i} variants={fadeUp} whileHover={{ scale: 1.04 }} style={{ height: 180, borderRadius: 14, background: `linear-gradient(${i * 60}deg, ${colors.tomato}, ${colors.olive})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer' }}>
            <FiCamera size={26} />
            <p style={{ marginTop: 10, fontFamily: fonts.heading, fontSize: '0.95rem', textAlign: 'center', padding: '0 10px' }}>{d}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>

    {/* Restaurant Reviews */}
    <Section bg={colors.olive}>
      <Heading color={colors.cream} sub="Reviews">Restaurant Reviews</Heading>
      <motion.div variants={stagger} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
        {reviews.map((r, i) => (
          <motion.div key={i} variants={fadeUp} style={{ background: 'rgba(255,255,255,0.15)', borderRadius: 14, padding: 30, color: colors.cream }}>
            <div style={{ display: 'flex', gap: 3, marginBottom: 12 }}>{[...Array(r.rating)].map((_, j) => <FiStar key={j} size={16} color="#FFD700" />)}</div>
            <h3 style={{ fontFamily: fonts.heading, fontSize: '1.3rem', marginBottom: 6 }}>{r.restaurant}</h3>
            <p style={{ display: 'flex', alignItems: 'center', gap: 6, opacity: 0.7, fontSize: '0.85rem', marginBottom: 12 }}><FiMapPin size={14} /> {r.location}</p>
            <p style={{ lineHeight: 1.7, fontStyle: 'italic' }}>{r.note}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>

    {/* Recipes */}
    <Section>
      <Heading sub="Kitchen">Recipes</Heading>
      <motion.div variants={stagger} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 20 }}>
        {recipes.map((r, i) => (
          <motion.div key={i} variants={fadeUp} whileHover={{ y: -4 }} style={{ padding: 28, background: '#fff', borderRadius: 14, borderLeft: `4px solid ${colors.tomato}` }}>
            <FiBookOpen size={24} color={colors.tomato} />
            <h3 style={{ fontFamily: fonts.heading, fontSize: '1.2rem', marginTop: 12, marginBottom: 8 }}>{r.name}</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.6 }}>Time: {r.time} | Difficulty: {r.difficulty}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>

    {/* Travel Food Guide */}
    <Section bg={colors.dark}>
      <Heading color={colors.cream} sub="Guides">Travel Food Guides</Heading>
      <motion.div variants={stagger} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: 16 }}>
        {guides.map((g, i) => (
          <motion.div key={i} variants={fadeUp} whileHover={{ scale: 1.04 }} style={{ padding: 24, background: `linear-gradient(135deg, ${colors.tomato}33, ${colors.olive}33)`, borderRadius: 12, textAlign: 'center', color: colors.cream, cursor: 'pointer', border: `1px solid ${colors.tomato}44` }}>
            <FiGlobe size={24} color={colors.tomato} />
            <p style={{ marginTop: 12, fontFamily: fonts.heading, fontWeight: 600 }}>{g}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>

    {/* Contact */}
    <Section>
      <Heading sub="Connect">Get in Touch</Heading>
      <motion.form variants={fadeUp} onSubmit={e => e.preventDefault()} style={{ maxWidth: 500, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <input placeholder="Your Name" style={{ padding: '14px 20px', borderRadius: 10, border: `2px solid ${colors.olive}44`, fontFamily: fonts.body, fontSize: '1rem', outline: 'none', background: '#fff' }} />
        <input placeholder="Your Email" style={{ padding: '14px 20px', borderRadius: 10, border: `2px solid ${colors.olive}44`, fontFamily: fonts.body, fontSize: '1rem', outline: 'none', background: '#fff' }} />
        <textarea placeholder="Your message..." rows={4} style={{ padding: '14px 20px', borderRadius: 10, border: `2px solid ${colors.olive}44`, fontFamily: fonts.body, fontSize: '1rem', outline: 'none', resize: 'vertical', background: '#fff' }} />
        <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} style={{ padding: '14px', background: colors.tomato, color: '#fff', border: 'none', borderRadius: 10, fontSize: '1rem', fontFamily: fonts.body, cursor: 'pointer', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}><FiSend /> Send Message</motion.button>
      </motion.form>
    </Section>

    {/* Footer */}
    <footer style={{ background: colors.dark, color: colors.cream, textAlign: 'center', padding: '44px 20px' }}>
      <FiHeart size={24} color={colors.tomato} />
      <p style={{ fontFamily: fonts.heading, fontSize: '1.15rem', marginTop: 10 }}>Flavors Around the World</p>
      <p style={{ marginTop: 8, opacity: 0.5, fontSize: '0.85rem' }}>Eat well. Travel often. Tell the story.</p>
      <p style={{ marginTop: 18, opacity: 0.3, fontSize: '0.75rem' }}>&copy; 2026 Flavors Around the World. All rights reserved.</p>
    </footer>
  </div>
);

export default FoodTravelTemplate;
