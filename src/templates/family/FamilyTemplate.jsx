import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  FiHeart,
  FiStar,
  FiMapPin,
  FiCalendar,
  FiCamera,
  FiChevronDown,
  FiX,
  FiChevronLeft,
  FiChevronRight,
  FiSend,
  FiUser,
  FiMail,
  FiMessageSquare,
  FiCompass,
  FiUsers,
  FiHome,
  FiMusic,
  FiBook,
  FiCoffee,
  FiSun,
  FiAward,
  FiGift,
} from 'react-icons/fi';

const colors = {
  bg: '#fefae0',
  accent: '#606c38',
  dark: '#283618',
  secondary: '#dda15e',
  warm: '#bc6c25',
  light: '#fefcf3',
  cream: '#f5f0dc',
};

const fonts = {
  heading: "'Playfair Display', Georgia, serif",
  body: "'Poppins', Helvetica, Arial, sans-serif",
};

const familyMembers = [
  {
    name: 'James Anderson',
    role: 'Dad',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
    funFact: 'Can barbecue anything to perfection',
    hobbies: ['Woodworking', 'Fishing', 'Coaching Little League'],
    bio: 'The rock of our family. Always ready with a dad joke and a warm hug.',
  },
  {
    name: 'Sarah Anderson',
    role: 'Mom',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&crop=face',
    funFact: 'Has a secret award-winning chili recipe',
    hobbies: ['Gardening', 'Yoga', 'Baking'],
    bio: 'The heart of our home. Her laughter fills every room with warmth.',
  },
  {
    name: 'Emily Anderson',
    role: 'Daughter',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face',
    funFact: 'Can name every constellation in the night sky',
    hobbies: ['Painting', 'Soccer', 'Reading'],
    bio: 'Our creative star. She sees beauty in everything around her.',
  },
  {
    name: 'Ethan Anderson',
    role: 'Son',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop&crop=face',
    funFact: 'Built his first treehouse at age 10',
    hobbies: ['Basketball', 'Guitar', 'Science experiments'],
    bio: 'Our adventurous explorer. Always curious, always building something new.',
  },
];

const timelineEvents = [
  { year: '2005', title: 'Our Wedding Day', description: 'James and Sarah said "I do" in a beautiful garden ceremony surrounded by family and friends.', icon: FiHeart },
  { year: '2007', title: 'Emily Was Born', description: 'Our little sunshine arrived on a warm spring morning, filling our hearts with joy.', icon: FiStar },
  { year: '2009', title: 'Ethan Joined Us', description: 'Our family felt complete the moment Ethan opened his eyes and smiled at the world.', icon: FiStar },
  { year: '2012', title: 'Moved to Our Forever Home', description: 'We found the perfect house with a big backyard, a garden, and room for everyone to grow.', icon: FiHome },
  { year: '2016', title: 'Cross-Country Road Trip', description: 'Three weeks, 15 states, and a lifetime of memories from coast to coast.', icon: FiMapPin },
  { year: '2019', title: 'Family Reunion', description: 'Hosted 50+ family members for the biggest Anderson gathering in a decade.', icon: FiUsers },
  { year: '2023', title: 'European Adventure', description: 'Two magical weeks exploring Italy, France, and Spain together.', icon: FiCompass },
];

