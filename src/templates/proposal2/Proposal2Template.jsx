import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiStar, FiCamera, FiHome, FiMapPin, FiUsers, FiSunrise } from 'react-icons/fi';

const colors = { midnight: '#0D0D2B', roseGold: '#B76E79', champagne: '#F7E7CE', white: '#FFFFFF' };

const css = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=Satisfy&family=Poppins:wght@300;400;500&display=swap');
@keyframes sparkle {
  0%, 100% { opacity: 0; transform: scale(0); }
  50% { opacity: 1; transform: scale(1); }
}
@keyframes heartsExplode {
  0% { transform: translate(0, 0) scale(1); opacity: 1; }
  100% { transform: translate(var(--tx), var(--ty)) scale(0); opacity: 0; }
}
@keyframes runAway { 0% { transform: translateX(0); } 100% { transform: translateX(200px); } }
@keyframes pulseRing { 0%,100% { transform: scale(1); box-shadow: 0 0 20px rgba(183,110,121,0.3); } 50% { transform: scale(1.08); box-shadow: 0 0 40px rgba(183,110,121,0.6); } }
`;

const milestones = [
  { title: 'We Met', desc: 'Two strangers, one destiny. The universe conspired to bring us together.' },
  { title: 'First Spark', desc: 'That electric moment when I knew you were someone extraordinary.' },
  { title: 'Falling Deep', desc: 'Every conversation, every glance - I was falling and never wanted to stop.' },
  { title: 'Becoming Us', desc: 'Two lives intertwined into one beautiful story.' },
  { title: 'Building Dreams', desc: 'Creating a world that is entirely, beautifully ours.' },
];

const tenReasons = [
  'Because your soul speaks to mine in a language only we understand',
  'Because you make ordinary moments feel like magic',
  'Because your arms are the only place that feels like home',
  'Because you love me at my worst and celebrate me at my best',
  'Because life without you is a sentence I refuse to finish',
  'Because every adventure is better with you beside me',
  'Because your heart is the most beautiful thing I have ever known',
  'Because you make me believe in forever',
  'Because waking up next to you is my favorite part of every day',
  'Because I simply cannot imagine my life without you in it',
];

const photoMemories = [
  { caption: 'The night we fell in love', rotate: -3 },
  { caption: 'Your beautiful smile', rotate: 2 },
  { caption: 'Our favorite place', rotate: -2 },
  { caption: 'Adventures with you', rotate: 3 },
  { caption: 'That perfect sunset', rotate: -1 },
  { caption: 'Just us, being us', rotate: 2 },
];

const dreams = [
  { icon: <FiHome />, title: 'Our Home', desc: 'A place filled with love, laughter, and warmth' },
  { icon: <FiMapPin />, title: 'Travel the World', desc: 'Discovering every corner of this planet, together' },
  { icon: <FiUsers />, title: 'Our Family', desc: 'Building a beautiful family, our greatest masterpiece' },
  { icon: <FiSunrise />, title: 'Grow Old Together', desc: 'Holding your hand on the porch, watching sunsets at 90' },
];

export default function Proposal2Template() {
  const [saidYes, setSaidYes] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });

  const handleNoHover = () => {
    setNoPos({ x: (Math.random() - 0.5) * 300, y: (Math.random() - 0.5) * 200 });
  };

  return (
    <div style={{ background: colors.midnight, fontFamily: 'Poppins, sans-serif', color: colors.white, overflowX: 'hidden' }}>
      <style>{css}</style>

      {/* Hero */}
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', textAlign: 'center', padding: '2rem', background: `radial-gradient(ellipse at center, #1a1a40 0%, ${colors.midnight} 70%)` }}>
        {[...Array(20)].map((_, i) => (
          <span key={i} style={{ position: 'absolute', left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, width: 3, height: 3, borderRadius: '50%', background: colors.champagne, animation: `sparkle ${2 + Math.random() * 3}s ease-in-out infinite`, animationDelay: `${Math.random() * 4}s` }} />
        ))}
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} style={{ fontFamily: 'Satisfy, cursive', fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', color: colors.roseGold }}>To The Love Of My Life</motion.p>
        <motion.h1 initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: 0.4 }} style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2.5rem, 7vw, 4.5rem)', fontWeight: 700, margin: '1rem 0', color: colors.white }}>Forever Yours</motion.h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: colors.champagne, fontSize: '1.1rem' }}>
          <FiHeart style={{ color: colors.roseGold }} />
          <span style={{ fontWeight: 300 }}>1,461 days of loving you</span>
          <FiHeart style={{ color: colors.roseGold }} />
        </motion.div>
      </section>

      {/* Love Letter */}
      <section style={{ padding: '5rem 2rem' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ maxWidth: 700, margin: '0 auto', padding: '3rem', border: `1px solid ${colors.roseGold}40`, borderRadius: 20, background: `${colors.midnight}CC`, position: 'relative' }}>
          <div style={{ position: 'absolute', top: -1, left: 40, right: 40, height: 1, background: `linear-gradient(90deg, transparent, ${colors.roseGold}, transparent)` }} />
          <h2 style={{ fontFamily: 'Satisfy, cursive', fontSize: '2rem', color: colors.roseGold, textAlign: 'center', marginBottom: '1.5rem' }}>My Darling,</h2>
          <p style={{ lineHeight: 2.2, fontWeight: 300, color: colors.champagne, fontSize: '1.05rem' }}>There are not enough words in any language to express what you mean to me. You are the first thought in my morning and the last whisper in my night. You turned my world from black and white into an explosion of color. Every moment with you feels like a gift I do not deserve but will spend my lifetime cherishing. I have searched through every lifetime for a love like this, and I found it in you. You are not just the love of my life - you are my life. And I want to spend every remaining heartbeat making you feel as loved as you make me feel.</p>
          <p style={{ fontFamily: 'Satisfy, cursive', fontSize: '1.5rem', color: colors.roseGold, textAlign: 'right', marginTop: '1.5rem' }}>Yours, always and forever</p>
        </motion.div>
      </section>

      {/* Our Journey */}
      <section style={{ padding: '5rem 2rem' }}>
        <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2.5rem', textAlign: 'center', marginBottom: '3rem' }}>Our Journey</h2>
        <div style={{ display: 'flex', gap: '1.5rem', overflowX: 'auto', padding: '1rem 2rem', maxWidth: 1200, margin: '0 auto' }}>
          {milestones.map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} style={{ minWidth: 260, padding: '2rem', background: `linear-gradient(135deg, #1a1a40, ${colors.midnight})`, border: `1px solid ${colors.roseGold}30`, borderRadius: 16, flexShrink: 0 }}>
              <FiStar style={{ color: colors.roseGold, fontSize: '1.3rem', marginBottom: '0.8rem' }} />
              <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.4rem', color: colors.white, marginBottom: '0.5rem' }}>{m.title}</h3>
              <p style={{ color: colors.champagne, fontWeight: 300, fontSize: '0.95rem', lineHeight: 1.7 }}>{m.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 10 Reasons */}
      <section style={{ padding: '5rem 2rem', background: `linear-gradient(to bottom, transparent, ${colors.roseGold}10, transparent)` }}>
        <div style={{ maxWidth: 750, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2.2rem', marginBottom: '0.5rem' }}>10 Reasons I Want To Spend</h2>
          <p style={{ fontFamily: 'Satisfy, cursive', fontSize: '2rem', color: colors.roseGold, marginBottom: '3rem' }}>Forever With You</p>
          {tenReasons.map((r, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 1.5rem', marginBottom: '0.6rem', background: `${colors.roseGold}08`, borderRadius: 12, borderLeft: `3px solid ${colors.roseGold}`, textAlign: 'left' }}>
              <span style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.5rem', color: colors.roseGold, fontWeight: 700, minWidth: 30 }}>{i + 1}</span>
              <p style={{ color: colors.champagne, fontWeight: 300 }}>{r}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Photo Memories */}
      <section style={{ padding: '5rem 2rem', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2.5rem', marginBottom: '3rem' }}>Photo Memories</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem', maxWidth: 1000, margin: '0 auto' }}>
          {photoMemories.map((p, i) => (
            <motion.div key={i} initial={{ opacity: 0, rotate: 0 }} whileInView={{ opacity: 1, rotate: p.rotate }} viewport={{ once: true }} whileHover={{ rotate: 0, scale: 1.05 }} style={{ width: 200, background: colors.white, padding: '0.8rem 0.8rem 2.5rem', borderRadius: 4, boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
              <div style={{ height: 180, background: `linear-gradient(135deg, ${colors.roseGold}40, ${colors.midnight})`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FiCamera style={{ fontSize: '1.5rem', color: colors.roseGold, opacity: 0.5 }} />
              </div>
              <p style={{ fontFamily: 'Satisfy, cursive', color: colors.midnight, fontSize: '0.95rem', marginTop: '0.8rem' }}>{p.caption}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Dream Future */}
      <section style={{ padding: '5rem 2rem', background: `linear-gradient(to bottom, transparent, ${colors.roseGold}08)` }}>
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '2.5rem', marginBottom: '0.5rem' }}>What I Dream For Us</h2>
          <p style={{ fontFamily: 'Satisfy, cursive', fontSize: '1.4rem', color: colors.roseGold, marginBottom: '3rem' }}>Our beautiful future, together</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
            {dreams.map((d, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} whileHover={{ y: -5 }} style={{ padding: '2rem', background: `${colors.midnight}`, border: `1px solid ${colors.roseGold}20`, borderRadius: 16, textAlign: 'center' }}>
                <div style={{ fontSize: '1.8rem', color: colors.roseGold, marginBottom: '0.8rem' }}>{d.icon}</div>
                <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '1.3rem', marginBottom: '0.5rem' }}>{d.title}</h3>
                <p style={{ color: colors.champagne, fontWeight: 300, fontSize: '0.9rem', lineHeight: 1.7 }}>{d.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Moment */}
      <section style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '4rem 2rem', position: 'relative', overflow: 'hidden' }}>
        {saidYes && [...Array(30)].map((_, i) => (
          <span key={i} style={{ position: 'absolute', left: '50%', top: '50%', fontSize: `${16 + Math.random() * 20}px`, animation: `heartsExplode 1.5s ease-out forwards`, animationDelay: `${Math.random() * 0.5}s`, '--tx': `${(Math.random() - 0.5) * 600}px`, '--ty': `${(Math.random() - 0.5) * 600}px`, color: [colors.roseGold, colors.champagne, '#FF69B4', '#FFD700'][i % 4] }}>&#10084;</span>
        ))}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <div style={{ width: 100, height: 100, borderRadius: '50%', background: `linear-gradient(135deg, ${colors.roseGold}, ${colors.champagne})`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem', animation: 'pulseRing 2s ease-in-out infinite', fontSize: '2.5rem' }}>&#128141;</div>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(2rem, 6vw, 3.5rem)', marginBottom: '0.5rem' }}>Will You Be Mine</h2>
          <p style={{ fontFamily: 'Satisfy, cursive', fontSize: 'clamp(2rem, 5vw, 3rem)', color: colors.roseGold }}>Forever?</p>
          {!saidYes ? (
            <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', marginTop: '2.5rem', position: 'relative', minHeight: 60 }}>
              <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }} onClick={() => setSaidYes(true)} style={{ padding: '1rem 3rem', fontSize: '1.2rem', fontFamily: 'Cormorant Garamond, serif', background: `linear-gradient(135deg, ${colors.roseGold}, ${colors.champagne})`, color: colors.midnight, border: 'none', borderRadius: 50, cursor: 'pointer', fontWeight: 700, letterSpacing: 2 }}>YES!</motion.button>
              <motion.button onMouseEnter={handleNoHover} animate={{ x: noPos.x, y: noPos.y }} transition={{ type: 'spring', stiffness: 300 }} style={{ padding: '1rem 2rem', fontSize: '1rem', fontFamily: 'Poppins, sans-serif', background: 'transparent', color: colors.champagne, border: `1px solid ${colors.champagne}40`, borderRadius: 50, cursor: 'pointer', fontWeight: 300 }}>No</motion.button>
            </div>
          ) : (
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}>
              <p style={{ fontFamily: 'Satisfy, cursive', fontSize: '2.5rem', color: colors.roseGold, marginTop: '2rem' }}>You Made Me The Happiest!</p>
              <p style={{ color: colors.champagne, fontWeight: 300, marginTop: '0.5rem' }}>Here is to forever, my love</p>
            </motion.div>
          )}
        </motion.div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '3rem 2rem', textAlign: 'center', borderTop: `1px solid ${colors.roseGold}20` }}>
        <p style={{ fontFamily: 'Satisfy, cursive', fontSize: '1.3rem', color: colors.roseGold }}>Made with love, just for you</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '0.8rem' }}>
          {[...Array(3)].map((_, i) => <FiHeart key={i} style={{ color: colors.roseGold, fontSize: '0.9rem' }} />)}
        </div>
      </footer>
    </div>
  );
}
