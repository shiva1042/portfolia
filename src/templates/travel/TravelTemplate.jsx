import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  FiCompass,
  FiMapPin,
  FiCamera,
  FiBook,
  FiStar,
  FiCheckCircle,
  FiCircle,
  FiChevronRight,
  FiChevronLeft,
  FiInstagram,
  FiTwitter,
  FiYoutube,
  FiMail,
  FiGlobe,
  FiPackage,
  FiDollarSign,
  FiShield,
  FiHeart,
  FiSend,
  FiArrowRight,
  FiClock,
} from 'react-icons/fi';

const colors = {
  bg: '#264653',
  accent: '#e9c46a',
  secondary: '#2a9d8f',
  highlight: '#e76f51',
  white: '#ffffff',
  lightBg: '#1a323d',
  darkBg: '#1b3440',
  textMuted: '#a8c4cc',
};

const fonts = {
  heading: "'Montserrat', sans-serif",
  body: "'Poppins', sans-serif",
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

const destinations = [
  {
    name: 'Paris',
    country: 'France',
    date: 'March 2024',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=500&h=400&fit=crop',
    description: 'The city of lights stole my heart with its timeless charm, exquisite cuisine, and art around every corner.',
    span: 'wide',
  },
  {
    name: 'Tokyo',
    country: 'Japan',
    date: 'January 2024',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=500&h=500&fit=crop',
    description: 'A mesmerizing blend of ancient tradition and futuristic innovation that left me speechless.',
    span: 'tall',
  },
  {
    name: 'Bali',
    country: 'Indonesia',
    date: 'November 2023',
    rating: 4,
    image: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=500&h=400&fit=crop',
    description: 'Emerald rice terraces, sacred temples, and the warmest people made this a spiritual journey.',
    span: 'wide',
  },
  {
    name: 'Amalfi Coast',
    country: 'Italy',
    date: 'August 2023',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=500&h=600&fit=crop',
    description: 'Dramatic cliffs, turquoise waters, and pasta that dreams are made of along the Italian coastline.',
    span: 'tall',
  },
  {
    name: 'Reykjavik',
    country: 'Iceland',
    date: 'June 2023',
    rating: 4,
    image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=500&h=400&fit=crop',
    description: 'Witnessing the Northern Lights and bathing in geothermal springs under the midnight sun.',
    span: 'wide',
  },
  {
    name: 'Cusco',
    country: 'Peru',
    date: 'April 2023',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1523592121529-f6dde35f079e?w=500&h=500&fit=crop',
    description: 'Hiking the Inca Trail to Machu Picchu was the most rewarding adventure of my life.',
    span: 'tall',
  },
];

const blogPosts = [
  {
    title: '48 Hours in Marrakech: A Sensory Overload',
    excerpt: 'From the bustling souks to the serene riads, Marrakech is a feast for every sense. Here is my guide to making the most of a short visit.',
    date: 'Feb 12, 2024',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&h=250&fit=crop',
  },
  {
    title: 'Why Solo Travel Changed My Life Forever',
    excerpt: 'I was terrified to travel alone. Three years later, I cannot imagine exploring any other way. Here is what solo travel taught me.',
    date: 'Jan 28, 2024',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=400&h=250&fit=crop',
  },
  {
    title: 'The Ultimate Japan Rail Pass Guide',
    excerpt: 'Everything you need to know about navigating Japan by train, from purchasing passes to hidden scenic routes.',
    date: 'Jan 15, 2024',
    readTime: '10 min read',
    image: 'https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=400&h=250&fit=crop',
  },
];

const travelTips = [
  { icon: FiPackage, title: 'Packing Light', description: 'Master the art of capsule wardrobes and multi-use gear. One carry-on can take you around the world.' },
  { icon: FiDollarSign, title: 'Budget Hacks', description: 'Travel more for less with off-season bookings, local eateries, and reward points strategies.' },
  { icon: FiShield, title: 'Stay Safe', description: 'Essential safety tips from securing documents to navigating unfamiliar cities with confidence.' },
  { icon: FiHeart, title: 'Cultural Respect', description: 'Embrace local customs, learn basic phrases, and leave every destination better than you found it.' },
];

const photoDiary = [
  { src: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=350&h=250&fit=crop', caption: 'Sunrise at the Eiffel Tower' },
  { src: 'https://images.unsplash.com/photo-1513407030348-c983a97b98d8?w=350&h=250&fit=crop', caption: 'Neon nights in Shibuya' },
  { src: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=350&h=250&fit=crop', caption: 'Bali temple at dawn' },
  { src: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=350&h=250&fit=crop', caption: 'Amalfi Coast sunset' },
  { src: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=350&h=250&fit=crop', caption: 'Iceland waterfalls' },
  { src: 'https://images.unsplash.com/photo-1523592121529-f6dde35f079e?w=350&h=250&fit=crop', caption: 'Machu Picchu morning mist' },
  { src: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=350&h=250&fit=crop', caption: 'Open road ahead' },
];

const bucketList = [
  { destination: 'Northern Lights in Norway', checked: true },
  { destination: 'Safari in Serengeti', checked: false },
  { destination: 'Great Wall of China', checked: true },
  { destination: 'Santorini Sunset', checked: false },
  { destination: 'New Zealand Road Trip', checked: false },
  { destination: 'Cherry Blossoms in Kyoto', checked: true },
  { destination: 'Patagonia Trek', checked: false },
  { destination: 'Maldives Overwater Bungalow', checked: false },
  { destination: 'Egyptian Pyramids', checked: true },
  { destination: 'Antarctica Expedition', checked: false },
];

const stats = [
  { label: 'Countries', value: 42 },
  { label: 'Cities', value: 156 },
  { label: 'Photos', value: '10K+' },
  { label: 'Stories', value: 85 },
];

function AnimatedCounter({ value, suffix = '' }) {
  const isNumeric = typeof value === 'number';
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, type: 'spring' }}
      style={{ fontFamily: fonts.heading, fontSize: '3rem', fontWeight: 800, color: colors.accent }}
    >
      {isNumeric ? value : value}
      {suffix}
    </motion.span>
  );
}

function StarRating({ rating }) {
  return (
    <div style={{ display: 'flex', gap: 4 }}>
      {[...Array(5)].map((_, i) => (
        <FiStar
          key={i}
          size={14}
          style={{
            color: i < rating ? colors.accent : colors.textMuted,
            fill: i < rating ? colors.accent : 'none',
          }}
        />
      ))}
    </div>
  );
}

function SectionTitle({ children, subtitle }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      style={{ textAlign: 'center', marginBottom: 60 }}
    >
      <h2
        style={{
          fontFamily: fonts.heading,
          fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
          fontWeight: 800,
          color: colors.white,
          textTransform: 'uppercase',
          letterSpacing: 3,
          margin: 0,
        }}
      >
        {children}
      </h2>
      <div
        style={{
          width: 60,
          height: 3,
          background: `linear-gradient(90deg, ${colors.accent}, ${colors.highlight})`,
          margin: '16px auto',
          borderRadius: 2,
        }}
      />
      {subtitle && (
        <p style={{ fontFamily: fonts.body, fontSize: '1.05rem', color: colors.textMuted, margin: 0 }}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

export default function TravelTemplate() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scrollContainerRef = useRef(null);
  const [bucketItems, setBucketItems] = useState(bucketList);
  const [email, setEmail] = useState('');

  const toggleBucket = (index) => {
    setBucketItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, checked: !item.checked } : item))
    );
  };

  const scrollPhotos = (dir) => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: dir * 370, behavior: 'smooth' });
    }
  };

  const sectionPadding = { padding: 'clamp(60px, 10vw, 100px) clamp(20px, 5vw, 80px)' };

  return (
    <div style={{ background: colors.bg, minHeight: '100vh', overflowX: 'hidden', fontFamily: fonts.body }}>
      {/* ─── Hero Section ─── */}
      <section
        ref={heroRef}
        style={{
          position: 'relative',
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'url(https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1400&h=800&fit=crop)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            y: heroY,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(38,70,83,0.5) 0%, rgba(38,70,83,0.85) 100%)',
          }}
        />
        <motion.div
          style={{ position: 'relative', zIndex: 2, textAlign: 'center', opacity: heroOpacity }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            style={{ marginBottom: 24 }}
          >
            <FiCompass size={56} color={colors.accent} />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30, letterSpacing: 0 }}
            animate={{ opacity: 1, y: 0, letterSpacing: 20 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            style={{
              fontFamily: fonts.heading,
              fontSize: 'clamp(3rem, 10vw, 7rem)',
              fontWeight: 900,
              color: colors.white,
              margin: 0,
              textTransform: 'uppercase',
            }}
          >
            Wanderlust
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            style={{
              fontFamily: fonts.body,
              fontSize: 'clamp(1rem, 2.5vw, 1.4rem)',
              color: colors.accent,
              marginTop: 12,
              fontStyle: 'italic',
              letterSpacing: 4,
            }}
          >
            Explore. Dream. Discover.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            style={{ marginTop: 40 }}
          >
            <a
              href="#about"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '14px 36px',
                border: `2px solid ${colors.accent}`,
                borderRadius: 50,
                color: colors.accent,
                fontFamily: fonts.heading,
                fontWeight: 600,
                fontSize: '0.95rem',
                textDecoration: 'none',
                letterSpacing: 2,
                textTransform: 'uppercase',
                transition: 'all 0.3s ease',
              }}
            >
              Begin the Journey <FiArrowRight size={18} />
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* ─── About the Traveler ─── */}
      <section id="about" style={{ ...sectionPadding, background: colors.darkBg }}>
        <SectionTitle subtitle="The story behind the passport stamps">About the Traveler</SectionTitle>
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 50,
            maxWidth: 1100,
            margin: '0 auto',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <motion.div variants={fadeUp} style={{ flex: '0 0 280px' }}>
            <div
              style={{
                width: 280,
                height: 340,
                borderRadius: 20,
                background: `linear-gradient(135deg, ${colors.secondary}, ${colors.accent})`,
                padding: 4,
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 18,
                  background: colors.bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                <FiGlobe size={64} color={colors.secondary} />
                <span style={{ fontFamily: fonts.heading, color: colors.white, fontWeight: 700, fontSize: '1.1rem' }}>
                  World Explorer
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} style={{ flex: '1 1 400px', maxWidth: 550 }}>
            <h3
              style={{
                fontFamily: fonts.heading,
                fontSize: '1.6rem',
                color: colors.white,
                fontWeight: 700,
                margin: '0 0 16px',
              }}
            >
              Hey, I am Alex Rivera
            </h3>
            <p
              style={{
                fontFamily: fonts.body,
                fontSize: '1rem',
                color: colors.textMuted,
                lineHeight: 1.8,
                margin: '0 0 28px',
              }}
            >
              A passionate traveler, storyteller, and photographer on a mission to explore every corner of
              this beautiful planet. What started as a solo backpacking trip through Southeast Asia in 2018
              has turned into a full-time love affair with the open road. I believe that travel is the greatest
              teacher and every destination holds a story waiting to be discovered.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
              {[
                { label: 'Countries Visited', value: '42' },
                { label: 'Miles Traveled', value: '284K' },
                { label: 'Passport Stamps', value: '97' },
              ].map((stat) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ scale: 1.05 }}
                  style={{
                    flex: '1 1 120px',
                    background: colors.bg,
                    borderRadius: 14,
                    padding: '20px 16px',
                    textAlign: 'center',
                    border: `1px solid rgba(233,196,106,0.15)`,
                  }}
                >
                  <div style={{ fontFamily: fonts.heading, fontSize: '1.8rem', fontWeight: 800, color: colors.accent }}>
                    {stat.value}
                  </div>
                  <div style={{ fontFamily: fonts.body, fontSize: '0.8rem', color: colors.textMuted, marginTop: 4 }}>
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ─── Destinations Grid ─── */}
      <section style={sectionPadding}>
        <SectionTitle subtitle="Places that took my breath away">Destinations</SectionTitle>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: 24,
            maxWidth: 1200,
            margin: '0 auto',
          }}
        >
          {destinations.map((dest, i) => (
            <motion.div
              key={dest.name}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              style={{
                borderRadius: 18,
                overflow: 'hidden',
                background: colors.darkBg,
                border: `1px solid rgba(233,196,106,0.08)`,
                gridRow: dest.span === 'tall' ? 'span 2' : 'auto',
                cursor: 'pointer',
              }}
            >
              <div style={{ position: 'relative', overflow: 'hidden' }}>
                <motion.img
                  src={dest.image}
                  alt={dest.name}
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.5 }}
                  style={{
                    width: '100%',
                    height: dest.span === 'tall' ? 320 : 220,
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: 14,
                    right: 14,
                    background: 'rgba(38,70,83,0.85)',
                    borderRadius: 30,
                    padding: '6px 14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <FiMapPin size={13} color={colors.highlight} />
                  <span style={{ fontFamily: fonts.body, fontSize: '0.75rem', color: colors.white, fontWeight: 500 }}>
                    {dest.country}
                  </span>
                </div>
              </div>
              <div style={{ padding: '20px 22px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <h3
                    style={{
                      fontFamily: fonts.heading,
                      fontSize: '1.25rem',
                      color: colors.white,
                      fontWeight: 700,
                      margin: 0,
                    }}
                  >
                    {dest.name}
                  </h3>
                  <StarRating rating={dest.rating} />
                </div>
                <p
                  style={{
                    fontFamily: fonts.body,
                    fontSize: '0.8rem',
                    color: colors.accent,
                    margin: '0 0 10px',
                    fontWeight: 500,
                  }}
                >
                  {dest.date}
                </p>
                <p
                  style={{
                    fontFamily: fonts.body,
                    fontSize: '0.88rem',
                    color: colors.textMuted,
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  {dest.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── Travel Stats ─── */}
      <section
        style={{
          ...sectionPadding,
          background: `linear-gradient(135deg, ${colors.lightBg} 0%, ${colors.darkBg} 100%)`,
        }}
      >
        <SectionTitle subtitle="Numbers from the road">Travel Stats</SectionTitle>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 30,
            maxWidth: 900,
            margin: '0 auto',
            justifyContent: 'center',
          }}
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              whileHover={{ scale: 1.06 }}
              style={{
                flex: '1 1 180px',
                maxWidth: 200,
                textAlign: 'center',
                padding: '40px 20px',
                borderRadius: 20,
                background: colors.bg,
                border: `1px solid rgba(233,196,106,0.12)`,
              }}
            >
              <AnimatedCounter value={stat.value} />
              <div
                style={{
                  fontFamily: fonts.heading,
                  fontSize: '0.85rem',
                  color: colors.textMuted,
                  textTransform: 'uppercase',
                  letterSpacing: 2,
                  marginTop: 10,
                  fontWeight: 600,
                }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── Travel Blog ─── */}
      <section style={sectionPadding}>
        <SectionTitle subtitle="Stories, guides, and reflections from the road">Travel Blog</SectionTitle>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: 28,
            maxWidth: 1100,
            margin: '0 auto',
          }}
        >
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              whileHover={{ y: -6 }}
              style={{
                borderRadius: 18,
                overflow: 'hidden',
                background: colors.darkBg,
                border: `1px solid rgba(233,196,106,0.08)`,
                cursor: 'pointer',
                transition: 'box-shadow 0.3s',
              }}
            >
              <img
                src={post.image}
                alt={post.title}
                style={{ width: '100%', height: 200, objectFit: 'cover', display: 'block' }}
              />
              <div style={{ padding: '22px 24px' }}>
                <div
                  style={{
                    display: 'flex',
                    gap: 16,
                    marginBottom: 12,
                    fontFamily: fonts.body,
                    fontSize: '0.78rem',
                    color: colors.textMuted,
                  }}
                >
                  <span>{post.date}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <FiClock size={12} /> {post.readTime}
                  </span>
                </div>
                <h3
                  style={{
                    fontFamily: fonts.heading,
                    fontSize: '1.1rem',
                    color: colors.white,
                    fontWeight: 700,
                    margin: '0 0 10px',
                    lineHeight: 1.4,
                  }}
                >
                  {post.title}
                </h3>
                <p
                  style={{
                    fontFamily: fonts.body,
                    fontSize: '0.88rem',
                    color: colors.textMuted,
                    lineHeight: 1.7,
                    margin: '0 0 18px',
                  }}
                >
                  {post.excerpt}
                </p>
                <span
                  style={{
                    fontFamily: fonts.heading,
                    fontSize: '0.85rem',
                    color: colors.highlight,
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  Read More <FiChevronRight size={14} />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* ─── Travel Tips ─── */}
      <section style={{ ...sectionPadding, background: colors.darkBg }}>
        <SectionTitle subtitle="Wisdom gained from years on the road">Travel Tips</SectionTitle>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: 24,
            maxWidth: 1000,
            margin: '0 auto',
          }}
        >
          {travelTips.map((tip, i) => {
            const Icon = tip.icon;
            return (
              <motion.div
                key={tip.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -6, borderColor: colors.secondary }}
                style={{
                  padding: '36px 28px',
                  borderRadius: 18,
                  background: colors.bg,
                  border: `1px solid rgba(42,157,143,0.15)`,
                  textAlign: 'center',
                  transition: 'border-color 0.3s',
                }}
              >
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: '50%',
                    background: `linear-gradient(135deg, ${colors.secondary}22, ${colors.secondary}44)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 20px',
                  }}
                >
                  <Icon size={28} color={colors.secondary} />
                </div>
                <h3
                  style={{
                    fontFamily: fonts.heading,
                    fontSize: '1.1rem',
                    color: colors.white,
                    fontWeight: 700,
                    margin: '0 0 10px',
                  }}
                >
                  {tip.title}
                </h3>
                <p
                  style={{
                    fontFamily: fonts.body,
                    fontSize: '0.88rem',
                    color: colors.textMuted,
                    lineHeight: 1.7,
                    margin: 0,
                  }}
                >
                  {tip.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ─── Photo Diary ─── */}
      <section style={sectionPadding}>
        <SectionTitle subtitle="Snapshots from the journey">Photo Diary</SectionTitle>
        <div style={{ position: 'relative', maxWidth: 1200, margin: '0 auto' }}>
          <button
            onClick={() => scrollPhotos(-1)}
            style={{
              position: 'absolute',
              left: -20,
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 10,
              width: 44,
              height: 44,
              borderRadius: '50%',
              background: colors.accent,
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
            }}
          >
            <FiChevronLeft size={22} color={colors.bg} />
          </button>
          <button
            onClick={() => scrollPhotos(1)}
            style={{
              position: 'absolute',
              right: -20,
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 10,
              width: 44,
              height: 44,
              borderRadius: '50%',
              background: colors.accent,
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
            }}
          >
            <FiChevronRight size={22} color={colors.bg} />
          </button>
          <div
            ref={scrollContainerRef}
            style={{
              display: 'flex',
              gap: 20,
              overflowX: 'auto',
              scrollSnapType: 'x mandatory',
              paddingBottom: 10,
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {photoDiary.map((photo, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03 }}
                style={{
                  flex: '0 0 340px',
                  scrollSnapAlign: 'start',
                  borderRadius: 16,
                  overflow: 'hidden',
                  position: 'relative',
                }}
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  style={{ width: '100%', height: 240, objectFit: 'cover', display: 'block' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: '40px 18px 14px',
                    background: 'linear-gradient(transparent, rgba(38,70,83,0.9))',
                  }}
                >
                  <p
                    style={{
                      fontFamily: fonts.body,
                      fontSize: '0.9rem',
                      color: colors.white,
                      margin: 0,
                      fontWeight: 500,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    <FiCamera size={14} color={colors.accent} /> {photo.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Bucket List ─── */}
      <section style={{ ...sectionPadding, background: colors.darkBg }}>
        <SectionTitle subtitle="Dreams still waiting to be chased">Bucket List</SectionTitle>
        <div
          style={{
            maxWidth: 700,
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: 14,
          }}
        >
          {bucketItems.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              onClick={() => toggleBucket(i)}
              whileHover={{ scale: 1.02 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '16px 20px',
                borderRadius: 12,
                background: item.checked ? `rgba(42,157,143,0.1)` : colors.bg,
                border: `1px solid ${item.checked ? colors.secondary + '44' : 'rgba(233,196,106,0.08)'}`,
                cursor: 'pointer',
                transition: 'all 0.3s',
              }}
            >
              {item.checked ? (
                <FiCheckCircle size={22} color={colors.secondary} />
              ) : (
                <FiCircle size={22} color={colors.textMuted} />
              )}
              <span
                style={{
                  fontFamily: fonts.body,
                  fontSize: '0.95rem',
                  color: item.checked ? colors.secondary : colors.white,
                  textDecoration: item.checked ? 'line-through' : 'none',
                  fontWeight: 500,
                }}
              >
                {item.destination}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── Contact / Follow ─── */}
      <section
        style={{
          ...sectionPadding,
          background: `linear-gradient(135deg, ${colors.bg} 0%, ${colors.lightBg} 100%)`,
        }}
      >
        <SectionTitle subtitle="Join me on the next adventure">Follow the Journey</SectionTitle>
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}
        >
          <motion.p
            variants={fadeUp}
            style={{
              fontFamily: fonts.body,
              fontSize: '1.05rem',
              color: colors.textMuted,
              lineHeight: 1.8,
              marginBottom: 36,
            }}
          >
            Get travel stories, destination guides, and exclusive tips delivered straight to your inbox.
            No spam, just wanderlust.
          </motion.p>

          <motion.div
            variants={fadeUp}
            style={{
              display: 'flex',
              gap: 12,
              justifyContent: 'center',
              marginBottom: 44,
              flexWrap: 'wrap',
            }}
          >
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                flex: '1 1 280px',
                maxWidth: 380,
                padding: '14px 22px',
                borderRadius: 50,
                border: `2px solid rgba(233,196,106,0.2)`,
                background: colors.darkBg,
                color: colors.white,
                fontFamily: fonts.body,
                fontSize: '0.95rem',
                outline: 'none',
                transition: 'border-color 0.3s',
              }}
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: '14px 32px',
                borderRadius: 50,
                background: `linear-gradient(135deg, ${colors.highlight}, ${colors.accent})`,
                border: 'none',
                color: colors.bg,
                fontFamily: fonts.heading,
                fontWeight: 700,
                fontSize: '0.9rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                letterSpacing: 1,
                textTransform: 'uppercase',
              }}
            >
              Subscribe <FiSend size={16} />
            </motion.button>
          </motion.div>

          <motion.div
            variants={fadeUp}
            style={{ display: 'flex', gap: 18, justifyContent: 'center', flexWrap: 'wrap' }}
          >
            {[
              { icon: FiInstagram, label: 'Instagram', color: colors.highlight },
              { icon: FiTwitter, label: 'Twitter', color: colors.secondary },
              { icon: FiYoutube, label: 'YouTube', color: colors.highlight },
              { icon: FiMail, label: 'Email', color: colors.accent },
            ].map((social) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.label}
                  href="#"
                  whileHover={{ y: -4, scale: 1.08 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '12px 22px',
                    borderRadius: 50,
                    background: `${social.color}18`,
                    border: `1px solid ${social.color}33`,
                    color: social.color,
                    textDecoration: 'none',
                    fontFamily: fonts.body,
                    fontSize: '0.88rem',
                    fontWeight: 500,
                    transition: 'all 0.3s',
                  }}
                >
                  <Icon size={18} />
                  {social.label}
                </motion.a>
              );
            })}
          </motion.div>
        </motion.div>
      </section>

      {/* ─── Footer ─── */}
      <footer
        style={{
          padding: '30px 20px',
          textAlign: 'center',
          borderTop: `1px solid rgba(233,196,106,0.1)`,
          background: colors.darkBg,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 8 }}>
          <FiCompass size={18} color={colors.accent} />
          <span style={{ fontFamily: fonts.heading, fontSize: '1rem', color: colors.white, fontWeight: 700, letterSpacing: 3 }}>
            WANDERLUST
          </span>
        </div>
        <p style={{ fontFamily: fonts.body, fontSize: '0.8rem', color: colors.textMuted, margin: 0 }}>
          The world is a book, and those who do not travel read only one page.
        </p>
      </footer>
    </div>
  );
}