const galleryPhotos = [
  { src: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=500&h=400&fit=crop', caption: 'Sunday morning pancakes', span: 'wide' },
  { src: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=500&h=600&fit=crop', caption: 'Beach day at sunset', span: 'tall' },
  { src: 'https://images.unsplash.com/photo-1609220136736-443140cffec6?w=500&h=400&fit=crop', caption: 'Holiday traditions', span: 'normal' },
  { src: 'https://images.unsplash.com/photo-1504439904031-93ded9f93e4e?w=500&h=500&fit=crop', caption: 'Autumn adventures', span: 'normal' },
  { src: 'https://images.unsplash.com/photo-1581952976147-5a2d15560349?w=500&h=400&fit=crop', caption: 'Game night champions', span: 'wide' },
  { src: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=500&h=600&fit=crop', caption: 'Backyard campfire', span: 'tall' },
];

const familyValues = [
  { title: 'Love', icon: FiHeart, description: 'Love is the foundation of everything we do. We show it through our actions, our words, and our unwavering support for each other.' },
  { title: 'Respect', icon: FiAward, description: 'We honor each other\'s individuality, listen with open hearts, and treat everyone with the kindness they deserve.' },
  { title: 'Adventure', icon: FiCompass, description: 'Life is meant to be explored. We seek new experiences, embrace the unknown, and create stories worth telling.' },
  { title: 'Togetherness', icon: FiUsers, description: 'Our greatest strength is each other. Whether celebrating or facing challenges, we always stand together.' },
];

const traditions = [
  {
    title: 'Holiday Baking Extravaganza',
    season: 'Winter',
    description: 'Every December, our kitchen transforms into a bakery wonderland. Grandma\'s sugar cookie recipe, gingerbread houses, and enough frosting to cover the entire neighborhood.',
    icon: FiCoffee,
    photo: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=400&h=300&fit=crop',
  },
  {
    title: 'Summer Road Trip',
    season: 'Summer',
    description: 'Windows down, music up, snacks packed to the roof. Every summer we pick a new destination and hit the open road as a family. The wrong turns always lead to the best stories.',
    icon: FiSun,
    photo: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=400&h=300&fit=crop',
  },
  {
    title: 'Friday Game Nights',
    season: 'All Year',
    description: 'Phones away, board games out. Every Friday night belongs to friendly competition, laughter, and the occasional (totally fair) rules debate. Dad still claims he\'s never lost at Scrabble.',
    icon: FiMusic,
    photo: 'https://images.unsplash.com/photo-1581952976147-5a2d15560349?w=400&h=300&fit=crop',
  },
];

/* ------------------------------------------------------------------ */
/* Animated section wrapper                                            */
/* ------------------------------------------------------------------ */
function Section({ children, style, id }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.section
      id={id}
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      style={{ padding: '80px 20px', ...style }}
    >
      {children}
    </motion.section>
  );
}

function SectionTitle({ children, sub }) {
  return (
    <div style={{ textAlign: 'center', marginBottom: 50 }}>
      <h2 style={{ fontFamily: fonts.heading, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: colors.dark, margin: 0 }}>
        {children}
      </h2>
      {sub && (
        <p style={{ fontFamily: fonts.body, fontSize: '1.05rem', color: colors.warm, marginTop: 10, maxWidth: 560, marginLeft: 'auto', marginRight: 'auto' }}>
          {sub}
        </p>
      )}
      <div style={{ width: 70, height: 4, background: colors.secondary, margin: '18px auto 0', borderRadius: 2 }} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 1. Hero                                                             */
/* ------------------------------------------------------------------ */
function Hero() {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const handler = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <div style={{
      position: 'relative', height: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', overflow: 'hidden', background: colors.dark,
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'url(https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1600&h=900&fit=crop)',
        backgroundSize: 'cover', backgroundPosition: 'center',
        transform: `translateY(${scrollY * 0.3}px)`, filter: 'brightness(0.55)',
      }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(40,54,24,0.45) 0%, rgba(40,54,24,0.7) 100%)' }} />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: 20 }}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 16 }}
        >
          <FiHeart style={{ color: colors.secondary, fontSize: 24 }} />
          <span style={{ fontFamily: fonts.body, color: colors.secondary, letterSpacing: 4, fontSize: '0.85rem', textTransform: 'uppercase' }}>
            Est. 2005
          </span>
          <FiHeart style={{ color: colors.secondary, fontSize: 24 }} />
        </motion.div>
        <h1 style={{
          fontFamily: fonts.heading, fontSize: 'clamp(2.4rem, 7vw, 5rem)', color: '#fff',
          margin: 0, lineHeight: 1.15, textShadow: '0 2px 20px rgba(0,0,0,0.3)',
        }}>
          The Anderson Family
        </h1>
        <p style={{ fontFamily: fonts.body, color: '#ffffffcc', fontSize: 'clamp(1rem, 2.5vw, 1.35rem)', marginTop: 18, maxWidth: 550, marginLeft: 'auto', marginRight: 'auto' }}>
          Where love grows, laughter echoes, and every day is a new adventure together.
        </p>
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          style={{ marginTop: 50, cursor: 'pointer' }}
          onClick={() => document.getElementById('members')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <FiChevronDown style={{ color: colors.secondary, fontSize: 36 }} />
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Family Members                                                   */
/* ------------------------------------------------------------------ */
function MemberCard({ member, index }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#fff', borderRadius: 20, padding: '36px 24px', textAlign: 'center',
        boxShadow: hovered ? '0 16px 40px rgba(40,54,24,0.15)' : '0 4px 20px rgba(40,54,24,0.08)',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        transition: 'all 0.35s ease', position: 'relative', overflow: 'hidden',
      }}
    >
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 6,
        background: `linear-gradient(90deg, ${colors.accent}, ${colors.secondary})`,
      }} />
      <div style={{
        width: 130, height: 130, borderRadius: '50%', margin: '0 auto 18px',
        border: `4px solid ${colors.secondary}`, padding: 4,
        background: `linear-gradient(135deg, ${colors.secondary}, ${colors.accent})`,
      }}>
        <img src={member.photo} alt={member.name} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
      </div>
      <span style={{
        fontFamily: fonts.body, fontSize: '0.75rem', letterSpacing: 2, textTransform: 'uppercase',
        color: colors.accent, fontWeight: 600, display: 'inline-block', marginBottom: 6,
        background: `${colors.accent}15`, padding: '3px 14px', borderRadius: 20,
      }}>
        {member.role}
      </span>
      <h3 style={{ fontFamily: fonts.heading, fontSize: '1.35rem', color: colors.dark, margin: '8px 0 6px' }}>{member.name}</h3>
      <p style={{ fontFamily: fonts.body, fontSize: '0.92rem', color: '#666', lineHeight: 1.6, margin: '0 0 14px' }}>{member.bio}</p>
      <div style={{
        background: colors.cream, borderRadius: 12, padding: '12px 16px', marginBottom: 14,
      }}>
        <p style={{ fontFamily: fonts.body, fontSize: '0.82rem', color: colors.warm, margin: 0, fontStyle: 'italic' }}>
          <FiStar style={{ verticalAlign: 'middle', marginRight: 6 }} />
          {member.funFact}
        </p>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
        {member.hobbies.map((hobby) => (
          <span key={hobby} style={{
            fontFamily: fonts.body, fontSize: '0.75rem', background: `${colors.accent}12`,
            color: colors.accent, padding: '4px 12px', borderRadius: 20, fontWeight: 500,
          }}>
            {hobby}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

function FamilyMembers() {
  return (
    <Section id="members" style={{ background: colors.bg }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <SectionTitle sub="Get to know the wonderful people who make this family special">Meet Our Family</SectionTitle>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 28,
        }}>
          {familyMembers.map((m, i) => <MemberCard key={m.name} member={m} index={i} />)}
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Family Timeline                                                  */
/* ------------------------------------------------------------------ */
function TimelineItem({ event, index }) {
  const isLeft = index % 2 === 0;
  const Icon = event.icon;
  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: 0.1 }}
      style={{
        display: 'flex', alignItems: 'flex-start', justifyContent: isLeft ? 'flex-end' : 'flex-start',
        width: '50%', alignSelf: isLeft ? 'flex-start' : 'flex-end',
        paddingRight: isLeft ? 40 : 0, paddingLeft: isLeft ? 0 : 40,
        position: 'relative', marginBottom: 20,
      }}
    >
      {/* connector dot */}
      <div style={{
        position: 'absolute', top: 12,
        [isLeft ? 'right' : 'left']: -18,
        width: 36, height: 36, borderRadius: '50%', background: colors.secondary,
        display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2,
        boxShadow: `0 0 0 5px ${colors.cream}`,
      }}>
        <Icon size={16} color="#fff" />
      </div>
      <div style={{
        background: '#fff', borderRadius: 16, padding: '22px 26px',
        boxShadow: '0 4px 18px rgba(40,54,24,0.08)', maxWidth: 380, width: '100%',
      }}>
        <span style={{ fontFamily: fonts.body, fontSize: '0.78rem', color: colors.secondary, fontWeight: 700, letterSpacing: 1 }}>{event.year}</span>
        <h4 style={{ fontFamily: fonts.heading, fontSize: '1.15rem', color: colors.dark, margin: '4px 0 8px' }}>{event.title}</h4>
        <p style={{ fontFamily: fonts.body, fontSize: '0.88rem', color: '#666', lineHeight: 1.65, margin: 0 }}>{event.description}</p>
      </div>
    </motion.div>
  );
}

function FamilyTimeline() {
  return (
    <Section style={{ background: colors.cream }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <SectionTitle sub="The milestones that shaped our story">Our Family Journey</SectionTitle>
        {/* mobile-friendly: stack, desktop: alternating */}
        {/* Desktop timeline with center line */}
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {/* vertical line */}
          <div style={{
            position: 'absolute', left: '50%', top: 0, bottom: 0, width: 3,
            background: `linear-gradient(to bottom, ${colors.secondary}, ${colors.accent})`,
            transform: 'translateX(-50%)', borderRadius: 2,
          }} />
          {timelineEvents.map((ev, i) => <TimelineItem key={ev.year} event={ev} index={i} />)}
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Photo Gallery                                                    */
/* ------------------------------------------------------------------ */
function PhotoGallery() {
  const [lightbox, setLightbox] = useState(null);

  const spanStyles = {
    wide: { gridColumn: 'span 2' },
    tall: { gridRow: 'span 2' },
    normal: {},
  };

  return (
    <Section style={{ background: colors.bg }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <SectionTitle sub="Snapshots of our happiest moments together">
          <FiCamera style={{ verticalAlign: 'middle', marginRight: 10, color: colors.secondary }} />
          Photo Gallery
        </SectionTitle>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gridAutoRows: 220, gap: 16,
        }}>
          {galleryPhotos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.03 }}
              onClick={() => setLightbox(i)}
              style={{
                borderRadius: 16, overflow: 'hidden', cursor: 'pointer',
                position: 'relative', ...spanStyles[photo.span],
              }}
            >
              <img src={photo.src} alt={photo.caption} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(40,54,24,0.7) 0%, transparent 50%)',
                display: 'flex', alignItems: 'flex-end', padding: 18,
                opacity: 0, transition: 'opacity 0.3s',
              }}
                onMouseEnter={(e) => { e.currentTarget.style.opacity = 1; }}
                onMouseLeave={(e) => { e.currentTarget.style.opacity = 0; }}
              >
                <span style={{ fontFamily: fonts.body, color: '#fff', fontSize: '0.9rem', fontWeight: 500 }}>{photo.caption}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            style={{
              position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.88)', zIndex: 9999,
              display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20,
            }}
          >
            <button
              onClick={(e) => { e.stopPropagation(); setLightbox(null); }}
              style={{
                position: 'absolute', top: 20, right: 20, background: 'none', border: 'none',
                color: '#fff', fontSize: 32, cursor: 'pointer', zIndex: 10,
              }}
              aria-label="Close lightbox"
            >
              <FiX />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setLightbox((lightbox - 1 + galleryPhotos.length) % galleryPhotos.length); }}
              style={{
                position: 'absolute', left: 20, top: '50%', transform: 'translateY(-50%)',
                background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '50%',
                width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontSize: 24, cursor: 'pointer',
              }}
              aria-label="Previous photo"
            >
              <FiChevronLeft />
            </button>
            <motion.img
              key={lightbox}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              src={galleryPhotos[lightbox].src}
              alt={galleryPhotos[lightbox].caption}
              onClick={(e) => e.stopPropagation()}
              style={{ maxWidth: '85vw', maxHeight: '80vh', borderRadius: 12, objectFit: 'contain' }}
            />
            <button
              onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % galleryPhotos.length); }}
              style={{
                position: 'absolute', right: 20, top: '50%', transform: 'translateY(-50%)',
                background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '50%',
                width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontSize: 24, cursor: 'pointer',
              }}
              aria-label="Next photo"
            >
              <FiChevronRight />
            </button>
            <p style={{
              position: 'absolute', bottom: 30, left: '50%', transform: 'translateX(-50%)',
              fontFamily: fonts.body, color: '#ffffffcc', fontSize: '0.95rem',
            }}>
              {galleryPhotos[lightbox].caption}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Family Values                                                    */
