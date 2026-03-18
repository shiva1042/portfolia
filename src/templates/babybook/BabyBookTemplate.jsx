import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  FiHeart,
  FiStar,
  FiCamera,
  FiChevronDown,
  FiX,
  FiChevronLeft,
  FiChevronRight,
  FiClock,
  FiSun,
  FiMoon,
  FiSmile,
  FiMusic,
  FiFeather,
  FiAward,
  FiGift,
  FiMessageSquare,
  FiUser,
} from 'react-icons/fi';

const colors = {
  pink: '#FFB6C1',
  blue: '#89CFF0',
  cream: '#FFF8F0',
  mint: '#98D4BB',
  dark: '#5A4A42',
  light: '#FFFDF9',
  softPink: '#FFF0F3',
  softBlue: '#EBF5FF',
};

const fonts = {
  heading: "'Playfair Display', Georgia, serif",
  body: "'Poppins', Helvetica, Arial, sans-serif",
};

const birthDetails = [
  { label: 'Date', value: 'March 15, 2024', icon: FiSun },
  { label: 'Time', value: '7:42 AM', icon: FiClock },
  { label: 'Weight', value: '7 lbs 8 oz', icon: FiStar },
  { label: 'Height', value: '20 inches', icon: FiFeather },
];

const milestones = [
  { age: '1 Week', title: 'First Smile', description: 'Olivia gave us her very first smile during a morning cuddle. Our hearts melted instantly.', icon: FiSmile },
  { age: '2 Months', title: 'First Laugh', description: 'A tiny giggle that filled the whole room with joy. Dad was making silly faces.', icon: FiMusic },
  { age: '4 Months', title: 'Rolled Over', description: 'From tummy to back! She looked just as surprised as we were.', icon: FiStar },
  { age: '6 Months', title: 'First Solid Food', description: 'Sweet potatoes were a hit! Most of it ended up on her face though.', icon: FiGift },
  { age: '8 Months', title: 'First Tooth', description: 'That little tooth peeking through was the cutest thing we had ever seen.', icon: FiAward },
  { age: '10 Months', title: 'First Steps', description: 'Three wobbly steps from the couch to Daddy\'s arms. A standing ovation followed.', icon: FiHeart },
  { age: '12 Months', title: 'First Birthday', description: 'One whole year of pure love and happiness. The cake smash was legendary.', icon: FiSun },
];

