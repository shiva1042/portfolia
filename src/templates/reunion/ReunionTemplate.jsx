import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  FiCalendar,
  FiMapPin,
  FiUsers,
  FiCamera,
  FiChevronDown,
  FiX,
  FiChevronLeft,
  FiChevronRight,
  FiClock,
  FiSun,
  FiMusic,
  FiHeart,
  FiStar,
  FiUser,
  FiMail,
  FiSend,
  FiMessageSquare,
  FiNavigation,
  FiPhone,
  FiActivity,
} from 'react-icons/fi';

const colors = {
  navy: '#1B3A5C',
  sunset: '#E8734A',
  cream: '#FFF5E6',
  green: '#3D8B4F',
  dark: '#0F2234',
  light: '#FFFBF2',
  warmBg: '#FFF9F0',
};

const fonts = {
  heading: "'Montserrat', Helvetica, Arial, sans-serif",
  body: "'Poppins', Helvetica, Arial, sans-serif",
};

const eventDetails = [
  { label: 'Date', value: 'July 20-22, 2024', icon: FiCalendar },
  { label: 'Location', value: 'Lakewood Park, Texas', icon: FiMapPin },
  { label: 'Families', value: '12 Branches', icon: FiUsers },
  { label: 'Expected', value: '150+ Members', icon: FiHeart },
];

const schedule = [
  { day: 'Saturday, July 20', events: [
    { time: '10:00 AM', title: 'Welcome & Registration', icon: FiStar, description: 'Pick up your family reunion t-shirts and name tags at the main pavilion.' },
    { time: '12:00 PM', title: 'Potluck BBQ Lunch', icon: FiSun, description: 'Everyone brings their signature dish. Grills will be fired up and ready.' },
    { time: '2:00 PM', title: 'Family Olympics', icon: FiActivity, description: 'Three-legged race, tug-of-war, water balloon toss, and more!' },
    { time: '6:00 PM', title: 'Talent Show & Bonfire', icon: FiMusic, description: 'Show off your hidden talents followed by s\'mores around the fire.' },
  ]},
  { day: 'Sunday, July 21', events: [
    { time: '9:00 AM', title: 'Morning Hike', icon: FiNavigation, description: 'Explore the beautiful lakeside trails. All fitness levels welcome.' },
    { time: '12:00 PM', title: 'Family Photo Session', icon: FiCamera, description: 'Individual family portraits and the big group photo.' },
    { time: '3:00 PM', title: 'Storytelling Circle', icon: FiMessageSquare, description: 'Elders share family stories and memories with younger generations.' },
    { time: '7:00 PM', title: 'Fiesta Dinner & Dancing', icon: FiMusic, description: 'A festive dinner with live music and a dance floor under the stars.' },
  ]},
];

const familyBranches = [
  { name: 'The Garcia Originals', head: 'Abuelo Carlos & Abuela Maria', members: 15, color: colors.sunset },
  { name: 'The Texas Branch', head: 'Roberto & Linda Garcia', members: 22, color: colors.green },
  { name: 'The California Crew', head: 'Sofia & Michael Torres', members: 18, color: colors.navy },
  { name: 'The East Coast Family', head: 'Diego & Ana Garcia', members: 12, color: colors.sunset },
  { name: 'The Midwest Garcias', head: 'Isabel & Mark Johnson', members: 16, color: colors.green },
  { name: 'The Southern Branch', head: 'Luis & Carmen Garcia', members: 20, color: colors.navy },
];

