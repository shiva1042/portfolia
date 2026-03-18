import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiFilm, FiAward, FiCamera, FiGrid, FiMail, FiUser, FiPlay, FiStar, FiChevronRight, FiInstagram, FiTwitter, FiYoutube } from 'react-icons/fi';

const colors = { black: '#000', gold: '#C4A35A', white: '#fff', charcoal: '#1C1C1C', darkGray: '#141414' };
const font = { heading: "'Oswald', sans-serif", body: "'Raleway', sans-serif" };
const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

const Section = ({ children, bg, style }) => (
  <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={stagger}
    style={{ padding: '100px 20px', background: bg || colors.black, ...style }}>
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>{children}</div>
  </motion.section>
);

const SectionTitle = ({ icon: Icon, text }) => (
  <motion.h2 variants={fadeUp} style={{ fontFamily: font.heading, fontSize: '2rem', textTransform: 'uppercase', letterSpacing: 3, color: colors.gold, marginBottom: 48, display: 'flex', alignItems: 'center', gap: 12 }}>
    <Icon size={26} /> {text}
  </motion.h2>
);

const films = [
  { title: 'Echoes of Silence', year: 2025, genre: 'Drama', role: 'Director', gradient: `linear-gradient(135deg, ${colors.gold}88, #2a1a00)` },
  { title: 'Neon Divide', year: 2024, genre: 'Sci-Fi', role: 'Director / DP', gradient: `linear-gradient(135deg, #1a3a5c, ${colors.gold}66)` },
  { title: 'The Last Frame', year: 2023, genre: 'Documentary', role: 'Director', gradient: `linear-gradient(135deg, #333, ${colors.gold}44)` },
  { title: 'Crimson Tide', year: 2022, genre: 'Thriller', role: 'Cinematographer', gradient: `linear-gradient(135deg, #5c1a1a, ${colors.gold}55)` },
  { title: 'Urban Psalms', year: 2021, genre: 'Indie Drama', role: 'Director / Writer', gradient: `linear-gradient(135deg, #1a2a1a, ${colors.gold}44)` },
  { title: 'Glass Horizon', year: 2020, genre: 'Short Film', role: 'Director / DP', gradient: `linear-gradient(135deg, #1c2c3c, ${colors.gold}66)` },
];

const awards = [
  { title: 'Best Director', festival: 'Sundance Film Festival', year: 2025 },
  { title: 'Golden Eye Award', festival: 'Cannes Film Festival', year: 2024 },
  { title: 'Best Cinematography', festival: 'Tribeca Film Festival', year: 2023 },
  { title: 'Jury Prize', festival: 'TIFF', year: 2022 },
];

const equipment = ['ARRI Alexa Mini LF', 'RED V-Raptor', 'Sony FX9', 'Cooke Anamorphic Lenses', 'DJI Ronin 4D', 'Steadicam M-2'];
const specialties = ['Anamorphic Cinematography', 'Aerial Videography', 'Color Grading (DaVinci)', 'Narrative Storytelling', 'Documentary', 'Music Videos'];

const pressQuotes = [
  { text: '"A visionary storyteller with an unmatched eye for composition."', source: 'IndieWire' },
  { text: '"Park\'s cinematography is nothing short of breathtaking."', source: 'Variety' },
  { text: '"One of the most exciting directors working today."', source: 'The Hollywood Reporter' },
];

const btsImages = [1, 2, 3, 4, 5, 6];