const monthlyPhotos = [
  { month: 'Month 1', src: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=400&h=400&fit=crop', caption: 'Tiny and perfect' },
  { month: 'Month 2', src: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400&h=400&fit=crop', caption: 'Learning to smile' },
  { month: 'Month 3', src: 'https://images.unsplash.com/photo-1544776193-352d25ca82cd?w=400&h=400&fit=crop', caption: 'Curious eyes' },
  { month: 'Month 4', src: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=400&h=400&fit=crop', caption: 'Rolling adventures' },
  { month: 'Month 5', src: 'https://images.unsplash.com/photo-1504568954849-cb7336e8d98a?w=400&h=400&fit=crop', caption: 'Sitting up!' },
  { month: 'Month 6', src: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=400&h=400&fit=crop', caption: 'Half a year old' },
  { month: 'Month 7', src: 'https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?w=400&h=400&fit=crop', caption: 'Babbling away' },
  { month: 'Month 8', src: 'https://images.unsplash.com/photo-1519689373023-dd07c6c1edb0?w=400&h=400&fit=crop', caption: 'Little crawler' },
  { month: 'Month 9', src: 'https://images.unsplash.com/photo-1529231812519-0037c4a16056?w=400&h=400&fit=crop', caption: 'Standing tall' },
  { month: 'Month 10', src: 'https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=400&h=400&fit=crop', caption: 'First steps' },
  { month: 'Month 11', src: 'https://images.unsplash.com/photo-1522771930-78848d9293e8?w=400&h=400&fit=crop', caption: 'Little explorer' },
  { month: 'Month 12', src: 'https://images.unsplash.com/photo-1513807016979-36f4e97c27c6?w=400&h=400&fit=crop', caption: 'One year!' },
];

const firstYearMoments = [
  { title: 'First Bath', description: 'She splashed and giggled the entire time. The bathroom was soaked but our hearts were full.', icon: FiMoon },
  { title: 'First Outing', description: 'A sunny walk in the park. Olivia slept through most of it, but we were overjoyed.', icon: FiSun },
  { title: 'First Holiday', description: 'Baby\'s first Christmas was filled with wrapping paper, bows, and the sweetest photo in a tiny Santa outfit.', icon: FiGift },
  { title: 'First Word', description: '"Dada" - spoken at 9 months while reaching for a banana. Dad claims it counts.', icon: FiMusic },
];

const familyMessages = [
  { from: 'Grandma Rose', message: 'Our precious Olivia, you are the greatest gift. Grandma loves you more than all the stars in the sky.' },
  { from: 'Uncle James', message: 'Can\'t wait to teach you all about adventures, little one. The world is lucky to have you.' },
  { from: 'Auntie Sarah', message: 'You have your mama\'s eyes and your daddy\'s spirit. You are going to do amazing things, sweet girl.' },
];

function Section({ children, style, id }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.section id={id} ref={ref} initial={{ opacity: 0, y: 50 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, ease: 'easeOut' }} style={{ padding: '80px 20px', ...style }}>
      {children}
    </motion.section>
  );
}

function SectionTitle({ children, sub }) {
  return (
    <div style={{ textAlign: 'center', marginBottom: 50 }}>
      <h2 style={{ fontFamily: fonts.heading, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: colors.dark, margin: 0 }}>{children}</h2>
      {sub && <p style={{ fontFamily: fonts.body, fontSize: '0.95rem', color: colors.pink, marginTop: 10, maxWidth: 520, marginLeft: 'auto', marginRight: 'auto' }}>{sub}</p>}
      <div style={{ width: 70, height: 4, background: `linear-gradient(90deg, ${colors.pink}, ${colors.blue})`, margin: '18px auto 0', borderRadius: 2 }} />
    </div>
  );
}

function Hero() {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => { const h = () => setScrollY(window.scrollY); window.addEventListener('scroll', h, { passive: true }); return () => window.removeEventListener('scroll', h); }, []);
  return (
    <div style={{ position: 'relative', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', background: `linear-gradient(135deg, ${colors.softPink} 0%, ${colors.softBlue} 50%, ${colors.cream} 100%)` }}>
      <div style={{ position: 'absolute', inset: 0, opacity: 0.08 }}>
        {[...Array(20)].map((_, i) => (
          <motion.div key={i} animate={{ y: [0, -20, 0], opacity: [0.3, 0.7, 0.3] }} transition={{ repeat: Infinity, duration: 3 + i * 0.5, delay: i * 0.2 }} style={{ position: 'absolute', left: `${(i * 5) % 95}%`, top: `${(i * 7) % 90}%`, fontSize: 20, color: i % 2 === 0 ? colors.pink : colors.blue }}>
            {i % 3 === 0 ? '\u2605' : i % 3 === 1 ? '\u2764' : '\u2022'}
          </motion.div>
        ))}
      </div>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3 }} style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: 20 }}>
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200, delay: 0.5 }} style={{ width: 120, height: 120, borderRadius: '50%', margin: '0 auto 24px', background: `linear-gradient(135deg, ${colors.pink}, ${colors.blue})`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 8px 30px ${colors.pink}55` }}>
          <FiHeart size={48} color="#fff" />
        </motion.div>
        <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(2rem, 6vw, 4rem)', color: colors.dark, margin: 0, lineHeight: 1.2 }}>Welcome Baby Olivia</h1>
        <p style={{ fontFamily: fonts.body, color: colors.dark, fontSize: 'clamp(1rem, 2.5vw, 1.3rem)', marginTop: 12, opacity: 0.7 }}>Born March 15, 2024</p>
        <motion.div animate={{ y: [0, 12, 0] }} transition={{ repeat: Infinity, duration: 2 }} style={{ marginTop: 50, cursor: 'pointer' }} onClick={() => document.getElementById('birth')?.scrollIntoView({ behavior: 'smooth' })}>
          <FiChevronDown style={{ color: colors.pink, fontSize: 36 }} />
        </motion.div>
      </motion.div>
    </div>
  );
}

function BirthDetails() {
  return (
    <Section id="birth" style={{ background: colors.cream }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <SectionTitle sub="The most wonderful day of our lives">Birth Details</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 20 }}>
          {birthDetails.map((d, i) => {
            const Icon = d.icon;
            return (
              <motion.div key={d.label} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} style={{ background: '#fff', borderRadius: 20, padding: '28px 20px', textAlign: 'center', boxShadow: `0 4px 20px ${colors.pink}22` }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', margin: '0 auto 14px', background: i % 2 === 0 ? `${colors.pink}30` : `${colors.blue}30`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={24} color={i % 2 === 0 ? colors.pink : colors.blue} />
                </div>
                <p style={{ fontFamily: fonts.body, fontSize: '0.75rem', color: '#999', textTransform: 'uppercase', letterSpacing: 2, margin: '0 0 6px' }}>{d.label}</p>
                <p style={{ fontFamily: fonts.heading, fontSize: '1.2rem', color: colors.dark, margin: 0, fontWeight: 600 }}>{d.value}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

function MilestonesTimeline() {
  return (
    <Section style={{ background: colors.softPink }}>
      <div style={{ maxWidth: 700, margin: '0 auto' }}>
        <SectionTitle sub="Every little moment is a big deal">Milestones</SectionTitle>
        <div style={{ position: 'relative', paddingLeft: 44 }}>
          <div style={{ position: 'absolute', left: 18, top: 0, bottom: 0, width: 3, background: `linear-gradient(to bottom, ${colors.pink}, ${colors.blue}, ${colors.mint})`, borderRadius: 2 }} />
          {milestones.map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.div key={m.age} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} style={{ marginBottom: 28, position: 'relative' }}>
                <div style={{ position: 'absolute', left: -34, top: 4, width: 32, height: 32, borderRadius: '50%', background: i % 3 === 0 ? colors.pink : i % 3 === 1 ? colors.blue : colors.mint, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 0 4px ${colors.softPink}` }}>
                  <Icon size={14} color="#fff" />
                </div>
                <div style={{ background: '#fff', borderRadius: 16, padding: '18px 22px', boxShadow: `0 3px 14px ${colors.pink}15`, marginLeft: 12 }}>
                  <span style={{ fontFamily: fonts.body, fontSize: '0.75rem', color: colors.pink, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase' }}>{m.age}</span>
                  <h4 style={{ fontFamily: fonts.heading, fontSize: '1.1rem', color: colors.dark, margin: '4px 0 6px' }}>{m.title}</h4>
                  <p style={{ fontFamily: fonts.body, fontSize: '0.85rem', color: '#888', lineHeight: 1.6, margin: 0 }}>{m.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

function MonthlyPhotos() {
  const [lightbox, setLightbox] = useState(null);
  return (
    <Section style={{ background: colors.cream }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <SectionTitle sub="Watch me grow, month by month"><FiCamera style={{ verticalAlign: 'middle', marginRight: 10, color: colors.blue }} />Monthly Photos</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16 }}>
          {monthlyPhotos.map((p, i) => (
            <motion.div key={p.month} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }} whileHover={{ scale: 1.05, y: -4 }} onClick={() => setLightbox(i)} style={{ borderRadius: 18, overflow: 'hidden', cursor: 'pointer', background: '#fff', boxShadow: `0 4px 16px ${colors.pink}18`, transition: 'box-shadow 0.3s' }}>
              <img src={p.src} alt={p.month} style={{ width: '100%', height: 180, objectFit: 'cover', display: 'block' }} />
              <div style={{ padding: '12px 14px', textAlign: 'center' }}>
                <p style={{ fontFamily: fonts.heading, fontSize: '0.9rem', color: colors.dark, margin: '0 0 2px', fontWeight: 600 }}>{p.month}</p>
                <p style={{ fontFamily: fonts.body, fontSize: '0.75rem', color: '#aaa', margin: 0 }}>{p.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightbox(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.85)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
            <button onClick={(e) => { e.stopPropagation(); setLightbox(null); }} style={{ position: 'absolute', top: 20, right: 20, background: 'none', border: 'none', color: '#fff', fontSize: 32, cursor: 'pointer' }} aria-label="Close"><FiX /></button>
            <button onClick={(e) => { e.stopPropagation(); setLightbox((lightbox - 1 + monthlyPhotos.length) % monthlyPhotos.length); }} style={{ position: 'absolute', left: 20, top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '50%', width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 24, cursor: 'pointer' }} aria-label="Previous"><FiChevronLeft /></button>
            <motion.img key={lightbox} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} src={monthlyPhotos[lightbox].src} alt={monthlyPhotos[lightbox].month} onClick={(e) => e.stopPropagation()} style={{ maxWidth: '85vw', maxHeight: '80vh', borderRadius: 16, objectFit: 'contain' }} />
            <button onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % monthlyPhotos.length); }} style={{ position: 'absolute', right: 20, top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '50%', width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 24, cursor: 'pointer' }} aria-label="Next"><FiChevronRight /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}

function FirstYearMoments() {
  return (
    <Section style={{ background: colors.softBlue }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <SectionTitle sub="The firsts we will never forget">First Year Moments</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
          {firstYearMoments.map((m, i) => {
            const Icon = m.icon;
            return (
              <motion.div key={m.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} whileHover={{ y: -5 }} style={{ background: '#fff', borderRadius: 20, padding: '28px 22px', textAlign: 'center', boxShadow: `0 4px 18px ${colors.blue}18` }}>
                <div style={{ width: 54, height: 54, borderRadius: '50%', margin: '0 auto 14px', background: `linear-gradient(135deg, ${colors.blue}, ${colors.mint})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={24} color="#fff" />
                </div>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '1.1rem', color: colors.dark, margin: '0 0 8px' }}>{m.title}</h3>
                <p style={{ fontFamily: fonts.body, fontSize: '0.85rem', color: '#888', lineHeight: 1.65, margin: 0 }}>{m.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

function FamilyMessagesSection() {
  return (
    <Section style={{ background: colors.cream }}>
      <div style={{ maxWidth: 750, margin: '0 auto' }}>
        <SectionTitle sub="Words of love from those who adore you"><FiMessageSquare style={{ verticalAlign: 'middle', marginRight: 10, color: colors.mint }} />Family Messages</SectionTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {familyMessages.map((msg, i) => (
            <motion.div key={msg.from} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} style={{ background: '#fff', borderRadius: 18, padding: '24px 26px', boxShadow: `0 3px 16px ${colors.pink}15`, borderLeft: `4px solid ${i % 2 === 0 ? colors.pink : colors.blue}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: i % 2 === 0 ? `${colors.pink}30` : `${colors.blue}30`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FiUser size={16} color={i % 2 === 0 ? colors.pink : colors.blue} />
                </div>
                <span style={{ fontFamily: fonts.heading, fontSize: '1rem', color: colors.dark }}>{msg.from}</span>
              </div>
              <p style={{ fontFamily: fonts.body, fontSize: '0.9rem', color: '#777', lineHeight: 1.7, margin: 0, fontStyle: 'italic' }}>"{msg.message}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer style={{ background: `linear-gradient(135deg, ${colors.softPink} 0%, ${colors.softBlue} 100%)`, padding: '60px 20px 36px', textAlign: 'center' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ maxWidth: 500, margin: '0 auto' }}>
        <motion.div animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <FiHeart style={{ color: colors.pink, fontSize: 32, marginBottom: 18 }} />
        </motion.div>
        <p style={{ fontFamily: fonts.heading, fontSize: 'clamp(1.1rem, 3vw, 1.4rem)', color: colors.dark, lineHeight: 1.6, margin: '0 0 8px', fontStyle: 'italic' }}>"You are our greatest adventure, little one."</p>
        <div style={{ width: 50, height: 2, background: `linear-gradient(90deg, ${colors.pink}, ${colors.blue})`, margin: '24px auto', opacity: 0.5 }} />
        <p style={{ fontFamily: fonts.body, fontSize: '0.78rem', color: colors.dark, margin: 0, opacity: 0.4 }}>Made with love for Baby Olivia &bull; {new Date().getFullYear()}</p>
      </motion.div>
    </footer>
  );
}

export default function BabyBookTemplate() {
  return (
    <div style={{ fontFamily: fonts.body, background: colors.cream, color: colors.dark, overflowX: 'hidden' }}>
      <Hero />
      <BirthDetails />
      <MilestonesTimeline />
      <MonthlyPhotos />
      <FirstYearMoments />
      <FamilyMessagesSection />
      <Footer />
    </div>
  );
}
