import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  FiUsers,
  FiHeart,
  FiBookOpen,
  FiCamera,
  FiChevronDown,
  FiX,
  FiChevronLeft,
  FiChevronRight,
  FiStar,
  FiAward,
  FiMail,
  FiUser,
  FiMessageSquare,
  FiSend,
  FiFeather,
  FiHome,
  FiClock,
  FiGift,
} from 'react-icons/fi';

const colors = {
  walnut: '#5C3317',
  gold: '#D4A843',
  parchment: '#F4EDDE',
  green: '#4A7C59',
  dark: '#3A2010',
  light: '#FAF6EE',
};

const fonts = {
  heading: "'Playfair Display', Georgia, serif",
  body: "'Lora', Georgia, serif",
};

const generations = [
  {
    gen: 'First Generation',
    members: [
      { name: 'William Morrison', years: '1920-1998', role: 'Patriarch', photo: 'https://images.unsplash.com/photo-1566616213894-2d4e1baee5d8?w=200&h=200&fit=crop&crop=face' },
      { name: 'Eleanor Morrison', years: '1924-2005', role: 'Matriarch', photo: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=200&h=200&fit=crop&crop=face' },
    ],
  },
  {
    gen: 'Second Generation',
    members: [
      { name: 'Robert Morrison', years: '1948-Present', role: 'Eldest Son', photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face' },
      { name: 'Margaret Morrison-Hall', years: '1952-Present', role: 'Daughter', photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face' },
      { name: 'Thomas Morrison', years: '1955-Present', role: 'Youngest Son', photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=face' },
    ],
  },
  {
    gen: 'Third Generation',
    members: [
      { name: 'James Morrison', years: '1978-Present', role: 'Grandson', photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face' },
      { name: 'Sarah Morrison', years: '1982-Present', role: 'Granddaughter', photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face' },
      { name: 'David Hall', years: '1980-Present', role: 'Grandson', photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face' },
    ],
  },
];

const historyEvents = [
  { year: '1918', title: 'Family Origins', description: 'The Morrison family settled in Virginia, establishing roots that would span generations.', icon: FiHome },
  { year: '1945', title: 'Post-War New Beginning', description: 'William returned from service and married Eleanor, beginning a new chapter of hope.', icon: FiHeart },
  { year: '1965', title: 'The Family Farm', description: 'The Morrisons purchased 200 acres of farmland that became the heart of family gatherings.', icon: FiFeather },
  { year: '1990', title: 'Family Business Founded', description: 'Robert and Thomas started Morrison & Sons, carrying forward their father\'s entrepreneurial spirit.', icon: FiAward },
  { year: '2010', title: 'Heritage Preservation', description: 'The family began documenting their history, collecting stories and photographs from every generation.', icon: FiBookOpen },
];

const galleryPhotos = [
  { src: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=500&h=400&fit=crop', caption: 'Family homestead, 1955' },
  { src: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=500&h=400&fit=crop', caption: 'Summer reunion, 1978' },
  { src: 'https://images.unsplash.com/photo-1609220136736-443140cffec6?w=500&h=400&fit=crop', caption: 'Holiday gathering, 1985' },
  { src: 'https://images.unsplash.com/photo-1504439904031-93ded9f93e4e?w=500&h=400&fit=crop', caption: 'Golden anniversary, 1995' },
  { src: 'https://images.unsplash.com/photo-1581952976147-5a2d15560349?w=500&h=400&fit=crop', caption: 'Four generations, 2005' },
  { src: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=500&h=400&fit=crop', caption: 'Family farm today' },
];

const familyValues = [
  { title: 'Faith & Devotion', icon: FiStar, text: 'Our faith has been the cornerstone of every Morrison generation, guiding us through trials and triumphs alike.' },
  { title: 'Hard Work', icon: FiAward, text: 'From the farmlands to the boardroom, Morrisons have always believed that honest labor builds character and legacy.' },
  { title: 'Family First', icon: FiHeart, text: 'No matter where life takes us, family remains the anchor. We gather, we support, we celebrate together.' },
  { title: 'Generosity', icon: FiGift, text: 'Sharing our blessings with community and kin alike has been a Morrison tradition since the very beginning.' },
];

const traditions = [
  { title: 'Thanksgiving at the Homestead', description: 'Every November, the entire family gathers at the original Morrison farm for a feast that spans three tables and two generations of recipes.', icon: FiHome },
  { title: 'The Morrison Family Reunion', description: 'Held every five years, our reunion brings together over 100 family members from across the country for a weekend of stories, games, and connection.', icon: FiUsers },
  { title: 'Sunday Suppers', description: 'A tradition started by Eleanor Morrison, Sunday suppers remain sacred. The kitchen fills with the aroma of her famous pot roast recipe.', icon: FiClock },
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
      <h2 style={{ fontFamily: fonts.heading, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: colors.walnut, margin: 0 }}>{children}</h2>
      {sub && <p style={{ fontFamily: fonts.body, fontSize: '1rem', color: colors.green, marginTop: 10, maxWidth: 560, marginLeft: 'auto', marginRight: 'auto' }}>{sub}</p>}
      <div style={{ width: 70, height: 4, background: colors.gold, margin: '18px auto 0', borderRadius: 2 }} />
    </div>
  );
}

function Hero() {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const handler = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);
  return (
    <div style={{ position: 'relative', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', background: colors.dark }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1600&h=900&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center', transform: `translateY(${scrollY * 0.3}px)`, filter: 'brightness(0.4) sepia(0.3)' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(92,51,23,0.4) 0%, rgba(58,32,16,0.7) 100%)' }} />
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3 }} style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: 20 }}>
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <FiFeather style={{ color: colors.gold, fontSize: 22 }} />
          <span style={{ fontFamily: fonts.body, color: colors.gold, letterSpacing: 4, fontSize: '0.85rem', textTransform: 'uppercase' }}>Since 1918</span>
          <FiFeather style={{ color: colors.gold, fontSize: 22 }} />
        </motion.div>
        <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(2.4rem, 7vw, 5rem)', color: '#fff', margin: 0, lineHeight: 1.15, textShadow: '0 2px 20px rgba(0,0,0,0.3)' }}>The Morrison Family Legacy</h1>
        <p style={{ fontFamily: fonts.body, color: '#ffffffcc', fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', marginTop: 18, maxWidth: 550, marginLeft: 'auto', marginRight: 'auto' }}>Honoring the roots that ground us and the branches that reach toward tomorrow.</p>
        <motion.div animate={{ y: [0, 12, 0] }} transition={{ repeat: Infinity, duration: 2 }} style={{ marginTop: 50, cursor: 'pointer' }} onClick={() => document.getElementById('tree')?.scrollIntoView({ behavior: 'smooth' })}>
          <FiChevronDown style={{ color: colors.gold, fontSize: 36 }} />
        </motion.div>
      </motion.div>
    </div>
  );
}

function FamilyTree() {
  return (
    <Section id="tree" style={{ background: colors.parchment }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <SectionTitle sub="Tracing our lineage through the generations">Our Family Tree</SectionTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 48, alignItems: 'center' }}>
          {generations.map((gen, gi) => (
            <motion.div key={gen.gen} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: gi * 0.15 }} style={{ textAlign: 'center', width: '100%' }}>
              <div style={{ display: 'inline-block', background: colors.walnut, color: colors.gold, fontFamily: fonts.heading, fontSize: '0.9rem', padding: '6px 22px', borderRadius: 20, marginBottom: 24, letterSpacing: 1 }}>{gen.gen}</div>
              {gi > 0 && <div style={{ width: 3, height: 30, background: colors.gold, margin: '-12px auto 12px', borderRadius: 2 }} />}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, justifyContent: 'center' }}>
                {gen.members.map((m) => (
                  <motion.div key={m.name} whileHover={{ y: -5 }} style={{ background: '#fff', borderRadius: 16, padding: '24px 20px', width: 200, textAlign: 'center', boxShadow: '0 4px 18px rgba(92,51,23,0.1)', border: `1px solid ${colors.gold}33`, transition: 'transform 0.3s' }}>
                    <div style={{ width: 90, height: 90, borderRadius: '50%', margin: '0 auto 14px', border: `3px solid ${colors.gold}`, padding: 3, background: `linear-gradient(135deg, ${colors.gold}, ${colors.walnut})` }}>
                      <img src={m.photo} alt={m.name} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
                    </div>
                    <h4 style={{ fontFamily: fonts.heading, fontSize: '1.05rem', color: colors.walnut, margin: '0 0 4px' }}>{m.name}</h4>
                    <p style={{ fontFamily: fonts.body, fontSize: '0.78rem', color: colors.green, margin: '0 0 4px', fontWeight: 600 }}>{m.role}</p>
                    <p style={{ fontFamily: fonts.body, fontSize: '0.75rem', color: '#999', margin: 0 }}>{m.years}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function FamilyHistory() {
  return (
    <Section style={{ background: colors.light }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <SectionTitle sub="The milestones that shaped the Morrison name">Our History</SectionTitle>
        <div style={{ position: 'relative', paddingLeft: 40 }}>
          <div style={{ position: 'absolute', left: 16, top: 0, bottom: 0, width: 3, background: `linear-gradient(to bottom, ${colors.gold}, ${colors.walnut})`, borderRadius: 2 }} />
          {historyEvents.map((ev, i) => {
            const Icon = ev.icon;
            return (
              <motion.div key={ev.year} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} style={{ marginBottom: 32, position: 'relative' }}>
                <div style={{ position: 'absolute', left: -32, top: 4, width: 32, height: 32, borderRadius: '50%', background: colors.walnut, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 0 4px ${colors.light}` }}>
                  <Icon size={14} color={colors.gold} />
                </div>
                <div style={{ background: '#fff', borderRadius: 14, padding: '20px 24px', boxShadow: '0 3px 14px rgba(92,51,23,0.08)', marginLeft: 16 }}>
                  <span style={{ fontFamily: fonts.body, fontSize: '0.78rem', color: colors.gold, fontWeight: 700, letterSpacing: 1 }}>{ev.year}</span>
                  <h4 style={{ fontFamily: fonts.heading, fontSize: '1.15rem', color: colors.walnut, margin: '4px 0 8px' }}>{ev.title}</h4>
                  <p style={{ fontFamily: fonts.body, fontSize: '0.88rem', color: '#666', lineHeight: 1.65, margin: 0 }}>{ev.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

function PhotoGallery() {
  const [lightbox, setLightbox] = useState(null);
  return (
    <Section style={{ background: colors.parchment }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <SectionTitle sub="Preserved memories across the decades"><FiCamera style={{ verticalAlign: 'middle', marginRight: 10, color: colors.gold }} />Photo Gallery</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 18 }}>
          {galleryPhotos.map((photo, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ scale: 1.03 }} onClick={() => setLightbox(i)} style={{ borderRadius: 14, overflow: 'hidden', cursor: 'pointer', position: 'relative', height: 220, border: `2px solid ${colors.gold}33` }}>
              <img src={photo.src} alt={photo.caption} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', filter: 'sepia(0.15)' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(58,32,16,0.8) 0%, transparent 100%)', padding: '30px 16px 14px' }}>
                <span style={{ fontFamily: fonts.body, color: '#fff', fontSize: '0.85rem' }}>{photo.caption}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightbox(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.88)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
            <button onClick={(e) => { e.stopPropagation(); setLightbox(null); }} style={{ position: 'absolute', top: 20, right: 20, background: 'none', border: 'none', color: '#fff', fontSize: 32, cursor: 'pointer' }} aria-label="Close"><FiX /></button>
            <button onClick={(e) => { e.stopPropagation(); setLightbox((lightbox - 1 + galleryPhotos.length) % galleryPhotos.length); }} style={{ position: 'absolute', left: 20, top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '50%', width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 24, cursor: 'pointer' }} aria-label="Previous"><FiChevronLeft /></button>
            <motion.img key={lightbox} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} src={galleryPhotos[lightbox].src} alt={galleryPhotos[lightbox].caption} onClick={(e) => e.stopPropagation()} style={{ maxWidth: '85vw', maxHeight: '80vh', borderRadius: 12, objectFit: 'contain' }} />
            <button onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % galleryPhotos.length); }} style={{ position: 'absolute', right: 20, top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '50%', width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 24, cursor: 'pointer' }} aria-label="Next"><FiChevronRight /></button>
            <p style={{ position: 'absolute', bottom: 30, left: '50%', transform: 'translateX(-50%)', fontFamily: fonts.body, color: '#ffffffcc', fontSize: '0.95rem' }}>{galleryPhotos[lightbox].caption}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}

function ValuesSection() {
  return (
    <Section style={{ background: colors.walnut }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 50 }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: '#fff', margin: 0 }}>Family Values</h2>
          <p style={{ fontFamily: fonts.body, fontSize: '1rem', color: colors.gold, marginTop: 10 }}>The principles passed down through every generation.</p>
          <div style={{ width: 70, height: 4, background: colors.gold, margin: '18px auto 0', borderRadius: 2 }} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 24 }}>
          {familyValues.map((val, i) => {
            const Icon = val.icon;
            return (
              <motion.div key={val.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.12 }} whileHover={{ y: -5 }} style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 16, padding: '30px 22px', textAlign: 'center', border: '1px solid rgba(212,168,67,0.2)' }}>
                <div style={{ width: 60, height: 60, borderRadius: '50%', margin: '0 auto 16px', background: `linear-gradient(135deg, ${colors.gold}, ${colors.green})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={26} color="#fff" />
                </div>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '1.15rem', color: '#fff', margin: '0 0 10px' }}>{val.title}</h3>
                <p style={{ fontFamily: fonts.body, fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.7, margin: 0 }}>{val.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

function TraditionsSection() {
  return (
    <Section style={{ background: colors.light }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <SectionTitle sub="Rituals that bind us across the years">Our Traditions</SectionTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {traditions.map((t, i) => {
            const Icon = t.icon;
            return (
              <motion.div key={t.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} style={{ background: '#fff', borderRadius: 16, padding: '28px 26px', boxShadow: '0 4px 18px rgba(92,51,23,0.08)', borderLeft: `4px solid ${colors.gold}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                  <div style={{ width: 42, height: 42, borderRadius: '50%', background: `${colors.green}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={20} color={colors.green} />
                  </div>
                  <h3 style={{ fontFamily: fonts.heading, fontSize: '1.2rem', color: colors.walnut, margin: 0 }}>{t.title}</h3>
                </div>
                <p style={{ fontFamily: fonts.body, fontSize: '0.9rem', color: '#666', lineHeight: 1.7, margin: 0 }}>{t.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e) => { e.preventDefault(); if (!form.name || !form.message) return; setSubmitted(true); setForm({ name: '', email: '', message: '' }); setTimeout(() => setSubmitted(false), 3000); };
  const inputBase = { fontFamily: fonts.body, fontSize: '0.95rem', padding: '14px 18px', borderRadius: 12, border: `1.5px solid ${colors.parchment}`, outline: 'none', width: '100%', boxSizing: 'border-box', background: '#fff', transition: 'border-color 0.25s' };
  return (
    <Section style={{ background: colors.parchment }}>
      <div style={{ maxWidth: 650, margin: '0 auto' }}>
        <SectionTitle sub="Reach out to the Morrison family">Get In Touch</SectionTitle>
        <motion.form onSubmit={handleSubmit} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ background: '#fff', borderRadius: 18, padding: '32px 28px', boxShadow: '0 4px 18px rgba(92,51,23,0.08)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
            <div style={{ position: 'relative' }}><FiUser style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#aaa' }} /><input type="text" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={{ ...inputBase, paddingLeft: 42 }} /></div>
            <div style={{ position: 'relative' }}><FiMail style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#aaa' }} /><input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={{ ...inputBase, paddingLeft: 42 }} /></div>
          </div>
          <div style={{ position: 'relative', marginBottom: 18 }}><FiMessageSquare style={{ position: 'absolute', left: 14, top: 16, color: '#aaa' }} /><textarea placeholder="Your message..." rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} style={{ ...inputBase, paddingLeft: 42, resize: 'vertical' }} /></div>
          <button type="submit" style={{ fontFamily: fonts.body, fontSize: '0.95rem', fontWeight: 600, background: `linear-gradient(135deg, ${colors.walnut}, ${colors.dark})`, color: '#fff', border: 'none', borderRadius: 12, padding: '14px 32px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8 }}><FiSend size={16} /> Send Message</button>
          <AnimatePresence>{submitted && <motion.span initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} style={{ marginLeft: 16, fontFamily: fonts.body, fontSize: '0.88rem', color: colors.green, fontWeight: 500 }}>Message sent!</motion.span>}</AnimatePresence>
        </motion.form>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer style={{ background: `linear-gradient(135deg, ${colors.dark} 0%, #1A0E06 100%)`, padding: '60px 20px 36px', textAlign: 'center' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ maxWidth: 600, margin: '0 auto' }}>
        <FiFeather style={{ color: colors.gold, fontSize: 30, marginBottom: 18 }} />
        <blockquote style={{ fontFamily: fonts.heading, fontSize: 'clamp(1.1rem, 3vw, 1.5rem)', color: '#ffffffdd', lineHeight: 1.6, margin: '0 0 12px', fontStyle: 'italic' }}>"A family is a place where roots are grown and wings are given."</blockquote>
        <div style={{ width: 50, height: 2, background: colors.gold, margin: '24px auto', opacity: 0.5 }} />
        <p style={{ fontFamily: fonts.body, fontSize: '0.78rem', color: 'rgba(255,255,255,0.3)', margin: 0 }}>The Morrison Family Legacy &bull; Est. 1918 &bull; {new Date().getFullYear()}</p>
      </motion.div>
    </footer>
  );
}

export default function FamilyTreeTemplate() {
  return (
    <div style={{ fontFamily: fonts.body, background: colors.parchment, color: colors.dark, overflowX: 'hidden' }}>
      <Hero />
      <FamilyTree />
      <FamilyHistory />
      <PhotoGallery />
      <ValuesSection />
      <TraditionsSection />
      <Contact />
      <Footer />
    </div>
  );
}
