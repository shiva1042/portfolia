import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCalendar, FiClock, FiMapPin, FiMail, FiUser, FiUsers, FiHeart, FiChevronDown, FiSend, FiX } from 'react-icons/fi';
import { FaHeart, FaRegHeart, FaGlassCheers, FaRing, FaMusic, FaGift, FaQuoteLeft, FaQuoteRight } from 'react-icons/fa';

const COLORS = {
  bg: '#f8e8e0',
  accent: '#d4a373',
  dark: '#8b5e3c',
  white: '#ffffff',
  cream: '#fdf6f0',
  blush: '#f5d5c8',
  rose: '#e8b4a2',
  gold: '#c9956b',
  lightPink: '#fce4ec',
  text: '#5a3825',
  textLight: '#8b7355',
};

const FONTS = {
  script: "'Great Vibes', cursive",
  elegant: "'Cormorant Garamond', serif",
  body: "'Poppins', sans-serif",
};

const WEDDING_DATE = new Date('2026-09-12T16:00:00');

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=500&h=600&fit=crop', alt: 'Couple portrait', height: 600 },
  { src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=500&h=400&fit=crop', alt: 'Wedding ceremony', height: 400 },
  { src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=500&h=500&fit=crop', alt: 'Garden wedding', height: 500 },
  { src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=500&h=400&fit=crop', alt: 'Wedding bouquet', height: 400 },
  { src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=500&h=600&fit=crop', alt: 'First dance', height: 600 },
  { src: 'https://images.unsplash.com/photo-1460978812857-470ed1c77af0?w=500&h=400&fit=crop', alt: 'Wedding rings', height: 400 },
  { src: 'https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=500&h=500&fit=crop', alt: 'Sunset wedding', height: 500 },
  { src: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=500&h=400&fit=crop', alt: 'Wedding details', height: 400 },
];

const loveStoryTimeline = [
  { date: 'June 15, 2020', title: 'We First Met', description: 'Our eyes met across a crowded coffee shop on a rainy afternoon. What started as a shared table became a conversation that lasted for hours.', image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&h=300&fit=crop' },
  { date: 'August 3, 2020', title: 'First Date', description: 'A sunset picnic at the botanical gardens. We talked about our dreams, our fears, and discovered how perfectly our hearts aligned.', image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=400&h=300&fit=crop' },
  { date: 'February 14, 2021', title: 'Said "I Love You"', description: 'Under a sky full of stars, those three little words changed everything. In that moment, we both knew this was forever.', image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&h=300&fit=crop' },
  { date: 'December 20, 2024', title: 'The Proposal', description: 'At the same coffee shop where it all began, down on one knee with a ring and a heart full of love. She said yes!', image: 'https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=400&h=300&fit=crop' },
  { date: 'September 12, 2026', title: 'Our Wedding Day', description: 'The beginning of our forever. Surrounded by the people we love most, we will say "I do."', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=300&fit=crop' },
];

const weddingParty = {
  bridesmaids: [
    { name: 'Sarah Mitchell', role: 'Maid of Honor', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop', quote: 'Best friends since kindergarten' },
    { name: 'Emily Chen', role: 'Bridesmaid', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop', quote: 'College roommate & soul sister' },
    { name: 'Olivia Parker', role: 'Bridesmaid', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop', quote: 'Partner in crime since forever' },
  ],
  groomsmen: [
    { name: 'James Anderson', role: 'Best Man', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop', quote: 'Brothers by choice' },
    { name: 'Michael Torres', role: 'Groomsman', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop', quote: 'From little league to the big day' },
    { name: 'David Kim', role: 'Groomsman', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop', quote: 'The one who introduced us' },
  ],
};

/* Floating heart particle component */
const FloatingHearts = () => {
  const hearts = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 8,
    duration: 6 + Math.random() * 6,
    size: 10 + Math.random() * 18,
    opacity: 0.15 + Math.random() * 0.25,
  }));

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
      <style>{`
        @keyframes floatHeart {
          0% { transform: translateY(100vh) rotate(0deg) scale(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-10vh) rotate(360deg) scale(1); opacity: 0; }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Poppins:wght@300;400;500;600&display=swap');
      `}</style>
      {hearts.map((heart) => (
        <div
          key={heart.id}
          style={{
            position: 'absolute',
            left: `${heart.left}%`,
            bottom: '-20px',
            fontSize: `${heart.size}px`,
            color: COLORS.accent,
            opacity: heart.opacity,
            animation: `floatHeart ${heart.duration}s ease-in-out ${heart.delay}s infinite`,
          }}
        >
          <FaHeart />
        </div>
      ))}
    </div>
  );
};

/* Decorative divider */
const Divider = ({ style }) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', padding: '40px 0', ...style }}>
    <div style={{ width: '80px', height: '1px', background: `linear-gradient(to right, transparent, ${COLORS.accent})` }} />
    <FaHeart style={{ color: COLORS.accent, fontSize: '12px' }} />
    <div style={{ width: '80px', height: '1px', background: `linear-gradient(to left, transparent, ${COLORS.accent})` }} />
  </div>
);

/* Section wrapper */
const Section = ({ children, id, style }) => (
  <section id={id} style={{ padding: '80px 20px', maxWidth: '1200px', margin: '0 auto', position: 'relative', ...style }}>
    {children}
  </section>
);

/* Section heading */
const SectionHeading = ({ title, subtitle }) => (
  <div style={{ textAlign: 'center', marginBottom: '60px' }}>
    <motion.h2
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      style={{ fontFamily: FONTS.script, fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: COLORS.dark, marginBottom: '12px', fontWeight: 400 }}
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        style={{ fontFamily: FONTS.elegant, fontSize: 'clamp(1rem, 2vw, 1.25rem)', color: COLORS.textLight, fontStyle: 'italic', letterSpacing: '1px' }}
      >
        {subtitle}
      </motion.p>
    )}
    <Divider />
  </div>
);

/* ==================== HERO SECTION ==================== */
const HeroSection = () => {
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const diff = WEDDING_DATE - now;
      if (diff > 0) {
        setCountdown({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / (1000 * 60)) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      }
    };
    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToStory = () => {
    document.getElementById('love-story')?.scrollIntoView({ behavior: 'smooth' });
  };

  const countdownBoxStyle = {
    display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '16px 24px',
    background: 'rgba(255,255,255,0.15)', borderRadius: '12px', backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255,255,255,0.2)', minWidth: '80px',
  };

  return (
    <section id="hero" style={{
      position: 'relative', height: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
      backgroundImage: 'url(https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&h=900&fit=crop)',
      backgroundSize: 'cover', backgroundPosition: 'center',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to bottom, rgba(139,94,60,0.4) 0%, rgba(212,163,115,0.3) 50%, rgba(139,94,60,0.5) 100%)',
      }} />
      <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', color: COLORS.white, padding: '0 20px' }}>
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={{ fontFamily: FONTS.elegant, fontSize: 'clamp(1rem, 2.5vw, 1.5rem)', letterSpacing: '4px', textTransform: 'uppercase', marginBottom: '16px', textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}
        >
          We are getting married
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          style={{ fontFamily: FONTS.script, fontSize: 'clamp(3rem, 8vw, 7rem)', fontWeight: 400, marginBottom: '8px', textShadow: '0 3px 12px rgba(0,0,0,0.3)', lineHeight: 1.2 }}
        >
          Isabella & Alexander
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '40px' }}
        >
          <div style={{ width: '60px', height: '1px', background: 'rgba(255,255,255,0.6)' }} />
          <FaHeart style={{ fontSize: '14px', color: COLORS.blush }} />
          <div style={{ width: '60px', height: '1px', background: 'rgba(255,255,255,0.6)' }} />
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          style={{ fontFamily: FONTS.elegant, fontSize: 'clamp(1.2rem, 3vw, 2rem)', letterSpacing: '3px', marginBottom: '48px', textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}
        >
          September 12, 2026
        </motion.p>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          style={{ display: 'flex', gap: 'clamp(8px, 2vw, 20px)', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '48px' }}
        >
          {[
            { value: countdown.days, label: 'Days' },
            { value: countdown.hours, label: 'Hours' },
            { value: countdown.minutes, label: 'Minutes' },
            { value: countdown.seconds, label: 'Seconds' },
          ].map((item) => (
            <div key={item.label} style={countdownBoxStyle}>
              <span style={{ fontFamily: FONTS.elegant, fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', fontWeight: 600, lineHeight: 1 }}>
                {String(item.value).padStart(2, '0')}
              </span>
              <span style={{ fontFamily: FONTS.body, fontSize: '0.75rem', letterSpacing: '2px', textTransform: 'uppercase', opacity: 0.8, marginTop: '4px' }}>
                {item.label}
              </span>
            </div>
          ))}
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToStory}
          style={{
            background: 'rgba(255,255,255,0.2)', border: '1px solid rgba(255,255,255,0.4)',
            color: COLORS.white, padding: '14px 36px', borderRadius: '50px', cursor: 'pointer',
            fontFamily: FONTS.elegant, fontSize: '1.1rem', letterSpacing: '2px', backdropFilter: 'blur(10px)',
            display: 'flex', alignItems: 'center', gap: '10px', margin: '0 auto',
          }}
        >
          Our Story <FiChevronDown />
        </motion.button>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{ position: 'absolute', bottom: '30px', zIndex: 2 }}
      >
        <FiChevronDown style={{ color: COLORS.white, fontSize: '28px', opacity: 0.7 }} />
      </motion.div>
    </section>
  );
};

/* ==================== LOVE STORY SECTION ==================== */
const LoveStorySection = () => (
  <section id="love-story" style={{ background: COLORS.cream, padding: '80px 0' }}>
    <Section>
      <SectionHeading title="Our Love Story" subtitle="Every love story is beautiful, but ours is our favorite" />
      <div style={{ position: 'relative' }}>
        {/* Timeline line */}
        <div style={{
          position: 'absolute', left: '50%', top: 0, bottom: 0, width: '2px',
          background: `linear-gradient(to bottom, ${COLORS.accent}, ${COLORS.blush})`, transform: 'translateX(-50%)',
        }} />
        {loveStoryTimeline.map((event, i) => {
          const isLeft = i % 2 === 0;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: 0.1 }}
              style={{
                display: 'flex', alignItems: 'center', marginBottom: '60px',
                flexDirection: isLeft ? 'row' : 'row-reverse',
                textAlign: isLeft ? 'right' : 'left',
              }}
            >
              <div style={{ flex: 1, padding: isLeft ? '0 40px 0 0' : '0 0 0 40px' }}>
                <div style={{
                  background: COLORS.white, borderRadius: '16px', padding: '28px',
                  boxShadow: '0 4px 20px rgba(139,94,60,0.1)', border: `1px solid ${COLORS.blush}`,
                  overflow: 'hidden',
                }}>
                  <img
                    src={event.image} alt={event.title}
                    style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '10px', marginBottom: '16px' }}
                  />
                  <span style={{ fontFamily: FONTS.body, fontSize: '0.8rem', color: COLORS.accent, letterSpacing: '2px', textTransform: 'uppercase', fontWeight: 500 }}>
                    {event.date}
                  </span>
                  <h3 style={{ fontFamily: FONTS.elegant, fontSize: '1.6rem', color: COLORS.dark, margin: '8px 0 12px', fontWeight: 600 }}>
                    {event.title}
                  </h3>
                  <p style={{ fontFamily: FONTS.body, fontSize: '0.9rem', color: COLORS.textLight, lineHeight: 1.7 }}>
                    {event.description}
                  </p>
                </div>
              </div>
              {/* Timeline dot */}
              <div style={{
                width: '20px', height: '20px', borderRadius: '50%', background: COLORS.accent,
                border: `3px solid ${COLORS.white}`, boxShadow: `0 0 0 3px ${COLORS.accent}`,
                flexShrink: 0, zIndex: 1,
              }} />
              <div style={{ flex: 1 }} />
            </motion.div>
          );
        })}
      </div>
    </Section>
  </section>
);

