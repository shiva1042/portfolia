import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  FiBookOpen,
  FiHeart,
  FiStar,
  FiCamera,
  FiChevronDown,
  FiX,
  FiChevronLeft,
  FiChevronRight,
  FiFeather,
  FiAward,
  FiClock,
  FiUsers,
  FiMail,
  FiUser,
  FiMessageSquare,
  FiSend,
  FiGlobe,
  FiMusic,
  FiSun,
} from 'react-icons/fi';

const colors = {
  red: '#8B2500',
  gold: '#DAA520',
  cream: '#FAF3E0',
  dark: '#1A1A1A',
  light: '#FFF9EE',
  warmBg: '#F5EDD6',
};

const fonts = {
  heading: "'Playfair Display', Georgia, serif",
  body: "'Lora', Georgia, serif",
};

const traditions = [
  { title: 'Festival of Lights', description: 'Every autumn, our family celebrates with handcrafted lanterns, traditional songs, and a feast that brings three generations to the table.', icon: FiSun, season: 'Autumn' },
  { title: 'Storytelling Evenings', description: 'Elders gather the young ones around the fire to share tales of ancestors, their journeys, and the wisdom they carried across oceans.', icon: FiBookOpen, season: 'Winter' },
  { title: 'Harvest Celebration', description: 'A time of gratitude when the family comes together to honor the land, share the bounty, and dance to the rhythms of our homeland.', icon: FiMusic, season: 'Summer' },
  { title: 'Coming of Age Ceremony', description: 'When a child reaches sixteen, they receive the family emblem and hear the full story of their lineage for the first time.', icon: FiAward, season: 'Spring' },
];

const timelineEvents = [
  { year: '1890', title: 'The Great Journey', description: 'Our ancestors left their homeland, carrying nothing but stories, seeds, and an unbreakable spirit.' },
  { year: '1920', title: 'Establishing Roots', description: 'The family settled and built a community, preserving language, cuisine, and traditions in a new land.' },
  { year: '1955', title: 'Cultural Revival', description: 'Grandmother Amara founded the Heritage Society to teach the next generation their mother tongue and arts.' },
  { year: '1980', title: 'The Heritage Museum', description: 'The family opened a small museum housing artifacts, textiles, and documents spanning four generations.' },
  { year: '2010', title: 'Digital Archive', description: 'Hundreds of photographs, letters, and recordings were digitized, ensuring our heritage survives for centuries.' },
];

