import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiInstagram,
  FiDribbble,
  FiTwitter,
  FiArrowRight,
  FiStar,
  FiAward,
  FiShoppingCart,
  FiSend,
  FiEye,
  FiHeart,
  FiUser,
  FiMessageCircle,
  FiCalendar,
  FiExternalLink,
} from 'react-icons/fi';

const colors = {
  dark: '#1a1a1a',
  coral: '#ff6b6b',
  yellow: '#feca57',
  cyan: '#48dbfb',
  pink: '#ff9ff3',
  white: '#ffffff',
  lightGray: '#f0f0f0',
  midGray: '#2d2d2d',
};

const fonts = {
  heading: "'Playfair Display', serif",
  body: "'Poppins', sans-serif",
};

const portfolioItems = [
  { id: 1, title: 'Neon Dreams', category: 'Illustration', img: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=500&h=600&fit=crop', height: 360 },
  { id: 2, title: 'Urban Pulse', category: 'Photography', img: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=500&h=400&fit=crop', height: 260 },
  { id: 3, title: 'Abstract Flow', category: 'Graphic Design', img: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=500&h=500&fit=crop', height: 320 },
  { id: 4, title: 'Color Burst', category: 'Illustration', img: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=500&h=600&fit=crop', height: 380 },
  { id: 5, title: 'Digital Garden', category: '3D Art', img: 'https://images.unsplash.com/photo-1482160549825-59d1b23cb208?w=500&h=400&fit=crop', height: 250 },
  { id: 6, title: 'Splash Theory', category: 'Graphic Design', img: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=500&h=500&fit=crop', height: 320 },
  { id: 7, title: 'Prism Identity', category: 'Branding', img: 'https://images.unsplash.com/photo-1536924940564-05a0da34ac87?w=500&h=400&fit=crop', height: 270 },
  { id: 8, title: 'Vivid Escape', category: '3D Art', img: 'https://images.unsplash.com/photo-1549289524-06cf8837ace5?w=500&h=600&fit=crop', height: 360 },
];

const categories = ['All', 'Illustration', 'Graphic Design', '3D Art', 'Photography', 'Branding'];

const processSteps = [
  { step: 1, title: 'Ideate', description: 'Brainstorm wild ideas and explore endless possibilities.', color: colors.coral, icon: '💡' },
  { step: 2, title: 'Sketch', description: 'Rough concepts take shape through rapid sketching.', color: colors.yellow, icon: '✏️' },
  { step: 3, title: 'Create', description: 'Bring the vision to life with digital mastery.', color: colors.cyan, icon: '🎨' },
  { step: 4, title: 'Polish', description: 'Refine every pixel until perfection is reached.', color: colors.pink, icon: '✨' },
];

const skills = [
  { name: 'Photoshop', level: 95, size: 130, color: colors.coral },
  { name: 'Illustrator', level: 90, size: 115, color: colors.yellow },
  { name: 'Figma', level: 88, size: 110, color: colors.cyan },
  { name: 'Blender', level: 80, size: 100, color: colors.pink },
  { name: 'After Effects', level: 85, size: 108, color: colors.coral },
  { name: 'Procreate', level: 92, size: 120, color: colors.yellow },
];

const exhibitions = [
  { year: '2025', title: 'Digital Horizons Solo Show', venue: 'MOMA PS1, New York', type: 'Exhibition', color: colors.coral },
  { year: '2024', title: 'Best Digital Artist Award', venue: 'Awwwards Conference, Amsterdam', type: 'Award', color: colors.yellow },
  { year: '2024', title: 'Chromatic Visions Group Exhibit', venue: 'Saatchi Gallery, London', type: 'Exhibition', color: colors.cyan },
  { year: '2023', title: 'Rising Star in Illustration', venue: 'Adobe MAX, Los Angeles', type: 'Award', color: colors.pink },
  { year: '2023', title: 'Spectrum of Light Installation', venue: 'Art Basel, Miami', type: 'Exhibition', color: colors.coral },
  { year: '2022', title: 'Featured Artist of the Year', venue: 'Behance Portfolio Reviews', type: 'Award', color: colors.yellow },
];

const testimonials = [
  { name: 'Aria Nakamura', role: 'Creative Director, Ogilvy', quote: 'Luna transforms abstract concepts into visual masterpieces. Her work on our campaign was nothing short of breathtaking.', color: colors.coral },
  { name: 'Marcus Chen', role: 'Founder, PixelForge Studios', quote: 'The energy and emotion Luna brings to every project is unmatched. She delivered beyond our wildest expectations.', color: colors.cyan },
  { name: 'Isabelle Moreau', role: 'Art Curator, Galerie Vivienne', quote: 'A truly visionary talent. Luna\'s exhibition was the most talked-about show of the season.', color: colors.pink },
];

const shopItems = [
  { id: 1, title: 'Neon Dreams Print', size: '24x36 in', price: 120, img: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=300&h=400&fit=crop' },
  { id: 2, title: 'Abstract Flow Canvas', size: '30x30 in', price: 250, img: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=300&h=400&fit=crop' },
  { id: 3, title: 'Color Burst Limited Ed.', size: '18x24 in', price: 180, img: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=300&h=400&fit=crop' },
  { id: 4, title: 'Splash Theory Poster', size: '20x28 in', price: 85, img: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=300&h=400&fit=crop' },
];

const splatters = [
  { top: '10%', left: '5%', size: 180, color: 'rgba(255,107,107,0.15)', rotation: 30 },
  { top: '60%', right: '8%', size: 220, color: 'rgba(254,202,87,0.12)', rotation: -45 },
  { bottom: '15%', left: '15%', size: 150, color: 'rgba(72,219,251,0.1)', rotation: 60 },
  { top: '30%', right: '20%', size: 120, color: 'rgba(255,159,243,0.12)', rotation: -20 },
];

const SectionTitle = ({ children, color = colors.coral }) => (
  <motion.h2
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
    style={{
      fontFamily: fonts.heading,
      fontSize: 'clamp(2rem, 5vw, 3.5rem)',
      fontWeight: 700,
      color: colors.white,
      textAlign: 'center',
      marginBottom: 16,
      position: 'relative',
      display: 'inline-block',
    }}
  >
    {children}
    <span
      style={{
        position: 'absolute',
        bottom: -6,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '60%',
        height: 4,
        background: `linear-gradient(90deg, ${color}, ${colors.yellow})`,
        borderRadius: 2,
      }}
    />
  </motion.h2>
);

const PaintSplatter = ({ style, size, color, rotation }) => (
  <div
    style={{
      position: 'absolute',
      width: size,
      height: size,
      borderRadius: '50% 40% 60% 30% / 40% 50% 30% 60%',
      background: color,
      filter: 'blur(30px)',
      transform: `rotate(${rotation}deg)`,
      pointerEvents: 'none',
      ...style,
    }}
  />
);

const CreativeTemplate = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [showcaseIndex, setShowcaseIndex] = useState(0);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [hoveredShop, setHoveredShop] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    const interval = setInterval(() => {
      setShowcaseIndex((prev) => (prev + 1) % portfolioItems.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const filteredItems =
    activeFilter === 'All'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeFilter);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div style={{ background: colors.dark, color: colors.white, fontFamily: fonts.body, overflowX: 'hidden', minHeight: '100vh' }}>
      {/* ===== HERO SECTION ===== */}
      <section
        style={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px 20px',
          overflow: 'hidden',
        }}
      >
        {splatters.map((sp, i) => (
          <PaintSplatter key={i} style={{ top: sp.top, left: sp.left, right: sp.right, bottom: sp.bottom }} size={sp.size} color={sp.color} rotation={sp.rotation} />
        ))}

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 0 }}
        >
          <div
            style={{
              width: 'clamp(280px, 60vw, 600px)',
              height: 'clamp(280px, 60vw, 600px)',
              borderRadius: '50%',
              background: `radial-gradient(circle, rgba(255,107,107,0.08) 0%, rgba(72,219,251,0.04) 50%, transparent 70%)`,
            }}
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            fontFamily: fonts.heading,
            fontSize: 'clamp(3rem, 10vw, 8rem)',
            fontWeight: 900,
            letterSpacing: '0.05em',
            WebkitTextStroke: `2px ${colors.coral}`,
            color: 'transparent',
            textAlign: 'center',
            lineHeight: 1,
            zIndex: 1,
            userSelect: 'none',
          }}
        >
          CREATIVE
          <br />
          <span style={{ WebkitTextStroke: `2px ${colors.cyan}` }}>STUDIO</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          style={{
            fontFamily: fonts.body,
            fontSize: 'clamp(1rem, 2.5vw, 1.5rem)',
            fontWeight: 300,
            color: colors.lightGray,
            marginTop: 24,
            zIndex: 1,
            textAlign: 'center',
          }}
        >
          <span style={{ color: colors.yellow, fontWeight: 600 }}>Luna Creative</span> — Artist / Designer / Dreamer
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          style={{ marginTop: 50, zIndex: 1, position: 'relative', width: 'clamp(200px, 40vw, 400px)', height: 'clamp(150px, 30vw, 300px)' }}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={showcaseIndex}
              src={portfolioItems[showcaseIndex].img}
              alt={portfolioItems[showcaseIndex].title}
              initial={{ opacity: 0, rotate: -5, scale: 0.9 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 5, scale: 0.9 }}
              transition={{ duration: 0.6 }}
              style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                borderRadius: 16,
                border: `3px solid ${colors.coral}`,
                boxShadow: `0 20px 60px rgba(255,107,107,0.2)`,
              }}
            />
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          style={{ marginTop: 40, display: 'flex', gap: 20, zIndex: 1 }}
        >
          {[
            { icon: <FiInstagram size={20} />, color: colors.pink },
            { icon: <FiDribbble size={20} />, color: colors.coral },
            { icon: <FiTwitter size={20} />, color: colors.cyan },
          ].map((social, i) => (
            <motion.a
              key={i}
              whileHover={{ scale: 1.2, y: -3 }}
              style={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                border: `2px solid ${social.color}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: social.color,
                cursor: 'pointer',
                textDecoration: 'none',
              }}
            >
              {social.icon}
            </motion.a>
          ))}
        </motion.div>
      </section>

      {/* ===== ABOUT SECTION ===== */}
      <section style={{ padding: 'clamp(60px, 10vw, 120px) clamp(20px, 5vw, 80px)', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <SectionTitle color={colors.cyan}>About Me</SectionTitle>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 60, alignItems: 'center' }}>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{ flex: '1 1 300px', position: 'relative' }}
          >
            <div
              style={{
                position: 'absolute',
                top: -15,
                left: -15,
                width: '100%',
                height: '100%',
                border: `3px solid ${colors.yellow}`,
                borderRadius: 16,
                zIndex: 0,
              }}
            />
            <img
              src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&h=500&fit=crop"
              alt="Luna Creative"
              style={{
                width: '100%',
                maxWidth: 400,
                height: 'auto',
                borderRadius: 16,
                position: 'relative',
                zIndex: 1,
                objectFit: 'cover',
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: -20,
                right: -20,
                width: 100,
                height: 100,
                borderRadius: '50% 30% 50% 70%',
                background: `linear-gradient(135deg, ${colors.coral}, ${colors.pink})`,
                opacity: 0.3,
                filter: 'blur(15px)',
              }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{ flex: '1 1 400px' }}
          >
            <h3 style={{ fontFamily: fonts.heading, fontSize: 'clamp(1.5rem, 3vw, 2rem)', color: colors.coral, marginBottom: 20 }}>
              Where Imagination Meets Pixels
            </h3>
            <p style={{ fontSize: '1rem', lineHeight: 1.8, color: '#b0b0b0', marginBottom: 20 }}>
              I am Luna, a multidisciplinary artist and designer fueled by an unbridled passion for color, form, and storytelling.
              From hand-painted canvases to pixel-perfect digital creations, I breathe life into ideas that dare to be bold.
            </p>
            <p style={{ fontSize: '1rem', lineHeight: 1.8, color: '#b0b0b0', marginBottom: 30 }}>
              With over eight years of creative exploration, I have collaborated with brands like Nike, Spotify, and Adobe
              to craft visual narratives that resonate on a visceral level. My art draws from the chaos of urban landscapes,
              the serenity of nature, and the boundless frontier of imagination.
            </p>
            <div style={{ display: 'flex', gap: 30, flexWrap: 'wrap' }}>
              {[
                { label: 'Projects', value: '200+', color: colors.coral },
                { label: 'Clients', value: '85+', color: colors.yellow },
                { label: 'Awards', value: '12', color: colors.cyan },
              ].map((stat, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: fonts.heading, fontSize: '2rem', fontWeight: 700, color: stat.color }}>{stat.value}</div>
                  <div style={{ fontSize: '0.85rem', color: '#888', marginTop: 4 }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== PORTFOLIO GALLERY ===== */}
      <section style={{ padding: 'clamp(60px, 10vw, 120px) clamp(20px, 5vw, 80px)', maxWidth: 1300, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 50 }}>
          <SectionTitle color={colors.yellow}>Portfolio</SectionTitle>
          <p style={{ color: '#888', fontSize: '1rem', marginTop: 12 }}>A curated selection of my favorite works</p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 40 }}>
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(cat)}
              style={{
                padding: '10px 22px',
                borderRadius: 30,
                border: `2px solid ${activeFilter === cat ? colors.coral : '#444'}`,
                background: activeFilter === cat ? colors.coral : 'transparent',
                color: activeFilter === cat ? colors.dark : '#aaa',
                fontFamily: fonts.body,
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        <motion.div layout style={{ columns: 'clamp(1, 3, 3)', columnCount: 3, columnGap: 20 }}>
          <style>{`
            @media (max-width: 900px) {
              .masonry-grid { column-count: 2 !important; }
            }
            @media (max-width: 560px) {
              .masonry-grid { column-count: 1 !important; }
            }
          `}</style>
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
                style={{
                  breakInside: 'avoid',
                  marginBottom: 20,
                  borderRadius: 12,
                  overflow: 'hidden',
                  position: 'relative',
                  cursor: 'pointer',
                }}
              >
                <img
                  src={item.img}
                  alt={item.title}
                  style={{ width: '100%', height: item.height, objectFit: 'cover', display: 'block' }}
                />
                <motion.div
                  initial={false}
                  animate={{ opacity: hoveredItem === item.id ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, transparent 30%, rgba(26,26,26,0.9) 100%)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: 24,
                  }}
                >
                  <h4 style={{ fontFamily: fonts.heading, fontSize: '1.3rem', color: colors.white, marginBottom: 6 }}>{item.title}</h4>
                  <span style={{ fontSize: '0.8rem', color: colors.yellow, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}>
                    {item.category}
                  </span>
                  <div style={{ display: 'flex', gap: 12, marginTop: 12 }}>
                    <FiEye size={18} color={colors.white} />
                    <FiHeart size={18} color={colors.coral} />
                    <FiExternalLink size={18} color={colors.cyan} />
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* ===== CREATIVE PROCESS ===== */}
      <section style={{ padding: 'clamp(60px, 10vw, 120px) clamp(20px, 5vw, 80px)', background: colors.midGray }}>
        <div style={{ textAlign: 'center', marginBottom: 70 }}>
          <SectionTitle color={colors.pink}>My Creative Process</SectionTitle>
        </div>
        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative' }}>
          {/* Connecting line */}
          <div
            style={{
              position: 'absolute',
              top: 60,
              left: '10%',
              right: '10%',
              height: 4,
              background: `linear-gradient(90deg, ${colors.coral}, ${colors.yellow}, ${colors.cyan}, ${colors.pink})`,
              borderRadius: 2,
              zIndex: 0,
              display: 'none',
            }}
            className="process-line"
          />
          <style>{`
            @media (min-width: 769px) {
              .process-line { display: block !important; }
            }
          `}</style>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 30, position: 'relative', zIndex: 1 }}>
            {processSteps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                style={{
                  flex: '1 1 200px',
                  maxWidth: 240,
                  textAlign: 'center',
                  margin: '0 auto',
                }}
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  style={{
                    width: 100,
                    height: 100,
                    borderRadius: '50%',
                    background: `linear-gradient(135deg, ${step.color}22, ${step.color}44)`,
                    border: `3px solid ${step.color}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 20px',
                    fontSize: '2.2rem',
                  }}
                >
                  {step.icon}
                </motion.div>
                <h4 style={{ fontFamily: fonts.heading, fontSize: '1.4rem', color: step.color, marginBottom: 10 }}>{step.title}</h4>
                <p style={{ fontSize: '0.9rem', color: '#999', lineHeight: 1.6 }}>{step.description}</p>
                {i < processSteps.length - 1 && (
                  <FiArrowRight
                    size={24}
                    color={step.color}
                    style={{ marginTop: 15, display: 'none' }}
                    className="process-arrow-mobile"
                  />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SKILLS SECTION ===== */}
      <section style={{ padding: 'clamp(60px, 10vw, 120px) clamp(20px, 5vw, 80px)', maxWidth: 1000, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <SectionTitle color={colors.coral}>Skills & Tools</SectionTitle>
        </div>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 24,
            minHeight: 350,
          }}
        >
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, type: 'spring', stiffness: 200 }}
              whileHover={{ scale: 1.15, rotate: 5 }}
              style={{
                width: skill.size,
                height: skill.size,
                borderRadius: '50%',
                background: `radial-gradient(circle at 30% 30%, ${skill.color}33, ${skill.color}11)`,
                border: `2px solid ${skill.color}66`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'default',
                position: 'relative',
              }}
            >
              <span style={{ fontFamily: fonts.body, fontSize: skill.size > 110 ? '0.85rem' : '0.75rem', fontWeight: 700, color: skill.color }}>
                {skill.name}
              </span>
              <span style={{ fontSize: '0.7rem', color: '#888', marginTop: 4 }}>{skill.level}%</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== EXHIBITIONS & AWARDS ===== */}
      <section style={{ padding: 'clamp(60px, 10vw, 120px) clamp(20px, 5vw, 80px)', background: colors.midGray }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <SectionTitle color={colors.yellow}>Exhibitions & Awards</SectionTitle>
        </div>
        <div style={{ maxWidth: 800, margin: '0 auto', position: 'relative' }}>
          {/* Vertical timeline line */}
          <div
            style={{
              position: 'absolute',
              left: 20,
              top: 0,
              bottom: 0,
              width: 3,
              background: `linear-gradient(180deg, ${colors.coral}, ${colors.yellow}, ${colors.cyan}, ${colors.pink})`,
              borderRadius: 2,
            }}
          />
          {exhibitions.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 30,
                marginBottom: 40,
                paddingLeft: 50,
                position: 'relative',
              }}
            >
              {/* Dot on timeline */}
              <div
                style={{
                  position: 'absolute',
                  left: 12,
                  top: 6,
                  width: 20,
                  height: 20,
                  borderRadius: '50%',
                  background: item.color,
                  border: `3px solid ${colors.midGray}`,
                }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6, flexWrap: 'wrap' }}>
                  <span
                    style={{
                      fontFamily: fonts.body,
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: colors.dark,
                      background: item.color,
                      padding: '3px 12px',
                      borderRadius: 20,
                      textTransform: 'uppercase',
                    }}
                  >
                    {item.type}
                  </span>
                  <span style={{ fontSize: '0.85rem', color: '#888', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <FiCalendar size={14} /> {item.year}
                  </span>
                </div>
                <h4 style={{ fontFamily: fonts.heading, fontSize: '1.2rem', color: colors.white, marginBottom: 4 }}>{item.title}</h4>
                <p style={{ fontSize: '0.9rem', color: '#999' }}>{item.venue}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section style={{ padding: 'clamp(60px, 10vw, 120px) clamp(20px, 5vw, 80px)', maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <SectionTitle color={colors.cyan}>Kind Words</SectionTitle>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 30, justifyContent: 'center' }}>
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              style={{
                flex: '1 1 300px',
                maxWidth: 360,
                background: colors.midGray,
                borderRadius: 16,
                padding: 32,
                position: 'relative',
                borderTop: `4px solid ${t.color}`,
              }}
            >
              <FiMessageCircle size={28} color={t.color} style={{ marginBottom: 16, opacity: 0.6 }} />
              <p style={{ fontSize: '0.95rem', lineHeight: 1.7, color: '#ccc', fontStyle: 'italic', marginBottom: 24 }}>
                &ldquo;{t.quote}&rdquo;
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    background: `linear-gradient(135deg, ${t.color}, ${colors.dark})`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <FiUser size={18} color={colors.white} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', color: colors.white }}>{t.name}</div>
                  <div style={{ fontSize: '0.75rem', color: '#888' }}>{t.role}</div>
                </div>
              </div>
              {[...Array(5)].map((_, si) => (
                <FiStar key={si} size={12} color={colors.yellow} fill={colors.yellow} style={{ position: 'absolute', top: 32, right: 32 + si * 16 }} />
              ))}
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== SHOP / PRINTS ===== */}
      <section style={{ padding: 'clamp(60px, 10vw, 120px) clamp(20px, 5vw, 80px)', background: colors.midGray }}>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <SectionTitle color={colors.pink}>Shop Prints</SectionTitle>
          <p style={{ color: '#888', fontSize: '1rem', marginTop: 12 }}>Take a piece of art home with you</p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, justifyContent: 'center', maxWidth: 1200, margin: '0 auto' }}>
          {shopItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onMouseEnter={() => setHoveredShop(item.id)}
              onMouseLeave={() => setHoveredShop(null)}
              style={{
                flex: '1 1 250px',
                maxWidth: 280,
                background: colors.dark,
                borderRadius: 16,
                overflow: 'hidden',
                cursor: 'pointer',
                transition: 'transform 0.3s ease',
                transform: hoveredShop === item.id ? 'translateY(-8px)' : 'translateY(0)',
              }}
            >
              <div style={{ position: 'relative', overflow: 'hidden' }}>
                <img
                  src={item.img}
                  alt={item.title}
                  style={{
                    width: '100%',
                    height: 280,
                    objectFit: 'cover',
                    display: 'block',
                    transition: 'transform 0.4s ease',
                    transform: hoveredShop === item.id ? 'scale(1.05)' : 'scale(1)',
                  }}
                />
              </div>
              <div style={{ padding: 20 }}>
                <h4 style={{ fontFamily: fonts.heading, fontSize: '1.1rem', color: colors.white, marginBottom: 6 }}>{item.title}</h4>
                <p style={{ fontSize: '0.8rem', color: '#888', marginBottom: 12 }}>{item.size}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontFamily: fonts.heading, fontSize: '1.3rem', fontWeight: 700, color: colors.yellow }}>${item.price}</span>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: '50%',
                      background: colors.coral,
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <FiShoppingCart size={16} color={colors.white} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== CONTACT SECTION ===== */}
      <section style={{ padding: 'clamp(60px, 10vw, 120px) clamp(20px, 5vw, 80px)', position: 'relative', overflow: 'hidden' }}>
        {/* Paint brush stroke decorations */}
        <div
          style={{
            position: 'absolute',
            top: 40,
            left: -80,
            width: 300,
            height: 80,
            background: `linear-gradient(90deg, ${colors.coral}22, transparent)`,
            borderRadius: '0 60px 60px 0',
            transform: 'rotate(-8deg)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: 60,
            right: -60,
            width: 250,
            height: 60,
            background: `linear-gradient(90deg, transparent, ${colors.cyan}22)`,
            borderRadius: '60px 0 0 60px',
            transform: 'rotate(5deg)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '50%',
            right: 40,
            width: 200,
            height: 50,
            background: `linear-gradient(90deg, transparent, ${colors.yellow}15)`,
            borderRadius: '40px 0 0 40px',
            transform: 'rotate(-3deg)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '30%',
            left: 20,
            width: 160,
            height: 45,
            background: `linear-gradient(90deg, ${colors.pink}18, transparent)`,
            borderRadius: '0 40px 40px 0',
            transform: 'rotate(6deg)',
          }}
        />

        <div style={{ textAlign: 'center', marginBottom: 60, position: 'relative', zIndex: 1 }}>
          <SectionTitle color={colors.coral}>Let&apos;s Create Together</SectionTitle>
          <p style={{ color: '#888', fontSize: '1rem', marginTop: 12 }}>Have an idea? Let&apos;s make something extraordinary.</p>
        </div>

        <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: 50, position: 'relative', zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            style={{ flex: '1 1 300px' }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
              {[
                { icon: <FiMail size={22} />, label: 'Email', value: 'hello@lunacreative.com', color: colors.coral },
                { icon: <FiPhone size={22} />, label: 'Phone', value: '+1 (555) 234-8901', color: colors.cyan },
                { icon: <FiMapPin size={22} />, label: 'Studio', value: 'Brooklyn, New York', color: colors.yellow },
              ].map((info, i) => (
                <motion.div
                  key={i}
                  whileHover={{ x: 8 }}
                  style={{ display: 'flex', alignItems: 'center', gap: 16, cursor: 'default' }}
                >
                  <div
                    style={{
                      width: 50,
                      height: 50,
                      borderRadius: '50%',
                      background: `${info.color}15`,
                      border: `2px solid ${info.color}44`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: info.color,
                      flexShrink: 0,
                    }}
                  >
                    {info.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', color: '#888', marginBottom: 2 }}>{info.label}</div>
                    <div style={{ fontSize: '1rem', color: colors.white, fontWeight: 500 }}>{info.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div style={{ marginTop: 40, display: 'flex', gap: 14 }}>
              {[
                { icon: <FiInstagram size={18} />, color: colors.pink },
                { icon: <FiDribbble size={18} />, color: colors.coral },
                { icon: <FiTwitter size={18} />, color: colors.cyan },
              ].map((s, i) => (
                <motion.a
                  key={i}
                  whileHover={{ scale: 1.15, y: -3 }}
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: '50%',
                    background: `${s.color}15`,
                    border: `2px solid ${s.color}33`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: s.color,
                    cursor: 'pointer',
                    textDecoration: 'none',
                  }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            style={{ flex: '1 1 350px', display: 'flex', flexDirection: 'column', gap: 18 }}
          >
            {[
              { name: 'name', placeholder: 'Your Name', type: 'text' },
              { name: 'email', placeholder: 'Your Email', type: 'email' },
            ].map((field) => (
              <input
                key={field.name}
                type={field.type}
                placeholder={field.placeholder}
                value={formData[field.name]}
                onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                required
                style={{
                  padding: '14px 20px',
                  borderRadius: 12,
                  border: `2px solid #333`,
                  background: colors.midGray,
                  color: colors.white,
                  fontFamily: fonts.body,
                  fontSize: '0.95rem',
                  outline: 'none',
                  transition: 'border-color 0.3s ease',
                }}
                onFocus={(e) => (e.target.style.borderColor = colors.coral)}
                onBlur={(e) => (e.target.style.borderColor = '#333')}
              />
            ))}
            <textarea
              placeholder="Tell me about your project..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
              rows={5}
              style={{
                padding: '14px 20px',
                borderRadius: 12,
                border: `2px solid #333`,
                background: colors.midGray,
                color: colors.white,
                fontFamily: fonts.body,
                fontSize: '0.95rem',
                outline: 'none',
                resize: 'vertical',
                transition: 'border-color 0.3s ease',
              }}
              onFocus={(e) => (e.target.style.borderColor = colors.coral)}
              onBlur={(e) => (e.target.style.borderColor = '#333')}
            />
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              style={{
                padding: '16px 32px',
                borderRadius: 12,
                border: 'none',
                background: `linear-gradient(135deg, ${colors.coral}, ${colors.pink})`,
                color: colors.white,
                fontFamily: fonts.body,
                fontSize: '1rem',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                letterSpacing: '0.5px',
              }}
            >
              <FiSend size={18} /> Send Message
            </motion.button>
          </motion.form>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer
        style={{
          textAlign: 'center',
          padding: '40px 20px',
          borderTop: `1px solid #333`,
          background: colors.midGray,
        }}
      >
        <div style={{ fontFamily: fonts.heading, fontSize: '1.5rem', fontWeight: 700, marginBottom: 10 }}>
          <span style={{ color: colors.coral }}>Luna</span>
          <span style={{ color: colors.white }}> Creative</span>
        </div>
        <p style={{ fontSize: '0.85rem', color: '#666' }}>
          Crafted with passion and a whole lot of color.
        </p>
        <p style={{ fontSize: '0.75rem', color: '#555', marginTop: 8 }}>
          &copy; {new Date().getFullYear()} Luna Creative Studio. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default CreativeTemplate;