/* ==================== COUPLE SECTION ==================== */
const CoupleSection = () => {
  const profileCard = (name, role, image, bio, hobbies, quote, delay) => (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay }}
      style={{
        flex: '1 1 400px', maxWidth: '500px', textAlign: 'center', padding: '40px 30px',
        background: COLORS.white, borderRadius: '20px',
        boxShadow: '0 8px 30px rgba(139,94,60,0.1)', border: `1px solid ${COLORS.blush}`,
      }}
    >
      <div style={{
        width: '200px', height: '200px', borderRadius: '50%', margin: '0 auto 24px',
        overflow: 'hidden', border: `4px solid ${COLORS.accent}`, boxShadow: `0 4px 20px rgba(212,163,115,0.3)`,
      }}>
        <img src={image} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <h3 style={{ fontFamily: FONTS.script, fontSize: '2.2rem', color: COLORS.dark, marginBottom: '4px' }}>{name}</h3>
      <p style={{ fontFamily: FONTS.elegant, fontSize: '1.1rem', color: COLORS.accent, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '20px' }}>{role}</p>
      <p style={{ fontFamily: FONTS.body, fontSize: '0.9rem', color: COLORS.textLight, lineHeight: 1.8, marginBottom: '20px' }}>{bio}</p>
      <div style={{ marginBottom: '20px' }}>
        <p style={{ fontFamily: FONTS.elegant, fontSize: '1rem', color: COLORS.dark, fontWeight: 600, marginBottom: '8px' }}>Hobbies</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center' }}>
          {hobbies.map((h, j) => (
            <span key={j} style={{
              fontFamily: FONTS.body, fontSize: '0.8rem', color: COLORS.dark, background: COLORS.lightPink,
              padding: '4px 14px', borderRadius: '20px',
            }}>{h}</span>
          ))}
        </div>
      </div>
      <div style={{ padding: '16px', background: COLORS.cream, borderRadius: '12px', fontStyle: 'italic' }}>
        <FaQuoteLeft style={{ color: COLORS.accent, fontSize: '12px', marginRight: '6px', opacity: 0.6 }} />
        <span style={{ fontFamily: FONTS.elegant, fontSize: '1rem', color: COLORS.textLight }}>{quote}</span>
        <FaQuoteRight style={{ color: COLORS.accent, fontSize: '12px', marginLeft: '6px', opacity: 0.6 }} />
      </div>
    </motion.div>
  );

  return (
    <section style={{ background: COLORS.bg, padding: '80px 0' }}>
      <Section>
        <SectionHeading title="The Happy Couple" subtitle="Two hearts, one love" />
        <div style={{ display: 'flex', gap: '40px', justifyContent: 'center', alignItems: 'flex-start', flexWrap: 'wrap' }}>
          {profileCard(
            'Isabella Rose', 'The Bride',
            'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
            'A passionate interior designer with a love for sunflowers and adventure. Isabella brings warmth and creativity to everything she touches. She believes in making every space feel like home.',
            ['Painting', 'Yoga', 'Cooking', 'Travel'],
            'Love is not about how many days you have together, it is about how many moments become memories.',
            0.1
          )}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{
              alignSelf: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center',
              padding: '20px', flexShrink: 0,
            }}
          >
            <FaHeart style={{ fontSize: '40px', color: COLORS.accent, animation: 'pulse 2s ease-in-out infinite' }} />
          </motion.div>
          {profileCard(
            'Alexander James', 'The Groom',
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
            'A software architect with a romantic soul. Alexander finds beauty in both code and sunsets. When he is not building digital worlds, he is planning the next great adventure with Isabella.',
            ['Photography', 'Hiking', 'Guitar', 'Reading'],
            'In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine.',
            0.2
          )}
        </div>
      </Section>
    </section>
  );
};