const galleryPhotos = [
  { src: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=500&h=400&fit=crop', caption: 'Ancient temple visit' },
  { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=400&fit=crop', caption: 'Mountain homeland' },
  { src: 'https://images.unsplash.com/photo-1504198453319-5ce911bafcde?w=500&h=400&fit=crop', caption: 'Traditional textiles' },
  { src: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=500&h=400&fit=crop', caption: 'Heritage trails' },
  { src: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=500&h=400&fit=crop', caption: 'Cultural artifacts' },
  { src: 'https://images.unsplash.com/photo-1609220136736-443140cffec6?w=500&h=400&fit=crop', caption: 'Family celebration' },
];

const recipes = [
  { name: 'Grandmother\'s Saffron Rice', description: 'A fragrant dish passed down through five generations, prepared with hand-ground spices and slow-cooked to perfection.', time: '2 hours', serves: '8 people' },
  { name: 'Heritage Honey Bread', description: 'The sweet bread our ancestors baked in clay ovens. The recipe uses wild honey and heritage wheat, unchanged since 1890.', time: '3 hours', serves: '12 people' },
  { name: 'Festival Spiced Tea', description: 'A warming blend of cardamom, cinnamon, and clove that accompanies every family gathering and celebration.', time: '20 minutes', serves: '6 cups' },
];

const wisdomQuotes = [
  { quote: 'A tree without roots can bear no fruit.', elder: 'Great-Grandmother Amara', year: '1942' },
  { quote: 'The stories we tell our children become the world they inherit.', elder: 'Grandfather Kofi', year: '1968' },
  { quote: 'Honor is not given; it is lived every day in the smallest of acts.', elder: 'Elder Nana Yaa', year: '1955' },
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
      <h2 style={{ fontFamily: fonts.heading, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: colors.red, margin: 0 }}>{children}</h2>
      {sub && <p style={{ fontFamily: fonts.body, fontSize: '1rem', color: colors.gold, marginTop: 10, maxWidth: 560, marginLeft: 'auto', marginRight: 'auto' }}>{sub}</p>}
      <div style={{ width: 70, height: 4, background: colors.gold, margin: '18px auto 0', borderRadius: 2 }} />
    </div>
  );
}

function Hero() {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => { const h = () => setScrollY(window.scrollY); window.addEventListener('scroll', h, { passive: true }); return () => window.removeEventListener('scroll', h); }, []);
  return (
    <div style={{ position: 'relative', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', background: colors.dark }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1600&h=900&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center', transform: `translateY(${scrollY * 0.3}px)`, filter: 'brightness(0.35) sepia(0.2)' }} />
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to bottom, rgba(139,37,0,0.4) 0%, rgba(26,26,26,0.8) 100%)` }} />
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3 }} style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: 20 }}>
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }} style={{ display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <div style={{ width: 40, height: 1, background: colors.gold }} />
          <FiGlobe style={{ color: colors.gold, fontSize: 22 }} />
          <div style={{ width: 40, height: 1, background: colors.gold }} />
        </motion.div>
        <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(2.4rem, 7vw, 5rem)', color: '#fff', margin: 0, lineHeight: 1.15, textShadow: '0 2px 20px rgba(0,0,0,0.3)' }}>Our Heritage, Our Pride</h1>
        <p style={{ fontFamily: fonts.body, color: '#ffffffcc', fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', marginTop: 18, maxWidth: 550, marginLeft: 'auto', marginRight: 'auto' }}>Celebrating the culture, wisdom, and traditions that define who we are.</p>
        <motion.div animate={{ y: [0, 12, 0] }} transition={{ repeat: Infinity, duration: 2 }} style={{ marginTop: 50, cursor: 'pointer' }} onClick={() => document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' })}>
          <FiChevronDown style={{ color: colors.gold, fontSize: 36 }} />
        </motion.div>
      </motion.div>
    </div>
  );
}

function CulturalStory() {
  return (
    <Section id="story" style={{ background: colors.cream }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <SectionTitle sub="The story of our people, our journey, our identity">Our Cultural Story</SectionTitle>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ background: '#fff', borderRadius: 18, padding: '36px 32px', boxShadow: '0 4px 20px rgba(139,37,0,0.08)', borderLeft: `5px solid ${colors.gold}` }}>
          <p style={{ fontFamily: fonts.body, fontSize: '1rem', color: '#555', lineHeight: 1.9, margin: '0 0 16px' }}>For over a century, our family has carried the rich traditions of our homeland across continents. From the vibrant markets of our ancestral village to the new communities we built, every generation has added a chapter to this living story.</p>
          <p style={{ fontFamily: fonts.body, fontSize: '1rem', color: '#555', lineHeight: 1.9, margin: '0 0 16px' }}>Our culture is woven into every meal we share, every song we sing, and every celebration that brings us together. The patterns in our textiles tell stories. The spices in our food carry memories. The dances we perform connect us to those who came before.</p>
          <p style={{ fontFamily: fonts.body, fontSize: '1rem', color: '#555', lineHeight: 1.9, margin: 0 }}>This heritage portfolio is our gift to future generations, a living document of who we are, where we come from, and what we hold sacred.</p>
        </motion.div>
      </div>
    </Section>
  );
}

function TraditionsSection() {
  return (
    <Section style={{ background: colors.dark }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 50 }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: '#fff', margin: 0 }}>Traditions & Customs</h2>
          <p style={{ fontFamily: fonts.body, fontSize: '1rem', color: colors.gold, marginTop: 10 }}>The sacred practices that connect generations.</p>
          <div style={{ width: 70, height: 4, background: colors.gold, margin: '18px auto 0', borderRadius: 2 }} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 22 }}>
          {traditions.map((t, i) => {
            const Icon = t.icon;
            return (
              <motion.div key={t.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.12 }} whileHover={{ y: -5 }} style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 16, padding: '28px 22px', border: '1px solid rgba(218,165,32,0.2)', transition: 'transform 0.3s' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                  <div style={{ width: 48, height: 48, borderRadius: '50%', background: `linear-gradient(135deg, ${colors.red}, ${colors.gold})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={22} color="#fff" />
                  </div>
                  <span style={{ fontFamily: fonts.body, fontSize: '0.75rem', color: colors.gold, fontWeight: 600, letterSpacing: 2, textTransform: 'uppercase' }}>{t.season}</span>
                </div>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '1.15rem', color: '#fff', margin: '0 0 10px' }}>{t.title}</h3>
                <p style={{ fontFamily: fonts.body, fontSize: '0.85rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, margin: 0 }}>{t.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

function HistoricalTimeline() {
  return (
    <Section style={{ background: colors.warmBg }}>
      <div style={{ maxWidth: 750, margin: '0 auto' }}>
        <SectionTitle sub="Key moments in our family's cultural journey">Historical Timeline</SectionTitle>
        <div style={{ position: 'relative', paddingLeft: 44 }}>
          <div style={{ position: 'absolute', left: 18, top: 0, bottom: 0, width: 3, background: `linear-gradient(to bottom, ${colors.red}, ${colors.gold})`, borderRadius: 2 }} />
          {timelineEvents.map((ev, i) => (
            <motion.div key={ev.year} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} style={{ marginBottom: 28, position: 'relative' }}>
              <div style={{ position: 'absolute', left: -34, top: 4, width: 32, height: 32, borderRadius: '50%', background: colors.red, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 0 4px ${colors.warmBg}` }}>
                <FiClock size={14} color={colors.gold} />
              </div>
              <div style={{ background: '#fff', borderRadius: 14, padding: '20px 24px', boxShadow: '0 3px 14px rgba(139,37,0,0.06)', marginLeft: 16 }}>
                <span style={{ fontFamily: fonts.body, fontSize: '0.78rem', color: colors.gold, fontWeight: 700, letterSpacing: 1 }}>{ev.year}</span>
                <h4 style={{ fontFamily: fonts.heading, fontSize: '1.15rem', color: colors.red, margin: '4px 0 8px' }}>{ev.title}</h4>
                <p style={{ fontFamily: fonts.body, fontSize: '0.88rem', color: '#666', lineHeight: 1.65, margin: 0 }}>{ev.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function PhotoGallery() {
  const [lightbox, setLightbox] = useState(null);
  return (
    <Section style={{ background: colors.cream }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <SectionTitle sub="Visual treasures from our cultural journey"><FiCamera style={{ verticalAlign: 'middle', marginRight: 10, color: colors.gold }} />Photo Gallery</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 18 }}>
          {galleryPhotos.map((p, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ scale: 1.03 }} onClick={() => setLightbox(i)} style={{ borderRadius: 14, overflow: 'hidden', cursor: 'pointer', height: 220, position: 'relative', border: `2px solid ${colors.gold}22` }}>
              <img src={p.src} alt={p.caption} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(26,26,26,0.8) 0%, transparent 100%)', padding: '28px 16px 12px' }}>
                <span style={{ fontFamily: fonts.body, color: '#fff', fontSize: '0.85rem' }}>{p.caption}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLightbox(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.9)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
            <button onClick={(e) => { e.stopPropagation(); setLightbox(null); }} style={{ position: 'absolute', top: 20, right: 20, background: 'none', border: 'none', color: '#fff', fontSize: 32, cursor: 'pointer' }} aria-label="Close"><FiX /></button>
            <button onClick={(e) => { e.stopPropagation(); setLightbox((lightbox - 1 + galleryPhotos.length) % galleryPhotos.length); }} style={{ position: 'absolute', left: 20, top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '50%', width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 24, cursor: 'pointer' }} aria-label="Previous"><FiChevronLeft /></button>
            <motion.img key={lightbox} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} src={galleryPhotos[lightbox].src} alt={galleryPhotos[lightbox].caption} onClick={(e) => e.stopPropagation()} style={{ maxWidth: '85vw', maxHeight: '80vh', borderRadius: 12, objectFit: 'contain' }} />
            <button onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % galleryPhotos.length); }} style={{ position: 'absolute', right: 20, top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: '50%', width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 24, cursor: 'pointer' }} aria-label="Next"><FiChevronRight /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}

function RecipesSection() {
  return (
    <Section style={{ background: colors.light }}>
      <div style={{ maxWidth: 850, margin: '0 auto' }}>
        <SectionTitle sub="Flavors that tell our story">Heritage Recipes</SectionTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          {recipes.map((r, i) => (
            <motion.div key={r.name} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} style={{ background: '#fff', borderRadius: 16, padding: '26px 28px', boxShadow: '0 4px 18px rgba(139,37,0,0.06)', borderLeft: `4px solid ${colors.gold}`, display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'flex-start' }}>
              <div style={{ flex: '1 1 300px' }}>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '1.2rem', color: colors.red, margin: '0 0 8px' }}>{r.name}</h3>
                <p style={{ fontFamily: fonts.body, fontSize: '0.88rem', color: '#666', lineHeight: 1.7, margin: 0 }}>{r.description}</p>
              </div>
              <div style={{ display: 'flex', gap: 16 }}>
                <div style={{ textAlign: 'center', padding: '10px 16px', background: `${colors.gold}15`, borderRadius: 12 }}>
                  <FiClock size={16} color={colors.gold} />
                  <p style={{ fontFamily: fonts.body, fontSize: '0.75rem', color: colors.red, margin: '4px 0 0', fontWeight: 600 }}>{r.time}</p>
                </div>
                <div style={{ textAlign: 'center', padding: '10px 16px', background: `${colors.red}10`, borderRadius: 12 }}>
                  <FiUsers size={16} color={colors.red} />
                  <p style={{ fontFamily: fonts.body, fontSize: '0.75rem', color: colors.red, margin: '4px 0 0', fontWeight: 600 }}>{r.serves}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function WisdomSection() {
  return (
    <Section style={{ background: colors.red }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 50 }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: '#fff', margin: 0 }}>Family Wisdom</h2>
          <p style={{ fontFamily: fonts.body, fontSize: '1rem', color: colors.gold, marginTop: 10 }}>Words of wisdom from our elders.</p>
          <div style={{ width: 70, height: 4, background: colors.gold, margin: '18px auto 0', borderRadius: 2 }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {wisdomQuotes.map((q, i) => (
            <motion.div key={q.elder} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.15 }} style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 16, padding: '28px 30px', textAlign: 'center', border: '1px solid rgba(218,165,32,0.25)' }}>
              <FiFeather style={{ color: colors.gold, fontSize: 24, marginBottom: 14 }} />
              <blockquote style={{ fontFamily: fonts.heading, fontSize: 'clamp(1.1rem, 3vw, 1.4rem)', color: '#fff', lineHeight: 1.6, margin: '0 0 14px', fontStyle: 'italic' }}>"{q.quote}"</blockquote>
              <p style={{ fontFamily: fonts.body, fontSize: '0.85rem', color: colors.gold, margin: 0 }}>-- {q.elder}, {q.year}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e) => { e.preventDefault(); if (!form.name || !form.message) return; setSubmitted(true); setForm({ name: '', email: '', message: '' }); setTimeout(() => setSubmitted(false), 3000); };
  const inputBase = { fontFamily: fonts.body, fontSize: '0.95rem', padding: '14px 18px', borderRadius: 12, border: `1.5px solid ${colors.cream}`, outline: 'none', width: '100%', boxSizing: 'border-box', background: '#fff', transition: 'border-color 0.25s' };
  return (
    <Section style={{ background: colors.cream }}>
      <div style={{ maxWidth: 600, margin: '0 auto' }}>
        <SectionTitle sub="Share your heritage stories with us">Get In Touch</SectionTitle>
        <motion.form onSubmit={handleSubmit} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ background: '#fff', borderRadius: 18, padding: '32px 28px', boxShadow: '0 4px 18px rgba(139,37,0,0.08)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
            <div style={{ position: 'relative' }}><FiUser style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#aaa' }} /><input type="text" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={{ ...inputBase, paddingLeft: 42 }} /></div>
            <div style={{ position: 'relative' }}><FiMail style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#aaa' }} /><input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={{ ...inputBase, paddingLeft: 42 }} /></div>
          </div>
          <div style={{ position: 'relative', marginBottom: 18 }}><FiMessageSquare style={{ position: 'absolute', left: 14, top: 16, color: '#aaa' }} /><textarea placeholder="Your message or heritage story..." rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} style={{ ...inputBase, paddingLeft: 42, resize: 'vertical' }} /></div>
          <button type="submit" style={{ fontFamily: fonts.body, fontSize: '0.95rem', fontWeight: 600, background: `linear-gradient(135deg, ${colors.red}, ${colors.dark})`, color: '#fff', border: 'none', borderRadius: 12, padding: '14px 32px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8 }}><FiSend size={16} /> Send Message</button>
          <AnimatePresence>{submitted && <motion.span initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} style={{ marginLeft: 16, fontFamily: fonts.body, fontSize: '0.88rem', color: colors.gold, fontWeight: 500 }}>Message sent!</motion.span>}</AnimatePresence>
        </motion.form>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer style={{ background: `linear-gradient(135deg, ${colors.dark} 0%, #000 100%)`, padding: '60px 20px 36px', textAlign: 'center' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ maxWidth: 600, margin: '0 auto' }}>
        <FiGlobe style={{ color: colors.gold, fontSize: 30, marginBottom: 18 }} />
        <blockquote style={{ fontFamily: fonts.heading, fontSize: 'clamp(1.1rem, 3vw, 1.5rem)', color: '#ffffffdd', lineHeight: 1.6, margin: '0 0 12px', fontStyle: 'italic' }}>"We do not inherit our culture from our ancestors; we borrow it from our children."</blockquote>
        <div style={{ width: 50, height: 2, background: colors.gold, margin: '24px auto', opacity: 0.5 }} />
        <p style={{ fontFamily: fonts.body, fontSize: '0.78rem', color: 'rgba(255,255,255,0.3)', margin: 0 }}>Our Heritage, Our Pride &bull; Preserving culture for future generations &bull; {new Date().getFullYear()}</p>
      </motion.div>
    </footer>
  );
}

export default function HeritageTemplate() {
  return (
    <div style={{ fontFamily: fonts.body, background: colors.cream, color: colors.dark, overflowX: 'hidden' }}>
      <Hero />
      <CulturalStory />
      <TraditionsSection />
      <HistoricalTimeline />
      <PhotoGallery />
      <RecipesSection />
      <WisdomSection />
      <Contact />
      <Footer />
    </div>
  );
}
