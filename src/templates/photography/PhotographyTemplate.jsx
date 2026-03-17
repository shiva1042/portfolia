import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiCamera,
  FiAperture,
  FiSun,
  FiMapPin,
  FiMail,
  FiPhone,
  FiInstagram,
  FiTwitter,
  FiChevronDown,
  FiX,
  FiArrowRight,
  FiAward,
  FiUsers,
  FiGlobe,
  FiImage,
  FiHeart,
  FiStar,
  FiDollarSign,
  FiCalendar,
  FiSend,
  FiChevronLeft,
  FiChevronRight,
} from 'react-icons/fi';

const ACCENT = '#f0c040';
const BG_PRIMARY = '#0d1117';
const BG_SECONDARY = '#161b22';
const BG_CARD = '#1c2333';
const TEXT_PRIMARY = '#ffffff';
const TEXT_SECONDARY = '#8b949e';
const BORDER_COLOR = '#30363d';

const categories = ['All', 'Portrait', 'Landscape', 'Street', 'Wildlife', 'Wedding'];

const portfolioImages = [
  { src: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=500&h=600&fit=crop', category: 'Portrait', title: 'Golden Hour Portrait' },
  { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=400&fit=crop', category: 'Landscape', title: 'Mountain Majesty' },
  { src: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=500&h=500&fit=crop', category: 'Landscape', title: 'Aerial Forest' },
  { src: 'https://images.unsplash.com/photo-1474511320723-9a56873571b7?w=500&h=600&fit=crop', category: 'Street', title: 'Urban Shadows' },
  { src: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=500&h=400&fit=crop', category: 'Wildlife', title: 'Into the Wild' },
  { src: 'https://images.unsplash.com/photo-1518098268026-4e89f1a2cd8e?w=500&h=500&fit=crop', category: 'Wedding', title: 'Eternal Vows' },
  { src: 'https://images.unsplash.com/photo-1504198453319-5ce911bafcde?w=500&h=400&fit=crop', category: 'Street', title: 'Night Cityscape' },
  { src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=500&h=600&fit=crop', category: 'Landscape', title: 'Sunlit Valley' },
  { src: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=500&h=400&fit=crop', category: 'Wildlife', title: 'Forest Pathway' },
];

const stats = [
  { icon: <FiImage size={28} />, value: 15000, suffix: '+', label: 'Photos Taken' },
  { icon: <FiUsers size={28} />, value: 200, suffix: '+', label: 'Happy Clients' },
  { icon: <FiAward size={28} />, value: 35, suffix: '+', label: 'Awards' },
  { icon: <FiGlobe size={28} />, value: 28, suffix: '+', label: 'Countries' },
];

const services = [
  {
    icon: <FiHeart size={32} />,
    title: 'Wedding',
    description: 'Capturing your love story with cinematic elegance. Full-day coverage, engagement shoots, and beautifully crafted albums.',
    price: '$3,500',
    features: ['Full-day coverage', 'Second shooter', '500+ edited photos', 'Online gallery', 'Premium album'],
  },
  {
    icon: <FiCamera size={32} />,
    title: 'Portrait',
    description: 'Professional portraits that reveal your authentic self. Studio or on-location sessions tailored to your vision.',
    price: '$450',
    features: ['2-hour session', 'Wardrobe consultation', '30+ edited photos', 'Digital delivery', 'Print release'],
  },
  {
    icon: <FiAperture size={32} />,
    title: 'Commercial',
    description: 'Elevated brand imagery that commands attention. Product, lifestyle, and corporate photography.',
    price: '$2,000',
    features: ['Half-day shoot', 'Creative direction', '50+ edited photos', 'Commercial license', 'Rush delivery'],
  },
  {
    icon: <FiCalendar size={32} />,
    title: 'Events',
    description: 'Documenting your milestones with artistry and precision. Conferences, galas, and private celebrations.',
    price: '$1,200',
    features: ['4-hour coverage', 'Candid & posed', '200+ edited photos', 'Same-week delivery', 'Highlight reel'],
  },
];

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Bride',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face',
    text: 'Alex captured our wedding with such artistry and emotion. Every photo tells a story. We could not have asked for a more talented and dedicated photographer.',
    rating: 5,
  },
  {
    name: 'Marcus Chen',
    role: 'Creative Director',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
    text: 'Working with Alex on our brand campaign was extraordinary. The images elevated our entire visual identity. True mastery of light and composition.',
    rating: 5,
  },
  {
    name: 'Elena Rodriguez',
    role: 'Model',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face',
    text: 'Alex has an incredible eye for detail and makes every session feel effortless. The portraits were absolutely stunning and beyond what I imagined.',
    rating: 5,
  },
];

const instagramPosts = [
  'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1474511320723-9a56873571b7?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1518098268026-4e89f1a2cd8e?w=300&h=300&fit=crop',
];

const gearList = [
  'Sony A7R V',
  'Canon EOS R5',
  'Sony 24-70mm f/2.8 GM II',
  'Canon RF 85mm f/1.2L',
  'Profoto B10 Plus',
  'DJI Mavic 3 Pro',
];

/* ------------------------------------------------------------------ */
/*  Animated Counter Hook                                              */
/* ------------------------------------------------------------------ */
function useCounter(target, duration = 2000, trigger = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, trigger]);

  return count;
}

/* ------------------------------------------------------------------ */
/*  Counter Card                                                       */
/* ------------------------------------------------------------------ */
function StatCard({ icon, value, suffix, label, inView }) {
  const count = useCounter(value, 2200, inView);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      style={{
        textAlign: 'center',
        padding: '2rem 1.5rem',
      }}
    >
      <div style={{ color: ACCENT, marginBottom: '0.75rem', display: 'flex', justifyContent: 'center' }}>
        {icon}
      </div>
      <div
        style={{
          fontFamily: "'Oswald', sans-serif",
          fontSize: '2.8rem',
          fontWeight: 700,
          color: TEXT_PRIMARY,
          lineHeight: 1.1,
        }}
      >
        {count.toLocaleString()}
        {suffix}
      </div>
      <div
        style={{
          fontFamily: "'Raleway', sans-serif",
          fontSize: '0.9rem',
          color: TEXT_SECONDARY,
          marginTop: '0.5rem',
          textTransform: 'uppercase',
          letterSpacing: '2px',
        }}
      >
        {label}
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Lightbox Component                                                 */
/* ------------------------------------------------------------------ */
function Lightbox({ image, onClose, onPrev, onNext }) {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose, onPrev, onNext]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: 'rgba(0,0,0,0.92)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'zoom-out',
      }}
    >
      <button
        onClick={(e) => { e.stopPropagation(); onClose(); }}
        style={{
          position: 'absolute',
          top: '1.5rem',
          right: '1.5rem',
          background: 'none',
          border: 'none',
          color: TEXT_PRIMARY,
          cursor: 'pointer',
          zIndex: 10000,
        }}
        aria-label="Close lightbox"
      >
        <FiX size={32} />
      </button>

      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        style={{
          position: 'absolute',
          left: '1.5rem',
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'rgba(255,255,255,0.1)',
          border: 'none',
          borderRadius: '50%',
          width: 48,
          height: 48,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: TEXT_PRIMARY,
          cursor: 'pointer',
          zIndex: 10000,
        }}
        aria-label="Previous photo"
      >
        <FiChevronLeft size={24} />
      </button>

      <motion.img
        key={image.src}
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{ duration: 0.3 }}
        src={image.src.replace(/w=\d+&h=\d+/, 'w=1200&h=900')}
        alt={image.title}
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '85vw',
          maxHeight: '85vh',
          objectFit: 'contain',
          borderRadius: '4px',
          cursor: 'default',
        }}
      />

      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        style={{
          position: 'absolute',
          right: '1.5rem',
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'rgba(255,255,255,0.1)',
          border: 'none',
          borderRadius: '50%',
          width: 48,
          height: 48,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: TEXT_PRIMARY,
          cursor: 'pointer',
          zIndex: 10000,
        }}
        aria-label="Next photo"
      >
        <FiChevronRight size={24} />
      </button>

      <div
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: "'Raleway', sans-serif",
          color: TEXT_SECONDARY,
          fontSize: '0.95rem',
          letterSpacing: '1px',
        }}
      >
        {image.title} &mdash; {image.category}
      </div>
    </motion.div>
  );
}