/* ==================== PHOTO GALLERY ==================== */
const GallerySection = () => {
  const [lightbox, setLightbox] = useState(null);

  return (
    <section style={{ background: COLORS.cream, padding: '80px 0' }}>
      <Section>
        <SectionHeading title="Our Moments" subtitle="A glimpse into our journey together" />
        <div style={{
          columns: 'clamp(1, 3, 4)', columnCount: window.innerWidth < 600 ? 1 : window.innerWidth < 900 ? 2 : 3,
          columnGap: '16px',
        }}>
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              onClick={() => setLightbox(i)}
              style={{
                breakInside: 'avoid', marginBottom: '16px', borderRadius: '12px', overflow: 'hidden',
                cursor: 'pointer', position: 'relative',
              }}
            >
              <img src={img.src} alt={img.alt} style={{ width: '100%', display: 'block', borderRadius: '12px' }} />
              <div style={{
                position: 'absolute', inset: 0, background: 'rgba(139,94,60,0)',
                transition: 'background 0.3s', display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(139,94,60,0.3)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(139,94,60,0)'; }}
              >
                <FiHeart style={{ color: COLORS.white, fontSize: '32px', opacity: 0, transition: 'opacity 0.3s' }}
                  onMouseEnter={(e) => { e.currentTarget.style.opacity = '1'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.opacity = '0'; }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            style={{
              position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 1000,
              display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px', cursor: 'pointer',
            }}
          >
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={galleryImages[lightbox].src.replace('w=500', 'w=1200').replace('h=600', 'h=900').replace('h=400', 'h=600').replace('h=500', 'h=750')}
              alt={galleryImages[lightbox].alt}
              style={{ maxWidth: '90%', maxHeight: '85vh', objectFit: 'contain', borderRadius: '12px' }}
            />
            <button
              onClick={() => setLightbox(null)}
              style={{
                position: 'absolute', top: '20px', right: '20px', background: 'rgba(255,255,255,0.15)',
                border: 'none', color: COLORS.white, fontSize: '24px', cursor: 'pointer', borderRadius: '50%',
                width: '44px', height: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <FiX />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

/* ==================== WEDDING DETAILS ==================== */
const WeddingDetailsSection = () => {
  const detailCard = (icon, title, details, delay) => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      style={{
        flex: '1 1 280px', maxWidth: '350px', textAlign: 'center', padding: '36px 28px',
        background: COLORS.white, borderRadius: '16px', boxShadow: '0 4px 20px rgba(139,94,60,0.08)',
        border: `1px solid ${COLORS.blush}`, position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Floral corner accents */}
      <div style={{ position: 'absolute', top: '0', left: '0', width: '60px', height: '60px', borderTop: `2px solid ${COLORS.accent}`, borderLeft: `2px solid ${COLORS.accent}`, borderRadius: '0 0 20px 0', opacity: 0.4 }} />
      <div style={{ position: 'absolute', bottom: '0', right: '0', width: '60px', height: '60px', borderBottom: `2px solid ${COLORS.accent}`, borderRight: `2px solid ${COLORS.accent}`, borderRadius: '20px 0 0 0', opacity: 0.4 }} />

      <div style={{
        width: '64px', height: '64px', borderRadius: '50%', background: COLORS.lightPink,
        display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px',
        color: COLORS.accent, fontSize: '24px',
      }}>
        {icon}
      </div>
      <h3 style={{ fontFamily: FONTS.elegant, fontSize: '1.4rem', color: COLORS.dark, marginBottom: '16px', fontWeight: 600 }}>{title}</h3>
      {details.map((d, j) => (
        <p key={j} style={{ fontFamily: FONTS.body, fontSize: '0.9rem', color: COLORS.textLight, lineHeight: 1.7, marginBottom: '4px' }}>{d}</p>
      ))}
    </motion.div>
  );

  return (
    <section style={{ background: COLORS.bg, padding: '80px 0' }}>
      <Section>
        <SectionHeading title="Wedding Details" subtitle="Join us as we celebrate our love" />
        <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap' }}>
          {detailCard(<FiCalendar />, 'The Date', ['Saturday, September 12, 2026', 'Please save the date!'], 0.1)}
          {detailCard(<FiClock />, 'The Schedule', ['Ceremony: 4:00 PM', 'Cocktail Hour: 5:00 PM', 'Reception: 6:00 PM'], 0.2)}
          {detailCard(<FiMapPin />, 'The Venue', ['Rosewood Gardens Estate', '1234 Blossom Lane', 'Napa Valley, CA 94558'], 0.3)}
          {detailCard(<FaMusic />, 'Dress Code', ['Semi-Formal / Cocktail', 'Colors: Pastels & Neutrals', 'Dancing shoes recommended!'], 0.4)}
        </div>
      </Section>
    </section>
  );
};

/* ==================== RSVP SECTION ==================== */
const RSVPSection = () => {
  const [form, setForm] = useState({ name: '', email: '', attending: '', guests: '1', dietary: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle = {
    width: '100%', padding: '14px 18px', borderRadius: '10px', border: `1px solid ${COLORS.blush}`,
    fontFamily: FONTS.body, fontSize: '0.9rem', color: COLORS.dark, background: COLORS.white,
    outline: 'none', transition: 'border-color 0.3s', boxSizing: 'border-box',
  };

  const labelStyle = {
    fontFamily: FONTS.elegant, fontSize: '1rem', color: COLORS.dark, marginBottom: '6px', display: 'block', fontWeight: 600,
  };

  if (submitted) {
    return (
      <section id="rsvp" style={{ background: COLORS.cream, padding: '80px 0' }}>
        <Section>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{ textAlign: 'center', padding: '60px 20px' }}
          >
            <FaHeart style={{ fontSize: '48px', color: COLORS.accent, marginBottom: '20px' }} />
            <h2 style={{ fontFamily: FONTS.script, fontSize: '3rem', color: COLORS.dark, marginBottom: '16px' }}>Thank You!</h2>
            <p style={{ fontFamily: FONTS.body, fontSize: '1.1rem', color: COLORS.textLight }}>
              We have received your RSVP. We cannot wait to celebrate with you!
            </p>
          </motion.div>
        </Section>
      </section>
    );
  }

  return (
    <section id="rsvp" style={{ background: COLORS.cream, padding: '80px 0' }}>
      <Section>
        <SectionHeading title="RSVP" subtitle="We would love for you to be there" />
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          onSubmit={handleSubmit}
          style={{
            maxWidth: '600px', margin: '0 auto', padding: '40px', background: COLORS.white,
            borderRadius: '20px', boxShadow: '0 8px 30px rgba(139,94,60,0.1)', border: `1px solid ${COLORS.blush}`,
          }}
        >
          <div style={{ display: 'grid', gap: '24px' }}>
            <div>
              <label style={labelStyle}><FiUser style={{ marginRight: '6px', verticalAlign: 'middle' }} />Full Name</label>
              <input name="name" value={form.name} onChange={handleChange} placeholder="Your full name" style={inputStyle} required />
            </div>
            <div>
              <label style={labelStyle}><FiMail style={{ marginRight: '6px', verticalAlign: 'middle' }} />Email Address</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" style={inputStyle} required />
            </div>
            <div>
              <label style={labelStyle}><FaHeart style={{ marginRight: '6px', verticalAlign: 'middle', fontSize: '14px' }} />Will You Attend?</label>
              <div style={{ display: 'flex', gap: '16px' }}>
                {['Joyfully Accept', 'Regretfully Decline'].map((opt) => (
                  <label key={opt} style={{
                    flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    padding: '12px', borderRadius: '10px', cursor: 'pointer',
                    border: `2px solid ${form.attending === opt ? COLORS.accent : COLORS.blush}`,
                    background: form.attending === opt ? COLORS.lightPink : COLORS.white,
                    fontFamily: FONTS.body, fontSize: '0.85rem', color: COLORS.dark, transition: 'all 0.3s',
                  }}>
                    <input
                      type="radio" name="attending" value={opt}
                      checked={form.attending === opt} onChange={handleChange}
                      style={{ display: 'none' }}
                    />
                    {form.attending === opt ? <FaHeart style={{ color: COLORS.accent }} /> : <FaRegHeart style={{ color: COLORS.rose }} />}
                    {opt}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label style={labelStyle}><FiUsers style={{ marginRight: '6px', verticalAlign: 'middle' }} />Number of Guests</label>
              <select name="guests" value={form.guests} onChange={handleChange} style={{ ...inputStyle, cursor: 'pointer' }}>
                {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Dietary Restrictions</label>
              <input name="dietary" value={form.dietary} onChange={handleChange} placeholder="Vegetarian, vegan, allergies, etc." style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>A Message for the Couple</label>
              <textarea
                name="message" value={form.message} onChange={handleChange} rows={4}
                placeholder="Share your love and wishes..."
                style={{ ...inputStyle, resize: 'vertical' }}
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              style={{
                width: '100%', padding: '16px', borderRadius: '50px', border: 'none', cursor: 'pointer',
                background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.gold})`,
                color: COLORS.white, fontFamily: FONTS.elegant, fontSize: '1.2rem', letterSpacing: '2px',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                boxShadow: '0 4px 15px rgba(212,163,115,0.4)',
              }}
            >
              <FiSend /> Send RSVP
            </motion.button>
          </div>
        </motion.form>
      </Section>
    </section>
  );
};

/* ==================== WEDDING PARTY ==================== */
const WeddingPartySection = () => {
  const personCard = (person, delay) => (
    <motion.div
      key={person.name}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      style={{
        flex: '1 1 200px', maxWidth: '240px', textAlign: 'center', padding: '28px 20px',
        background: COLORS.white, borderRadius: '16px', boxShadow: '0 4px 16px rgba(139,94,60,0.08)',
        border: `1px solid ${COLORS.blush}`,
      }}
    >
      <div style={{
        width: '120px', height: '120px', borderRadius: '50%', overflow: 'hidden', margin: '0 auto 16px',
        border: `3px solid ${COLORS.accent}`,
      }}>
        <img src={person.image} alt={person.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
      <h4 style={{ fontFamily: FONTS.elegant, fontSize: '1.2rem', color: COLORS.dark, marginBottom: '4px', fontWeight: 600 }}>{person.name}</h4>
      <p style={{ fontFamily: FONTS.body, fontSize: '0.8rem', color: COLORS.accent, textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '8px' }}>{person.role}</p>
      <p style={{ fontFamily: FONTS.body, fontSize: '0.8rem', color: COLORS.textLight, fontStyle: 'italic' }}>{person.quote}</p>
    </motion.div>
  );

  return (
    <section style={{ background: COLORS.bg, padding: '80px 0' }}>
      <Section>
        <SectionHeading title="Wedding Party" subtitle="Our favorite people by our side" />
        <div style={{ marginBottom: '50px' }}>
          <h3 style={{ fontFamily: FONTS.script, fontSize: '2rem', color: COLORS.dark, textAlign: 'center', marginBottom: '30px' }}>Bridesmaids</h3>
          <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {weddingParty.bridesmaids.map((p, i) => personCard(p, i * 0.1))}
          </div>
        </div>
        <Divider />
        <div>
          <h3 style={{ fontFamily: FONTS.script, fontSize: '2rem', color: COLORS.dark, textAlign: 'center', marginBottom: '30px' }}>Groomsmen</h3>
          <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap' }}>
            {weddingParty.groomsmen.map((p, i) => personCard(p, i * 0.1))}
          </div>
        </div>
      </Section>
    </section>
  );
};

/* ==================== REGISTRY / WISHES ==================== */
const WishesSection = () => {
  const [wishes, setWishes] = useState([
    { name: 'Emma & John', message: 'Wishing you a lifetime of love, laughter, and happily ever after!', date: 'March 1, 2026' },
    { name: 'Sophia Williams', message: 'May your love shine brighter with each passing day. So happy for you both!', date: 'February 25, 2026' },
    { name: 'The Martinez Family', message: 'Congratulations on finding your forever person. Cannot wait to celebrate with you!', date: 'February 20, 2026' },
  ]);
  const [newWish, setNewWish] = useState({ name: '', message: '' });

  const addWish = (e) => {
    e.preventDefault();
    if (newWish.name && newWish.message) {
      setWishes([{ ...newWish, date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) }, ...wishes]);
      setNewWish({ name: '', message: '' });
    }
  };

  return (
    <section style={{ background: COLORS.cream, padding: '80px 0' }}>
      <Section id="wishes">
        <SectionHeading title="Wishes & Blessings" subtitle="Leave your heartfelt message for the couple" />

        {/* Gift registry links */}
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '50px' }}>
          {[
            { icon: <FaGift />, label: 'Gift Registry', desc: 'View our registry' },
            { icon: <FaGlassCheers />, label: 'Honeymoon Fund', desc: 'Help us celebrate' },
            { icon: <FaRing />, label: 'Charity Donation', desc: 'Give in our name' },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4, boxShadow: '0 8px 25px rgba(139,94,60,0.15)' }}
              style={{
                flex: '1 1 200px', maxWidth: '260px', textAlign: 'center', padding: '28px 20px',
                background: COLORS.white, borderRadius: '16px', cursor: 'pointer',
                border: `1px solid ${COLORS.blush}`, boxShadow: '0 4px 12px rgba(139,94,60,0.06)',
                transition: 'all 0.3s',
              }}
            >
              <div style={{ fontSize: '28px', color: COLORS.accent, marginBottom: '12px' }}>{item.icon}</div>
              <h4 style={{ fontFamily: FONTS.elegant, fontSize: '1.1rem', color: COLORS.dark, marginBottom: '4px' }}>{item.label}</h4>
              <p style={{ fontFamily: FONTS.body, fontSize: '0.8rem', color: COLORS.textLight }}>{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Guestbook */}
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <form onSubmit={addWish} style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
            <input
              value={newWish.name} onChange={(e) => setNewWish({ ...newWish, name: e.target.value })}
              placeholder="Your name"
              style={{
                padding: '14px 18px', borderRadius: '10px', border: `1px solid ${COLORS.blush}`,
                fontFamily: FONTS.body, fontSize: '0.9rem', color: COLORS.dark, background: COLORS.white, outline: 'none',
              }}
              required
            />
            <textarea
              value={newWish.message} onChange={(e) => setNewWish({ ...newWish, message: e.target.value })}
              placeholder="Write your wishes for the couple..."
              rows={3}
              style={{
                padding: '14px 18px', borderRadius: '10px', border: `1px solid ${COLORS.blush}`,
                fontFamily: FONTS.body, fontSize: '0.9rem', color: COLORS.dark, background: COLORS.white,
                outline: 'none', resize: 'vertical',
              }}
              required
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              style={{
                alignSelf: 'flex-end', padding: '12px 32px', borderRadius: '50px', border: 'none',
                background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.gold})`,
                color: COLORS.white, fontFamily: FONTS.elegant, fontSize: '1rem', cursor: 'pointer',
                letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '8px',
                boxShadow: '0 4px 12px rgba(212,163,115,0.3)',
              }}
            >
              <FaHeart style={{ fontSize: '12px' }} /> Send Wishes
            </motion.button>
          </form>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {wishes.map((wish, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                style={{
                  padding: '24px', background: COLORS.white, borderRadius: '14px',
                  border: `1px solid ${COLORS.blush}`, boxShadow: '0 2px 10px rgba(139,94,60,0.05)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <h4 style={{ fontFamily: FONTS.elegant, fontSize: '1.1rem', color: COLORS.dark, fontWeight: 600 }}>{wish.name}</h4>
                  <span style={{ fontFamily: FONTS.body, fontSize: '0.75rem', color: COLORS.textLight }}>{wish.date}</span>
                </div>
                <p style={{ fontFamily: FONTS.body, fontSize: '0.9rem', color: COLORS.textLight, lineHeight: 1.7, fontStyle: 'italic' }}>
                  "{wish.message}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>
    </section>
  );
};

/* ==================== FOOTER ==================== */
const Footer = () => (
  <footer style={{
    background: `linear-gradient(135deg, ${COLORS.dark}, #6b4226)`, padding: '60px 20px', textAlign: 'center', color: COLORS.white,
  }}>
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      {/* Monogram */}
      <div style={{
        width: '100px', height: '100px', borderRadius: '50%', border: `2px solid ${COLORS.accent}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px',
      }}>
        <span style={{ fontFamily: FONTS.script, fontSize: '2.8rem', color: COLORS.accent }}>I & A</span>
      </div>
      <h3 style={{ fontFamily: FONTS.script, fontSize: '2.2rem', marginBottom: '8px', color: COLORS.blush }}>
        Isabella & Alexander
      </h3>
      <p style={{ fontFamily: FONTS.elegant, fontSize: '1.1rem', color: COLORS.rose, letterSpacing: '3px', marginBottom: '24px' }}>
        September 12, 2026
      </p>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '24px' }}>
        <div style={{ width: '40px', height: '1px', background: COLORS.accent, opacity: 0.5 }} />
        <FaHeart style={{ color: COLORS.accent, fontSize: '10px' }} />
        <FaHeart style={{ color: COLORS.accent, fontSize: '14px' }} />
        <FaHeart style={{ color: COLORS.accent, fontSize: '10px' }} />
        <div style={{ width: '40px', height: '1px', background: COLORS.accent, opacity: 0.5 }} />
      </div>
      <p style={{ fontFamily: FONTS.elegant, fontSize: '1rem', color: 'rgba(255,255,255,0.6)', fontStyle: 'italic', maxWidth: '500px', margin: '0 auto 30px', lineHeight: 1.7 }}>
        "Two souls with but a single thought, two hearts that beat as one."
      </p>

      {/* Navigation links */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', flexWrap: 'wrap', marginBottom: '30px' }}>
        {['Our Story', 'Gallery', 'Details', 'RSVP', 'Wishes'].map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase().replace(' ', '-')}`}
            style={{
              fontFamily: FONTS.body, fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)',
              textDecoration: 'none', letterSpacing: '1px', textTransform: 'uppercase',
              transition: 'color 0.3s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = COLORS.accent; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; }}
          >
            {link}
          </a>
        ))}
      </div>

      <p style={{ fontFamily: FONTS.body, fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)' }}>
        Made with <FaHeart style={{ color: COLORS.accent, fontSize: '10px', verticalAlign: 'middle', margin: '0 2px' }} /> by Isabella & Alexander
      </p>
    </motion.div>
  </footer>
);

/* ==================== MAIN TEMPLATE ==================== */
const MarriageTemplate = () => {
  return (
    <div style={{ background: COLORS.bg, minHeight: '100vh', fontFamily: FONTS.body, color: COLORS.text, overflowX: 'hidden' }}>
      <FloatingHearts />
      <HeroSection />
      <LoveStorySection />
      <CoupleSection />
      <GallerySection />
      <WeddingDetailsSection />
      <RSVPSection />
      <WeddingPartySection />
      <WishesSection />
      <Footer />
    </div>
  );
};

export default MarriageTemplate;