/* ------------------------------------------------------------------ */
function FamilyValuesSection() {
  return (
    <Section style={{ background: colors.dark }}>
      <div style={{ maxWidth: 1050, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 50 }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: '#fff', margin: 0 }}>What We Stand For</h2>
          <p style={{ fontFamily: fonts.body, fontSize: '1.05rem', color: colors.secondary, marginTop: 10, maxWidth: 560, marginLeft: 'auto', marginRight: 'auto' }}>
            The guiding principles that hold our family together through every season of life.
          </p>
          <div style={{ width: 70, height: 4, background: colors.secondary, margin: '18px auto 0', borderRadius: 2 }} />
        </div>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 24,
        }}>
          {familyValues.map((val, i) => {
            const Icon = val.icon;
            return (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                whileHover={{ y: -5 }}
                style={{
                  background: 'rgba(255,255,255,0.07)', borderRadius: 18, padding: '32px 24px',
                  textAlign: 'center', border: '1px solid rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(4px)', transition: 'background 0.3s',
                }}
              >
                <div style={{
                  width: 64, height: 64, borderRadius: '50%', margin: '0 auto 18px',
                  background: `linear-gradient(135deg, ${colors.accent}, ${colors.secondary})`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Icon size={28} color="#fff" />
                </div>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '1.25rem', color: '#fff', margin: '0 0 10px' }}>{val.title}</h3>
                <p style={{ fontFamily: fonts.body, fontSize: '0.88rem', color: 'rgba(255,255,255,0.72)', lineHeight: 1.7, margin: 0 }}>{val.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Family Traditions                                                */
/* ------------------------------------------------------------------ */
function TraditionsSection() {
  return (
    <Section style={{ background: colors.bg }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <SectionTitle sub="The rituals that make our family uniquely ours">Our Favorite Traditions</SectionTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
          {traditions.map((t, i) => {
            const Icon = t.icon;
            const isReversed = i % 2 !== 0;
            return (
              <motion.div
                key={t.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                style={{
                  display: 'flex', flexWrap: 'wrap', gap: 28,
                  flexDirection: isReversed ? 'row-reverse' : 'row',
                  background: '#fff', borderRadius: 20, overflow: 'hidden',
                  boxShadow: '0 4px 20px rgba(40,54,24,0.08)',
                }}
              >
                <div style={{ flex: '1 1 320px', minHeight: 260 }}>
                  <img src={t.photo} alt={t.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                </div>
                <div style={{ flex: '1 1 320px', padding: '32px 30px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <div style={{
                      width: 40, height: 40, borderRadius: '50%', background: `${colors.accent}18`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <Icon size={20} color={colors.accent} />
                    </div>
                    <span style={{
                      fontFamily: fonts.body, fontSize: '0.75rem', color: colors.secondary,
                      fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase',
                    }}>
                      {t.season}
                    </span>
                  </div>
                  <h3 style={{ fontFamily: fonts.heading, fontSize: '1.4rem', color: colors.dark, margin: '0 0 12px' }}>{t.title}</h3>
                  <p style={{ fontFamily: fonts.body, fontSize: '0.92rem', color: '#666', lineHeight: 1.7, margin: 0 }}>{t.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 7. Guestbook                                                        */
/* ------------------------------------------------------------------ */
function Guestbook() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [entries, setEntries] = useState([
    { name: 'Grandma Rose', message: 'So proud of this beautiful family! Love you all to the moon and back.', date: 'Jan 2024' },
    { name: 'Uncle Mike', message: 'The Anderson crew never fails to bring a smile. Can\'t wait for the next reunion!', date: 'Mar 2024' },
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.message) return;
    setEntries([{ name: form.name, message: form.message, date: 'Just now' }, ...entries]);
    setForm({ name: '', email: '', message: '' });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const inputBase = {
    fontFamily: fonts.body, fontSize: '0.95rem', padding: '14px 18px',
    borderRadius: 12, border: `1.5px solid ${colors.cream}`, outline: 'none',
    width: '100%', boxSizing: 'border-box', background: '#fff',
    transition: 'border-color 0.25s',
  };

  return (
    <Section style={{ background: colors.cream }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <SectionTitle sub="We'd love to hear from our friends and family">
          <FiBook style={{ verticalAlign: 'middle', marginRight: 10, color: colors.secondary }} />
          Family Guestbook
        </SectionTitle>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{
            background: '#fff', borderRadius: 20, padding: '36px 32px',
            boxShadow: '0 4px 20px rgba(40,54,24,0.08)', marginBottom: 36,
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
            <div style={{ position: 'relative' }}>
              <FiUser style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#aaa' }} />
              <input
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                style={{ ...inputBase, paddingLeft: 42 }}
                onFocus={(e) => { e.target.style.borderColor = colors.accent; }}
                onBlur={(e) => { e.target.style.borderColor = colors.cream; }}
              />
            </div>
            <div style={{ position: 'relative' }}>
              <FiMail style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#aaa' }} />
              <input
                type="email"
                placeholder="Email (optional)"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                style={{ ...inputBase, paddingLeft: 42 }}
                onFocus={(e) => { e.target.style.borderColor = colors.accent; }}
                onBlur={(e) => { e.target.style.borderColor = colors.cream; }}
              />
            </div>
          </div>
          <div style={{ position: 'relative', marginBottom: 18 }}>
            <FiMessageSquare style={{ position: 'absolute', left: 14, top: 16, color: '#aaa' }} />
            <textarea
              placeholder="Leave a warm message for the Andersons..."
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              style={{ ...inputBase, paddingLeft: 42, resize: 'vertical' }}
              onFocus={(e) => { e.target.style.borderColor = colors.accent; }}
              onBlur={(e) => { e.target.style.borderColor = colors.cream; }}
            />
          </div>
          <button
            type="submit"
            style={{
              fontFamily: fonts.body, fontSize: '0.95rem', fontWeight: 600,
              background: `linear-gradient(135deg, ${colors.accent}, ${colors.dark})`,
              color: '#fff', border: 'none', borderRadius: 12, padding: '14px 36px',
              cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8,
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(40,54,24,0.25)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            <FiSend size={16} /> Sign the Guestbook
          </button>
          <AnimatePresence>
            {submitted && (
              <motion.span
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                style={{ marginLeft: 16, fontFamily: fonts.body, fontSize: '0.88rem', color: colors.accent, fontWeight: 500 }}
              >
                Thank you for your lovely message!
              </motion.span>
            )}
          </AnimatePresence>
        </motion.form>

        {/* Guestbook entries */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {entries.map((entry, i) => (
            <motion.div
              key={`${entry.name}-${i}`}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              style={{
                background: '#fff', borderRadius: 16, padding: '22px 26px',
                boxShadow: '0 2px 12px rgba(40,54,24,0.05)', borderLeft: `4px solid ${colors.secondary}`,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontFamily: fonts.heading, fontSize: '1.05rem', color: colors.dark }}>{entry.name}</span>
                <span style={{ fontFamily: fonts.body, fontSize: '0.78rem', color: '#aaa' }}>{entry.date}</span>
              </div>
              <p style={{ fontFamily: fonts.body, fontSize: '0.9rem', color: '#666', lineHeight: 1.6, margin: 0 }}>"{entry.message}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 8. Footer                                                           */
/* ------------------------------------------------------------------ */
function Footer() {
  return (
    <footer style={{
      background: `linear-gradient(135deg, ${colors.dark} 0%, #1a2410 100%)`,
      padding: '60px 20px 36px', textAlign: 'center',
    }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ maxWidth: 650, margin: '0 auto' }}
      >
        <FiHeart style={{ color: colors.secondary, fontSize: 32, marginBottom: 18 }} />
        <blockquote style={{
          fontFamily: fonts.heading, fontSize: 'clamp(1.2rem, 3vw, 1.6rem)',
          color: '#ffffffdd', lineHeight: 1.6, margin: '0 0 12px', fontStyle: 'italic',
        }}>
          "Family is not an important thing. It's everything."
        </blockquote>
        <p style={{ fontFamily: fonts.body, fontSize: '0.88rem', color: 'rgba(255,255,255,0.45)', margin: '0 0 30px' }}>
          — Michael J. Fox
        </p>
        <div style={{ width: 50, height: 2, background: colors.secondary, margin: '0 auto 30px', opacity: 0.5 }} />
        <div style={{ display: 'flex', justifyContent: 'center', gap: 20, marginBottom: 26 }}>
          {['Home', 'Members', 'Gallery', 'Guestbook'].map((label) => (
            <span
              key={label}
              style={{
                fontFamily: fonts.body, fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)',
                cursor: 'pointer', transition: 'color 0.25s',
              }}
              onMouseEnter={(e) => { e.target.style.color = colors.secondary; }}
              onMouseLeave={(e) => { e.target.style.color = 'rgba(255,255,255,0.5)'; }}
            >
              {label}
            </span>
          ))}
        </div>
        <p style={{ fontFamily: fonts.body, fontSize: '0.78rem', color: 'rgba(255,255,255,0.3)', margin: 0 }}>
          Made with <FiHeart style={{ verticalAlign: 'middle', color: colors.secondary, fontSize: 13 }} /> by The Anderson Family &bull; {new Date().getFullYear()}
        </p>
      </motion.div>
    </footer>
  );
}

/* ================================================================== */
/* Main Template                                                       */
/* ================================================================== */
export default function FamilyTemplate() {
  return (
    <div style={{ fontFamily: fonts.body, background: colors.bg, color: colors.dark, overflowX: 'hidden' }}>
      <Hero />
      <FamilyMembers />
      <FamilyTimeline />
      <PhotoGallery />
      <FamilyValuesSection />
      <TraditionsSection />
      <Guestbook />
      <Footer />
    </div>
  );
}