export default function FilmmakerTemplate() {
  const [form, setForm] = useState({ name: '', email: '', project: '', message: '' });
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const inputStyle = { width: '100%', padding: '14px 16px', background: colors.charcoal, border: `1px solid #333`, borderRadius: 4, color: colors.white, fontFamily: font.body, fontSize: '0.95rem', outline: 'none', boxSizing: 'border-box' };

  return (
    <div style={{ background: colors.black, color: colors.white, fontFamily: font.body, minHeight: '100vh' }}>
      {/* Hero */}
      <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }}
        style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', background: `linear-gradient(180deg, ${colors.charcoal} 0%, ${colors.black} 100%)`, padding: '20px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.02) 2px, rgba(255,255,255,0.02) 4px)` }} />
        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.3, duration: 0.8 }}
          style={{ width: 60, height: 2, background: colors.gold, marginBottom: 24 }} />
        <motion.h1 initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}
          style={{ fontFamily: font.heading, fontSize: 'clamp(2.5rem, 6vw, 5rem)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 8, lineHeight: 1.1, position: 'relative' }}>
          DAVID PARK
        </motion.h1>
        <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.8 }}
          style={{ fontSize: '1.1rem', color: colors.gold, letterSpacing: 6, textTransform: 'uppercase', fontFamily: font.heading, marginTop: 12 }}>
          Director / Cinematographer
        </motion.p>
        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1, duration: 0.8 }}
          style={{ width: 60, height: 2, background: colors.gold, marginTop: 24 }} />
      </motion.section>

      {/* About */}
      <Section bg={colors.charcoal}>
        <SectionTitle icon={FiUser} text="About" />
        <motion.div variants={fadeUp} style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 48, alignItems: 'center' }}>
          <div style={{ aspectRatio: '3/4', background: `linear-gradient(135deg, ${colors.gold}33, ${colors.charcoal})`, borderRadius: 4, border: `1px solid ${colors.gold}33` }} />
          <div>
            <p style={{ color: '#bbb', lineHeight: 1.9, marginBottom: 16, fontSize: '1.02rem' }}>David Park is an award-winning director and cinematographer based in Los Angeles. With over a decade of experience, his work spans feature films, documentaries, and commercial projects that push the boundaries of visual storytelling.</p>
            <p style={{ color: '#bbb', lineHeight: 1.9 }}>His distinctive style blends naturalistic performances with meticulously crafted compositions, creating films that feel both intimate and epic. David is drawn to stories about human resilience and the quiet moments between chaos.</p>
          </div>
        </motion.div>
      </Section>

      {/* Filmography */}
      <Section>
        <SectionTitle icon={FiFilm} text="Filmography" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {films.map((f, i) => (
            <motion.div key={i} variants={fadeUp} whileHover={{ y: -6 }}
              style={{ borderRadius: 4, overflow: 'hidden', background: colors.charcoal, cursor: 'pointer', border: `1px solid #222` }}>
              <div style={{ height: 220, background: f.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                <motion.div whileHover={{ scale: 1.2 }}><FiPlay size={40} color={colors.gold} /></motion.div>
              </div>
              <div style={{ padding: '20px 20px 24px' }}>
                <h3 style={{ fontFamily: font.heading, fontSize: '1.15rem', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>{f.title}</h3>
                <p style={{ color: colors.gold, fontSize: '0.85rem', fontFamily: font.heading, letterSpacing: 2 }}>{f.year} &bull; {f.genre}</p>
                <p style={{ color: '#777', fontSize: '0.85rem', marginTop: 4 }}>{f.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Awards */}
      <Section bg={colors.charcoal}>
        <SectionTitle icon={FiAward} text="Awards" />
        {awards.map((a, i) => (
          <motion.div key={i} variants={fadeUp} style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '20px 0', borderBottom: '1px solid #2a2a2a' }}>
            <FiAward size={22} color={colors.gold} />
            <div style={{ flex: 1 }}>
              <span style={{ fontFamily: font.heading, fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: 1 }}>{a.title}</span>
              <span style={{ color: '#888', marginLeft: 12, fontSize: '0.9rem' }}>{a.festival}</span>
            </div>
            <span style={{ color: colors.gold, fontFamily: font.heading, letterSpacing: 2 }}>{a.year}</span>
          </motion.div>
        ))}
      </Section>

      {/* Equipment & Specialties */}
      <Section>
        <SectionTitle icon={FiCamera} text="Equipment & Specialties" />
        <motion.div variants={fadeUp} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48 }}>
          <div>
            <h3 style={{ fontFamily: font.heading, color: colors.gold, textTransform: 'uppercase', letterSpacing: 2, marginBottom: 20, fontSize: '1rem' }}>Camera Systems</h3>
            {equipment.map((e, i) => (
              <div key={i} style={{ padding: '10px 0', borderBottom: '1px solid #1a1a1a', color: '#bbb', display: 'flex', alignItems: 'center', gap: 8 }}>
                <FiChevronRight size={14} color={colors.gold} /> {e}
              </div>
            ))}
          </div>
          <div>
            <h3 style={{ fontFamily: font.heading, color: colors.gold, textTransform: 'uppercase', letterSpacing: 2, marginBottom: 20, fontSize: '1rem' }}>Specialties</h3>
            {specialties.map((s, i) => (
              <div key={i} style={{ padding: '10px 0', borderBottom: '1px solid #1a1a1a', color: '#bbb', display: 'flex', alignItems: 'center', gap: 8 }}>
                <FiChevronRight size={14} color={colors.gold} /> {s}
              </div>
            ))}
          </div>
        </motion.div>
      </Section>

      {/* Behind the Scenes */}
      <Section bg={colors.charcoal}>
        <SectionTitle icon={FiGrid} text="Behind the Scenes" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          {btsImages.map((_, i) => (
            <motion.div key={i} variants={fadeUp} whileHover={{ scale: 1.03 }}
              style={{ aspectRatio: '16/10', background: `linear-gradient(${120 + i * 30}deg, ${colors.charcoal}, ${colors.gold}22)`, borderRadius: 4, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #2a2a2a' }}>
              <FiCamera size={28} color={`${colors.gold}66`} />
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Press */}
      <Section>
        <SectionTitle icon={FiStar} text="Press" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {pressQuotes.map((q, i) => (
            <motion.div key={i} variants={fadeUp} style={{ padding: 32, background: colors.charcoal, borderRadius: 4, borderTop: `2px solid ${colors.gold}` }}>
              <p style={{ fontStyle: 'italic', color: '#ccc', lineHeight: 1.7, marginBottom: 16, fontSize: '1rem' }}>{q.text}</p>
              <span style={{ color: colors.gold, fontFamily: font.heading, letterSpacing: 2, textTransform: 'uppercase', fontSize: '0.85rem' }}>{q.source}</span>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Contact / Booking */}
      <Section bg={colors.charcoal}>
        <SectionTitle icon={FiMail} text="Contact & Booking" />
        <motion.form variants={fadeUp} onSubmit={(e) => e.preventDefault()}
          style={{ maxWidth: 600, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <input name="name" placeholder="Name" value={form.name} onChange={handleChange} style={inputStyle} />
          <input name="email" placeholder="Email" value={form.email} onChange={handleChange} style={inputStyle} />
          <input name="project" placeholder="Project Type (Feature, Commercial, Music Video...)" value={form.project} onChange={handleChange} style={inputStyle} />
          <textarea name="message" placeholder="Project details..." rows={5} value={form.message} onChange={handleChange} style={{ ...inputStyle, resize: 'vertical' }} />
          <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} type="submit"
            style={{ padding: '16px 40px', background: 'transparent', color: colors.gold, border: `2px solid ${colors.gold}`, borderRadius: 4, fontFamily: font.heading, fontWeight: 600, fontSize: '1rem', textTransform: 'uppercase', letterSpacing: 3, cursor: 'pointer', alignSelf: 'flex-start' }}>
            Send Inquiry
          </motion.button>
        </motion.form>
      </Section>

      {/* Footer */}
      <footer style={{ textAlign: 'center', padding: '40px 20px', borderTop: `1px solid #1a1a1a` }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginBottom: 16 }}>
          {[FiInstagram, FiTwitter, FiYoutube].map((Icon, i) => (
            <motion.a key={i} whileHover={{ y: -3, color: colors.gold }} style={{ color: '#666', cursor: 'pointer' }}><Icon size={20} /></motion.a>
          ))}
        </div>
        <p style={{ color: '#444', fontSize: '0.8rem', fontFamily: font.heading, textTransform: 'uppercase', letterSpacing: 3 }}>&copy; 2026 David Park. All rights reserved.</p>
      </footer>
    </div>
  );
}