/* ================================================================== */
/*  MAIN TEMPLATE                                                      */
/* ================================================================== */
export default function PhotographyTemplate() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [statsInView, setStatsInView] = useState(false);
  const [hoveredService, setHoveredService] = useState(null);
  const statsRef = useRef(null);

  /* Observe stats section for counter trigger */
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStatsInView(true); },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  const filteredImages =
    activeCategory === 'All'
      ? portfolioImages
      : portfolioImages.filter((img) => img.category === activeCategory);

  const openLightbox = (idx) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = () =>
    setLightboxIndex((i) => (i - 1 + filteredImages.length) % filteredImages.length);
  const nextImage = () =>
    setLightboxIndex((i) => (i + 1) % filteredImages.length);

  /* shared section style */
  const sectionStyle = {
    padding: '6rem 1.5rem',
    maxWidth: '1200px',
    margin: '0 auto',
  };

  const sectionHeading = (text) => (
    <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{
          fontFamily: "'Oswald', sans-serif",
          fontSize: 'clamp(2rem, 4vw, 2.8rem)',
          fontWeight: 700,
          color: TEXT_PRIMARY,
          textTransform: 'uppercase',
          letterSpacing: '3px',
          margin: 0,
        }}
      >
        {text}
      </motion.h2>
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: 60 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        style={{
          height: 3,
          background: ACCENT,
          margin: '1rem auto 0',
          borderRadius: 2,
        }}
      />
    </div>
  );

  return (
    <div
      style={{
        background: BG_PRIMARY,
        color: TEXT_PRIMARY,
        fontFamily: "'Raleway', sans-serif",
        minHeight: '100vh',
        overflowX: 'hidden',
      }}
    >
      {/* ============================================================ */}
      {/*  HERO                                                         */}
      {/* ============================================================ */}
      <section
        style={{
          position: 'relative',
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Background image */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'url(https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=1600&h=900&fit=crop)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'brightness(0.3)',
          }}
        />

        {/* Gradient overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(180deg, transparent 0%, ${BG_PRIMARY} 100%)`,
          }}
        />

        {/* Content */}
        <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 1.5rem' }}>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              marginBottom: '1.5rem',
            }}
          >
            <FiAperture size={20} color={ACCENT} />
            <span
              style={{
                fontFamily: "'Raleway', sans-serif",
                fontSize: '0.85rem',
                textTransform: 'uppercase',
                letterSpacing: '4px',
                color: ACCENT,
              }}
            >
              Photography
            </span>
            <FiAperture size={20} color={ACCENT} />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            style={{
              fontFamily: "'Oswald', sans-serif",
              fontSize: 'clamp(3rem, 10vw, 7rem)',
              fontWeight: 700,
              lineHeight: 0.95,
              margin: 0,
              textTransform: 'uppercase',
              letterSpacing: '6px',
            }}
          >
            ALEX RIVERS
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            style={{
              fontFamily: "'Raleway', sans-serif",
              fontSize: 'clamp(1rem, 2.5vw, 1.3rem)',
              color: TEXT_SECONDARY,
              marginTop: '1.25rem',
              letterSpacing: '6px',
              textTransform: 'uppercase',
            }}
          >
            Visual Storyteller
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            style={{ marginTop: '2.5rem' }}
          >
            <a
              href="#portfolio"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.9rem 2.2rem',
                border: `1px solid ${ACCENT}`,
                color: ACCENT,
                textDecoration: 'none',
                fontFamily: "'Raleway', sans-serif",
                fontSize: '0.85rem',
                textTransform: 'uppercase',
                letterSpacing: '3px',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = ACCENT;
                e.currentTarget.style.color = BG_PRIMARY;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = ACCENT;
              }}
            >
              View Work <FiArrowRight size={16} />
            </a>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            position: 'absolute',
            bottom: '2.5rem',
            left: '50%',
            transform: 'translateX(-50%)',
            color: TEXT_SECONDARY,
          }}
        >
          <FiChevronDown size={28} />
        </motion.div>
      </section>

      {/* ============================================================ */}
      {/*  ABOUT                                                        */}
      {/* ============================================================ */}
      <section style={{ ...sectionStyle, padding: '6rem 1.5rem' }}>
        {sectionHeading('About Me')}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
            gap: '3rem',
            alignItems: 'center',
          }}
        >
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div style={{ position: 'relative' }}>
              <img
                src="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=600&h=750&fit=crop"
                alt="Alex Rivers portrait"
                style={{
                  width: '100%',
                  height: 'auto',
                  objectFit: 'cover',
                  borderRadius: '4px',
                  display: 'block',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '-12px',
                  left: '-12px',
                  width: '100%',
                  height: '100%',
                  border: `2px solid ${ACCENT}`,
                  borderRadius: '4px',
                  zIndex: -1,
                }}
              />
            </div>
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <h3
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: '1.6rem',
                fontWeight: 600,
                color: ACCENT,
                textTransform: 'uppercase',
                letterSpacing: '2px',
                marginTop: 0,
              }}
            >
              The Eye Behind the Lens
            </h3>
            <p
              style={{
                fontSize: '1rem',
                lineHeight: 1.8,
                color: TEXT_SECONDARY,
                marginBottom: '1.5rem',
              }}
            >
              With over a decade of experience, I craft visual narratives that
              transcend the ordinary. My work blends dramatic lighting, raw
              emotion, and meticulous composition to create images that linger in
              the memory long after the moment has passed. Every frame is an
              intentional act of storytelling.
            </p>
            <p
              style={{
                fontSize: '1rem',
                lineHeight: 1.8,
                color: TEXT_SECONDARY,
                marginBottom: '2rem',
              }}
            >
              My style draws from cinematic traditions &mdash; deep shadows, warm
              highlights, and an unyielding attention to the interplay of light
              and darkness. I believe photography is not about capturing what is,
              but revealing what could be.
            </p>

            <h4
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: '1.1rem',
                fontWeight: 600,
                color: TEXT_PRIMARY,
                textTransform: 'uppercase',
                letterSpacing: '2px',
                marginBottom: '1rem',
              }}
            >
              <FiCamera size={16} style={{ marginRight: '0.5rem', color: ACCENT }} />
              Gear I Trust
            </h4>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
                gap: '0.6rem',
              }}
            >
              {gearList.map((item) => (
                <div
                  key={item}
                  style={{
                    padding: '0.5rem 0.75rem',
                    background: BG_SECONDARY,
                    borderRadius: '4px',
                    fontSize: '0.85rem',
                    color: TEXT_SECONDARY,
                    borderLeft: `2px solid ${ACCENT}`,
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  PORTFOLIO / CATEGORIES                                       */}
      {/* ============================================================ */}
      <section id="portfolio" style={{ ...sectionStyle }}>
        {sectionHeading('Portfolio')}

        {/* Filter tabs */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '0.5rem',
            marginBottom: '2.5rem',
          }}
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '0.55rem 1.4rem',
                fontFamily: "'Raleway', sans-serif",
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                border: `1px solid ${activeCategory === cat ? ACCENT : BORDER_COLOR}`,
                background: activeCategory === cat ? ACCENT : 'transparent',
                color: activeCategory === cat ? BG_PRIMARY : TEXT_SECONDARY,
                cursor: 'pointer',
                borderRadius: '2px',
                transition: 'all 0.3s ease',
                fontWeight: activeCategory === cat ? 700 : 400,
              }}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Image grid */}
        <motion.div
          layout
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1rem',
          }}
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img, idx) => (
              <motion.div
                key={img.src}
                layout
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.4 }}
                onClick={() => openLightbox(idx)}
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  borderRadius: '4px',
                  cursor: 'zoom-in',
                  aspectRatio: img.src.includes('h=600') ? '5/6' : img.src.includes('h=500') ? '1/1' : '5/4',
                }}
                whileHover="hover"
              >
                <motion.img
                  src={img.src}
                  alt={img.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                  variants={{ hover: { scale: 1.08 } }}
                  transition={{ duration: 0.5 }}
                />
                <motion.div
                  variants={{ hover: { opacity: 1 } }}
                  initial={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.8) 100%)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: '1.25rem',
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Oswald', sans-serif",
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      color: TEXT_PRIMARY,
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                    }}
                  >
                    {img.title}
                  </span>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      color: ACCENT,
                      textTransform: 'uppercase',
                      letterSpacing: '2px',
                      marginTop: '0.25rem',
                    }}
                  >
                    {img.category}
                  </span>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && filteredImages[lightboxIndex] && (
          <Lightbox
            image={filteredImages[lightboxIndex]}
            onClose={closeLightbox}
            onPrev={prevImage}
            onNext={nextImage}
          />
        )}
      </AnimatePresence>

      {/* ============================================================ */}
      {/*  STATS                                                        */}
      {/* ============================================================ */}
      <section
        ref={statsRef}
        style={{
          background: BG_SECONDARY,
          borderTop: `1px solid ${BORDER_COLOR}`,
          borderBottom: `1px solid ${BORDER_COLOR}`,
        }}
      >
        <div
          style={{
            ...sectionStyle,
            padding: '4rem 1.5rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
          }}
        >
          {stats.map((s) => (
            <StatCard key={s.label} {...s} inView={statsInView} />
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/*  SERVICES                                                     */}
      {/* ============================================================ */}
      <section style={{ ...sectionStyle }}>
        {sectionHeading('Services')}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {services.map((svc, idx) => {
            const isHovered = hoveredService === idx;
            return (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onMouseEnter={() => setHoveredService(idx)}
                onMouseLeave={() => setHoveredService(null)}
                style={{
                  background: BG_CARD,
                  border: `1px solid ${isHovered ? ACCENT : BORDER_COLOR}`,
                  borderRadius: '6px',
                  padding: '2rem 1.5rem',
                  transition: 'border-color 0.3s ease, transform 0.3s ease',
                  transform: isHovered ? 'translateY(-6px)' : 'translateY(0)',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ color: ACCENT, marginBottom: '1rem' }}>{svc.icon}</div>
                <h3
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontSize: '1.4rem',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                    margin: '0 0 0.75rem',
                  }}
                >
                  {svc.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.9rem',
                    lineHeight: 1.7,
                    color: TEXT_SECONDARY,
                    marginBottom: '1.25rem',
                    flex: 1,
                  }}
                >
                  {svc.description}
                </p>

                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.5rem' }}>
                  {svc.features.map((f) => (
                    <li
                      key={f}
                      style={{
                        fontSize: '0.85rem',
                        color: TEXT_SECONDARY,
                        padding: '0.35rem 0',
                        borderBottom: `1px solid ${BORDER_COLOR}`,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                      }}
                    >
                      <FiStar size={12} color={ACCENT} /> {f}
                    </li>
                  ))}
                </ul>

                <div
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontSize: '1.8rem',
                    fontWeight: 700,
                    color: ACCENT,
                    marginBottom: '1rem',
                  }}
                >
                  {svc.price}
                </div>

                <button
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    fontFamily: "'Raleway', sans-serif",
                    fontSize: '0.8rem',
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                    background: isHovered ? ACCENT : 'transparent',
                    color: isHovered ? BG_PRIMARY : ACCENT,
                    border: `1px solid ${ACCENT}`,
                    borderRadius: '3px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    fontWeight: 600,
                  }}
                >
                  Book Now
                </button>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ============================================================ */}
      {/*  TESTIMONIALS                                                 */}
      {/* ============================================================ */}
      <section style={{ background: BG_SECONDARY, borderTop: `1px solid ${BORDER_COLOR}` }}>
        <div style={{ ...sectionStyle }}>
          {sectionHeading('Client Stories')}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {testimonials.map((t, idx) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                style={{
                  background: BG_CARD,
                  border: `1px solid ${BORDER_COLOR}`,
                  borderRadius: '6px',
                  padding: '2rem 1.5rem',
                  position: 'relative',
                }}
              >
                {/* Decorative quote */}
                <span
                  style={{
                    fontFamily: "'Oswald', sans-serif",
                    fontSize: '4rem',
                    color: ACCENT,
                    opacity: 0.15,
                    position: 'absolute',
                    top: '0.5rem',
                    right: '1rem',
                    lineHeight: 1,
                  }}
                >
                  &ldquo;
                </span>

                {/* Stars */}
                <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '1rem' }}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <FiStar key={i} size={14} color={ACCENT} fill={ACCENT} />
                  ))}
                </div>

                <p
                  style={{
                    fontSize: '0.95rem',
                    lineHeight: 1.75,
                    color: TEXT_SECONDARY,
                    fontStyle: 'italic',
                    marginBottom: '1.5rem',
                  }}
                >
                  &ldquo;{t.text}&rdquo;
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <img
                    src={t.photo}
                    alt={t.name}
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: `2px solid ${ACCENT}`,
                    }}
                  />
                  <div>
                    <div
                      style={{
                        fontFamily: "'Oswald', sans-serif",
                        fontWeight: 600,
                        fontSize: '1rem',
                        color: TEXT_PRIMARY,
                      }}
                    >
                      {t.name}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: ACCENT }}>{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  CONTACT                                                      */}
      {/* ============================================================ */}
      <section style={{ ...sectionStyle }}>
        {sectionHeading('Get In Touch')}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
            gap: '3rem',
          }}
        >
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: '1.4rem',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                marginTop: 0,
              }}
            >
              Let&apos;s Create Something
            </h3>
            <p style={{ color: TEXT_SECONDARY, lineHeight: 1.8, marginBottom: '2rem' }}>
              Whether you have a clear vision or need creative guidance, I would
              love to hear about your project. Reach out and let us bring your
              story to life through the lens.
            </p>

            {[
              { icon: <FiMapPin size={18} />, text: 'Portland, Oregon' },
              { icon: <FiMail size={18} />, text: 'alex@riversphoto.com' },
              { icon: <FiPhone size={18} />, text: '+1 (503) 555-0172' },
            ].map((item) => (
              <div
                key={item.text}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  marginBottom: '1rem',
                  color: TEXT_SECONDARY,
                }}
              >
                <span style={{ color: ACCENT }}>{item.icon}</span>
                <span style={{ fontSize: '0.95rem' }}>{item.text}</span>
              </div>
            ))}

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
              {[FiInstagram, FiTwitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: '50%',
                    border: `1px solid ${BORDER_COLOR}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: TEXT_SECONDARY,
                    textDecoration: 'none',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = ACCENT;
                    e.currentTarget.style.color = ACCENT;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = BORDER_COLOR;
                    e.currentTarget.style.color = TEXT_SECONDARY;
                  }}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            onSubmit={(e) => e.preventDefault()}
            style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
          >
            {['Name', 'Email'].map((label) => (
              <input
                key={label}
                type={label === 'Email' ? 'email' : 'text'}
                placeholder={label}
                style={{
                  padding: '0.85rem 1rem',
                  background: BG_SECONDARY,
                  border: `1px solid ${BORDER_COLOR}`,
                  borderRadius: '4px',
                  color: TEXT_PRIMARY,
                  fontFamily: "'Raleway', sans-serif",
                  fontSize: '0.9rem',
                  outline: 'none',
                  transition: 'border-color 0.3s ease',
                }}
                onFocus={(e) => (e.target.style.borderColor = ACCENT)}
                onBlur={(e) => (e.target.style.borderColor = BORDER_COLOR)}
              />
            ))}
            <select
              style={{
                padding: '0.85rem 1rem',
                background: BG_SECONDARY,
                border: `1px solid ${BORDER_COLOR}`,
                borderRadius: '4px',
                color: TEXT_SECONDARY,
                fontFamily: "'Raleway', sans-serif",
                fontSize: '0.9rem',
                outline: 'none',
                cursor: 'pointer',
              }}
              defaultValue=""
            >
              <option value="" disabled>
                Select Service
              </option>
              {services.map((s) => (
                <option key={s.title} value={s.title}>
                  {s.title} Photography
                </option>
              ))}
            </select>
            <textarea
              rows={5}
              placeholder="Tell me about your project..."
              style={{
                padding: '0.85rem 1rem',
                background: BG_SECONDARY,
                border: `1px solid ${BORDER_COLOR}`,
                borderRadius: '4px',
                color: TEXT_PRIMARY,
                fontFamily: "'Raleway', sans-serif",
                fontSize: '0.9rem',
                outline: 'none',
                resize: 'vertical',
                transition: 'border-color 0.3s ease',
              }}
              onFocus={(e) => (e.target.style.borderColor = ACCENT)}
              onBlur={(e) => (e.target.style.borderColor = BORDER_COLOR)}
            />
            <button
              type="submit"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                padding: '0.9rem 2rem',
                background: ACCENT,
                color: BG_PRIMARY,
                border: 'none',
                borderRadius: '4px',
                fontFamily: "'Raleway', sans-serif",
                fontSize: '0.85rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '2px',
                cursor: 'pointer',
                transition: 'opacity 0.3s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.85')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
            >
              <FiSend size={16} /> Send Message
            </button>
          </motion.form>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  INSTAGRAM FEED                                               */}
      {/* ============================================================ */}
      <section
        style={{
          background: BG_SECONDARY,
          borderTop: `1px solid ${BORDER_COLOR}`,
          padding: '4rem 0 0',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}
          >
            <FiInstagram size={22} color={ACCENT} />
            <span
              style={{
                fontFamily: "'Oswald', sans-serif",
                fontSize: '1.2rem',
                textTransform: 'uppercase',
                letterSpacing: '3px',
                color: TEXT_PRIMARY,
              }}
            >
              @alexrivers.photo
            </span>
          </motion.div>
          <p
            style={{
              fontFamily: "'Raleway', sans-serif",
              fontSize: '0.85rem',
              color: TEXT_SECONDARY,
              marginTop: '0.5rem',
              letterSpacing: '1px',
            }}
          >
            Follow along for behind-the-scenes and latest work
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
            gap: '4px',
          }}
        >
          {instagramPosts.map((src, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              style={{ position: 'relative', aspectRatio: '1/1', overflow: 'hidden', cursor: 'pointer' }}
              whileHover="hover"
            >
              <motion.img
                src={src}
                alt={`Instagram post ${idx + 1}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                variants={{ hover: { scale: 1.1 } }}
                transition={{ duration: 0.4 }}
              />
              <motion.div
                variants={{ hover: { opacity: 1 } }}
                initial={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'rgba(0,0,0,0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <FiHeart size={24} color={TEXT_PRIMARY} />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/*  FOOTER                                                       */}
      {/* ============================================================ */}
      <footer
        style={{
          background: BG_PRIMARY,
          borderTop: `1px solid ${BORDER_COLOR}`,
          padding: '2.5rem 1.5rem',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: "'Oswald', sans-serif",
            fontSize: '1.3rem',
            fontWeight: 700,
            letterSpacing: '3px',
            textTransform: 'uppercase',
            marginBottom: '0.5rem',
          }}
        >
          ALEX RIVERS
        </div>
        <div style={{ color: TEXT_SECONDARY, fontSize: '0.8rem', letterSpacing: '1px' }}>
          &copy; {new Date().getFullYear()} All Rights Reserved &mdash; Crafted with light & shadow
        </div>
      </footer>
    </div>
  );
}