const galleryPhotos = [
  { src: 'https://images.unsplash.com/photo-1529543544282-ea99407407db?w=500&h=400&fit=crop', caption: 'Reunion 2019' },
  { src: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=500&h=400&fit=crop', caption: 'Family BBQ' },
  { src: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=500&h=400&fit=crop', caption: 'Beach games' },
  { src: 'https://images.unsplash.com/photo-1504439904031-93ded9f93e4e?w=500&h=400&fit=crop', caption: 'Autumn gathering' },
  { src: 'https://images.unsplash.com/photo-1581952976147-5a2d15560349?w=500&h=400&fit=crop', caption: 'Game night' },
  { src: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=500&h=400&fit=crop', caption: 'Campfire stories' },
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
      <h2 style={{ fontFamily: fonts.heading, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: colors.navy, margin: 0, fontWeight: 800 }}>{children}</h2>
      {sub && <p style={{ fontFamily: fonts.body, fontSize: '0.95rem', color: colors.sunset, marginTop: 10, maxWidth: 520, marginLeft: 'auto', marginRight: 'auto' }}>{sub}</p>}
      <div style={{ width: 70, height: 4, background: colors.sunset, margin: '18px auto 0', borderRadius: 2 }} />
    </div>
  );
}

function Hero() {
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => { const h = () => setScrollY(window.scrollY); window.addEventListener('scroll', h, { passive: true }); return () => window.removeEventListener('scroll', h); }, []);
  return (
    <div style={{ position: 'relative', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', background: colors.navy }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(https://images.unsplash.com/photo-1529543544282-ea99407407db?w=1600&h=900&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center', transform: `translateY(${scrollY * 0.3}px)`, filter: 'brightness(0.45)' }} />
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to bottom, rgba(27,58,92,0.5) 0%, rgba(15,34,52,0.8) 100%)` }} />
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3 }} style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: 20 }}>
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <FiSun style={{ color: colors.sunset, fontSize: 22 }} />
          <span style={{ fontFamily: fonts.body, color: colors.sunset, letterSpacing: 4, fontSize: '0.85rem', textTransform: 'uppercase', fontWeight: 600 }}>July 20-22, 2024</span>
          <FiSun style={{ color: colors.sunset, fontSize: 22 }} />
        </motion.div>
        <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(2.2rem, 7vw, 4.5rem)', color: '#fff', margin: 0, lineHeight: 1.15, fontWeight: 900, textShadow: '0 2px 20px rgba(0,0,0,0.3)' }}>The Garcia Family Reunion 2024</h1>
        <p style={{ fontFamily: fonts.body, color: '#ffffffcc', fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', marginTop: 18, maxWidth: 550, marginLeft: 'auto', marginRight: 'auto' }}>Three days of food, fun, and family at Lakewood Park, Texas.</p>
        <motion.div animate={{ y: [0, 12, 0] }} transition={{ repeat: Infinity, duration: 2 }} style={{ marginTop: 50, cursor: 'pointer' }} onClick={() => document.getElementById('details')?.scrollIntoView({ behavior: 'smooth' })}>
          <FiChevronDown style={{ color: colors.sunset, fontSize: 36 }} />
        </motion.div>
      </motion.div>
    </div>
  );
}

function EventDetailsSection() {
  return (
    <Section id="details" style={{ background: colors.cream }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <SectionTitle sub="Everything you need to know">Event Details</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 20 }}>
          {eventDetails.map((d, i) => {
            const Icon = d.icon;
            return (
              <motion.div key={d.label} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} style={{ background: '#fff', borderRadius: 18, padding: '28px 20px', textAlign: 'center', boxShadow: '0 4px 18px rgba(27,58,92,0.08)' }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', margin: '0 auto 14px', background: `${colors.sunset}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={24} color={colors.sunset} />
                </div>
                <p style={{ fontFamily: fonts.body, fontSize: '0.75rem', color: '#999', textTransform: 'uppercase', letterSpacing: 2, margin: '0 0 6px' }}>{d.label}</p>
                <p style={{ fontFamily: fonts.heading, fontSize: '1.1rem', color: colors.navy, margin: 0, fontWeight: 700 }}>{d.value}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}

function ScheduleSection() {
  const [activeDay, setActiveDay] = useState(0);
  return (
    <Section style={{ background: colors.light }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <SectionTitle sub="Fun-packed days for the whole family">Schedule & Activities</SectionTitle>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginBottom: 36 }}>
          {schedule.map((s, i) => (
            <button key={s.day} onClick={() => setActiveDay(i)} style={{ fontFamily: fonts.body, fontSize: '0.85rem', fontWeight: 600, padding: '10px 24px', borderRadius: 30, border: 'none', cursor: 'pointer', background: activeDay === i ? colors.navy : '#fff', color: activeDay === i ? '#fff' : colors.navy, boxShadow: '0 2px 10px rgba(0,0,0,0.08)', transition: 'all 0.3s' }}>{s.day.split(',')[0]}</button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={activeDay} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}>
            <h3 style={{ fontFamily: fonts.heading, fontSize: '1.2rem', color: colors.navy, textAlign: 'center', margin: '0 0 24px', fontWeight: 700 }}>{schedule[activeDay].day}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {schedule[activeDay].events.map((ev, i) => {
                const Icon = ev.icon;
                return (
                  <motion.div key={ev.title} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} style={{ display: 'flex', gap: 18, background: '#fff', borderRadius: 16, padding: '20px 22px', boxShadow: '0 3px 14px rgba(27,58,92,0.06)', alignItems: 'flex-start' }}>
                    <div style={{ width: 48, height: 48, borderRadius: 14, background: `${colors.sunset}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={22} color={colors.sunset} />
                    </div>
                    <div>
                      <span style={{ fontFamily: fonts.body, fontSize: '0.75rem', color: colors.sunset, fontWeight: 700, letterSpacing: 1 }}>{ev.time}</span>
                      <h4 style={{ fontFamily: fonts.heading, fontSize: '1.05rem', color: colors.navy, margin: '2px 0 6px', fontWeight: 700 }}>{ev.title}</h4>
                      <p style={{ fontFamily: fonts.body, fontSize: '0.85rem', color: '#888', lineHeight: 1.6, margin: 0 }}>{ev.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </Section>
  );
}

function FamilyBranchesSection() {
  return (
    <Section style={{ background: colors.navy }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 50 }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', color: '#fff', margin: 0, fontWeight: 800 }}>Family Branches</h2>
          <p style={{ fontFamily: fonts.body, fontSize: '0.95rem', color: colors.sunset, marginTop: 10 }}>The branches that make our family tree strong.</p>
          <div style={{ width: 70, height: 4, background: colors.sunset, margin: '18px auto 0', borderRadius: 2 }} />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          {familyBranches.map((b, i) => (
            <motion.div key={b.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ y: -4 }} style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 16, padding: '24px 22px', border: '1px solid rgba(255,255,255,0.1)', transition: 'transform 0.3s' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: b.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FiUsers size={20} color="#fff" />
                </div>
                <div>
                  <h3 style={{ fontFamily: fonts.heading, fontSize: '1.05rem', color: '#fff', margin: 0, fontWeight: 700 }}>{b.name}</h3>
                  <p style={{ fontFamily: fonts.body, fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', margin: 0 }}>{b.head}</p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <FiHeart size={14} color={colors.sunset} />
                <span style={{ fontFamily: fonts.body, fontSize: '0.82rem', color: 'rgba(255,255,255,0.7)' }}>{b.members} members attending</span>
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
        <SectionTitle sub="Memories from past reunions"><FiCamera style={{ verticalAlign: 'middle', marginRight: 10, color: colors.sunset }} />Photo Gallery</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
          {galleryPhotos.map((p, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} whileHover={{ scale: 1.03 }} onClick={() => setLightbox(i)} style={{ borderRadius: 14, overflow: 'hidden', cursor: 'pointer', height: 220, position: 'relative' }}>
              <img src={p.src} alt={p.caption} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(15,34,52,0.8) 0%, transparent 100%)', padding: '28px 16px 12px' }}>
                <span style={{ fontFamily: fonts.body, color: '#fff', fontSize: '0.85rem' }}>{p.caption}</span>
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
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}

function RSVPSection() {
  const [form, setForm] = useState({ name: '', email: '', guests: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e) => { e.preventDefault(); if (!form.name || !form.email) return; setSubmitted(true); setForm({ name: '', email: '', guests: '', message: '' }); setTimeout(() => setSubmitted(false), 3000); };
  const inputBase = { fontFamily: fonts.body, fontSize: '0.95rem', padding: '14px 18px', borderRadius: 12, border: '1.5px solid #eee', outline: 'none', width: '100%', boxSizing: 'border-box', background: '#fff', transition: 'border-color 0.25s' };
  return (
    <Section style={{ background: colors.light }}>
      <div style={{ maxWidth: 600, margin: '0 auto' }}>
        <SectionTitle sub="Let us know you are coming!">RSVP</SectionTitle>
        <motion.form onSubmit={handleSubmit} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ background: '#fff', borderRadius: 18, padding: '32px 28px', boxShadow: '0 4px 18px rgba(27,58,92,0.08)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
            <div style={{ position: 'relative' }}><FiUser style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#aaa' }} /><input type="text" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={{ ...inputBase, paddingLeft: 42 }} /></div>
            <div style={{ position: 'relative' }}><FiMail style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#aaa' }} /><input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={{ ...inputBase, paddingLeft: 42 }} /></div>
          </div>
          <div style={{ position: 'relative', marginBottom: 14 }}><FiUsers style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#aaa' }} /><input type="number" placeholder="Number of guests" value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })} style={{ ...inputBase, paddingLeft: 42 }} /></div>
          <div style={{ position: 'relative', marginBottom: 18 }}><FiMessageSquare style={{ position: 'absolute', left: 14, top: 16, color: '#aaa' }} /><textarea placeholder="Any dietary needs or notes..." rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} style={{ ...inputBase, paddingLeft: 42, resize: 'vertical' }} /></div>
          <button type="submit" style={{ fontFamily: fonts.body, fontSize: '0.95rem', fontWeight: 600, background: `linear-gradient(135deg, ${colors.sunset}, ${colors.green})`, color: '#fff', border: 'none', borderRadius: 12, padding: '14px 32px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8 }}><FiSend size={16} /> Submit RSVP</button>
          <AnimatePresence>{submitted && <motion.span initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} style={{ marginLeft: 16, fontFamily: fonts.body, fontSize: '0.88rem', color: colors.green, fontWeight: 500 }}>RSVP received!</motion.span>}</AnimatePresence>
        </motion.form>
      </div>
    </Section>
  );
}

function VenueSection() {
  return (
    <Section style={{ background: colors.cream }}>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <SectionTitle sub="How to find us">Venue & Directions</SectionTitle>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ background: '#fff', borderRadius: 18, padding: '32px 28px', boxShadow: '0 4px 18px rgba(27,58,92,0.08)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 24 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <FiMapPin size={20} color={colors.sunset} />
                <h3 style={{ fontFamily: fonts.heading, fontSize: '1.1rem', color: colors.navy, margin: 0, fontWeight: 700 }}>Lakewood Park</h3>
              </div>
              <p style={{ fontFamily: fonts.body, fontSize: '0.88rem', color: '#888', lineHeight: 1.7, margin: '0 0 14px' }}>1234 Lakewood Drive, Cedar Hill, Texas 75104. The main pavilion is located near the east entrance.</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <FiPhone size={14} color={colors.green} />
                <span style={{ fontFamily: fonts.body, fontSize: '0.85rem', color: '#666' }}>(555) 123-4567</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <FiClock size={14} color={colors.green} />
                <span style={{ fontFamily: fonts.body, fontSize: '0.85rem', color: '#666' }}>Gates open at 8:00 AM daily</span>
              </div>
            </div>
            <div style={{ background: colors.cream, borderRadius: 14, minHeight: 200, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ textAlign: 'center' }}>
                <FiNavigation size={36} color={colors.navy} style={{ marginBottom: 10 }} />
                <p style={{ fontFamily: fonts.body, fontSize: '0.85rem', color: colors.navy, margin: 0 }}>Map placeholder</p>
                <p style={{ fontFamily: fonts.body, fontSize: '0.75rem', color: '#aaa', margin: '4px 0 0' }}>Cedar Hill, TX</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer style={{ background: `linear-gradient(135deg, ${colors.dark} 0%, #060F1A 100%)`, padding: '60px 20px 36px', textAlign: 'center' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ maxWidth: 600, margin: '0 auto' }}>
        <FiHeart style={{ color: colors.sunset, fontSize: 30, marginBottom: 18 }} />
        <p style={{ fontFamily: fonts.heading, fontSize: 'clamp(1.1rem, 3vw, 1.5rem)', color: '#ffffffdd', lineHeight: 1.6, margin: '0 0 12px', fontWeight: 700 }}>"Family: where life begins and love never ends."</p>
        <div style={{ width: 50, height: 2, background: colors.sunset, margin: '24px auto', opacity: 0.5 }} />
        <p style={{ fontFamily: fonts.body, fontSize: '0.78rem', color: 'rgba(255,255,255,0.3)', margin: 0 }}>The Garcia Family Reunion 2024 &bull; Lakewood Park, Texas &bull; {new Date().getFullYear()}</p>
      </motion.div>
    </footer>
  );
}

export default function ReunionTemplate() {
  return (
    <div style={{ fontFamily: fonts.body, background: colors.cream, color: colors.dark, overflowX: 'hidden' }}>
      <Hero />
      <EventDetailsSection />
      <ScheduleSection />
      <FamilyBranchesSection />
      <PhotoGallery />
      <RSVPSection />
      <VenueSection />
      <Footer />
    </div>
  );
}
