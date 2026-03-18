import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiCheck, FiCalendar, FiCamera, FiStar } from 'react-icons/fi';

const colors = { rose: '#9B1B30', gold: '#D4AF37', blush: '#FDE8E8', ivory: '#FFFFF0' };

const floatingHearts = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Great+Vibes&family=Raleway:wght@300;400;600&display=swap');
@keyframes floatHeart {
  0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { transform: translateY(-10vh) rotate(720deg); opacity: 0; }
}
@keyframes confettiFall {
  0% { transform: translateY(-10vh) rotate(0deg); opacity: 1; }
  100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
}
@keyframes pulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.15); } }
`;

const milestones = [
  { date: 'June 2021', title: 'First Met', desc: 'The moment my world changed forever. I saw you and just knew.' },
  { date: 'July 2021', title: 'First Date', desc: 'Nervous hands, endless laughter, and a night I never wanted to end.' },
  { date: 'August 2021', title: 'First Kiss', desc: 'Under the stars, time stood still and everything felt right.' },
  { date: 'December 2021', title: 'The Trip', desc: 'Our first adventure together - discovering the world, hand in hand.' },
  { date: 'March 2022', title: 'Moving In', desc: 'Making a home together, turning ordinary days into extraordinary ones.' },
  { date: 'Today', title: 'This Moment', desc: 'The beginning of the rest of our forever.' },
];

const reasons = [
  'Your laugh that fills every room with sunshine',
  'Your kindness that makes the world a better place',
  'The way you look at me like I am your whole world',
  'How you hold my hand and everything feels safe',
  'Your strength that inspires me every single day',
  'The way you love me, flaws and all',
];

const photos = ['Our First Trip', 'That Special Night', 'Lazy Sunday Morning', 'Dancing in the Rain', 'Your Beautiful Smile', 'Where It All Began'];

const promises = ['To love you fiercely, gently, and endlessly', 'To make you laugh every single day', 'To hold you through every storm', 'To choose you, again and again, forever', 'To build a beautiful life side by side', 'To be your best friend until the very end'];

export default function Proposal1Template() {
  const [saidYes, setSaidYes] = useState(false);

  return (
    <div style={{ background: colors.ivory, fontFamily: 'Raleway, sans-serif', color: '#2D2D2D', overflowX: 'hidden' }}>
      <style>{floatingHearts}</style>

      {/* Hero */}
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: `linear-gradient(135deg, ${colors.rose}, #C74B6A, ${colors.blush})`, position: 'relative', overflow: 'hidden', textAlign: 'center', padding: '2rem' }}>
        {[...Array(12)].map((_, i) => (
          <span key={i} style={{ position: 'absolute', left: `${Math.random() * 100}%`, fontSize: `${14 + Math.random() * 20}px`, animation: `floatHeart ${6 + Math.random() * 6}s linear infinite`, animationDelay: `${Math.random() * 8}s`, color: colors.gold, opacity: 0 }}>&#10084;</span>
        ))}
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} style={{ fontFamily: 'Great Vibes, cursive', fontSize: 'clamp(1.8rem, 5vw, 3rem)', color: colors.ivory, marginBottom: '0.5rem' }}>My Dearest Love</motion.p>
        <motion.h1 initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: 0.5 }} style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2.5rem, 8vw, 5rem)', color: '#fff', fontWeight: 700, margin: '0.5rem 0', textShadow: '0 2px 20px rgba(0,0,0,0.2)' }}>Will You Marry Me?</motion.h1>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} style={{ width: 60, height: 2, background: colors.gold, margin: '1.5rem auto' }} />
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }} style={{ fontFamily: 'Raleway, sans-serif', color: colors.ivory, fontSize: '1.1rem', fontWeight: 300 }}>Scroll down to read our story</motion.p>
      </section>

      {/* Our Love Story */}
      <section style={{ padding: '5rem 2rem', maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
        <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} style={{ fontFamily: 'Playfair Display, serif', fontSize: '2.5rem', color: colors.rose, marginBottom: '0.5rem' }}>Our Love Story</motion.h2>
        <p style={{ fontFamily: 'Great Vibes, cursive', fontSize: '1.4rem', color: colors.gold, marginBottom: '3rem' }}>Every chapter written with love</p>
        <div style={{ position: 'relative', borderLeft: `2px solid ${colors.gold}`, marginLeft: '1rem', paddingLeft: '2rem', textAlign: 'left' }}>
          {milestones.map((m, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} style={{ marginBottom: '2.5rem', position: 'relative' }}>
              <div style={{ position: 'absolute', left: '-2.65rem', top: 4, width: 14, height: 14, borderRadius: '50%', background: colors.rose, border: `2px solid ${colors.gold}` }} />
              <span style={{ fontSize: '0.85rem', color: colors.gold, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}><FiCalendar size={12} /> {m.date}</span>
              <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.4rem', color: colors.rose, margin: '0.3rem 0' }}>{m.title}</h3>
              <p style={{ color: '#555', lineHeight: 1.7, fontWeight: 300 }}>{m.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why I Love You */}
      <section style={{ padding: '5rem 2rem', background: colors.blush }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} style={{ fontFamily: 'Playfair Display, serif', fontSize: '2.5rem', color: colors.rose }}>Why I Love You</motion.h2>
          <p style={{ fontFamily: 'Great Vibes, cursive', fontSize: '1.4rem', color: colors.gold, marginBottom: '3rem' }}>Let me count the ways</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            {reasons.map((r, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -5 }} style={{ background: '#fff', padding: '2rem 1.5rem', borderRadius: 16, boxShadow: '0 4px 20px rgba(155,27,48,0.08)', textAlign: 'center' }}>
                <FiHeart style={{ color: colors.rose, fontSize: '1.5rem', marginBottom: '0.8rem' }} />
                <p style={{ color: '#444', lineHeight: 1.7, fontWeight: 300 }}>{r}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section style={{ padding: '5rem 2rem', maxWidth: 1000, margin: '0 auto', textAlign: 'center' }}>
        <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} style={{ fontFamily: 'Playfair Display, serif', fontSize: '2.5rem', color: colors.rose }}>Our Memories</motion.h2>
        <p style={{ fontFamily: 'Great Vibes, cursive', fontSize: '1.4rem', color: colors.gold, marginBottom: '3rem' }}>Moments I treasure forever</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
          {photos.map((p, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} style={{ borderRadius: 12, overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
              <div style={{ height: 200, background: `linear-gradient(135deg, ${colors.blush}, ${colors.rose}40)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FiCamera style={{ fontSize: '2rem', color: colors.rose, opacity: 0.5 }} />
              </div>
              <p style={{ padding: '0.8rem', fontFamily: 'Playfair Display, serif', color: colors.rose, fontSize: '0.95rem' }}>{p}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* The Proposal Letter */}
      <section style={{ padding: '5rem 2rem', background: `linear-gradient(to bottom, ${colors.ivory}, ${colors.blush})` }}>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center', padding: '3rem 2rem', border: `2px solid ${colors.gold}`, borderRadius: 20, background: 'rgba(255,255,255,0.8)' }}>
          <span style={{ fontSize: '3rem' }}>&#128141;</span>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '2rem', color: colors.rose, margin: '1rem 0' }}>My Love Letter To You</h2>
          <p style={{ color: '#555', lineHeight: 2, fontWeight: 300, fontSize: '1.05rem' }}>From the very first moment I saw you, I knew my life would never be the same. You walked in and suddenly everything made sense - every heartbreak, every wrong turn, every lonely night - it all led me to you. You are my best friend, my greatest adventure, and the love of my life. I cannot imagine a single day without your smile, your warmth, your love. You make me want to be a better person, and with you, I feel like I can do anything. I want to wake up next to you every morning, build a home full of laughter, and grow old holding your hand. You are my forever.</p>
        </motion.div>
      </section>

      {/* Future Together */}
      <section style={{ padding: '5rem 2rem', maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
        <motion.h2 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} style={{ fontFamily: 'Playfair Display, serif', fontSize: '2.5rem', color: colors.rose }}>Things I Promise</motion.h2>
        <p style={{ fontFamily: 'Great Vibes, cursive', fontSize: '1.4rem', color: colors.gold, marginBottom: '2.5rem' }}>My vows to you, from this day forward</p>
        {promises.map((p, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 1.5rem', marginBottom: '0.8rem', background: colors.blush, borderRadius: 12, textAlign: 'left' }}>
            <FiCheck style={{ color: colors.rose, flexShrink: 0, fontSize: '1.2rem' }} />
            <p style={{ color: '#444', fontWeight: 300 }}>{p}</p>
          </motion.div>
        ))}
      </section>

      {/* The Question */}
      <section style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: `linear-gradient(135deg, ${colors.rose}, #C74B6A)`, position: 'relative', textAlign: 'center', padding: '4rem 2rem', overflow: 'hidden' }}>
        {saidYes && [...Array(40)].map((_, i) => (
          <span key={i} style={{ position: 'absolute', left: `${Math.random() * 100}%`, fontSize: `${10 + Math.random() * 20}px`, animation: `confettiFall ${2 + Math.random() * 3}s linear forwards`, color: [colors.gold, colors.blush, '#fff', '#FF69B4', colors.ivory][i % 5] }}>{['&#10084;', '&#10022;', '&#9733;', '&#127775;', '&#128150;'][i % 5]}</span>
        ))}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <FiStar style={{ color: colors.gold, fontSize: '2rem', marginBottom: '1rem' }} />
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 6vw, 3.5rem)', color: '#fff', marginBottom: '0.5rem' }}>So, my love...</h2>
          <motion.h1 animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 2 }} style={{ fontFamily: 'Great Vibes, cursive', fontSize: 'clamp(2.5rem, 8vw, 5rem)', color: colors.gold, margin: '1rem 0' }}>Will You Marry Me?</motion.h1>
          {!saidYes ? (
            <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }} onClick={() => setSaidYes(true)} style={{ marginTop: '2rem', padding: '1rem 3.5rem', fontSize: '1.3rem', fontFamily: 'Playfair Display, serif', background: colors.gold, color: '#fff', border: 'none', borderRadius: 50, cursor: 'pointer', boxShadow: '0 4px 25px rgba(212,175,55,0.4)', letterSpacing: 2 }}>YES!</motion.button>
          ) : (
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200 }}>
              <p style={{ fontFamily: 'Great Vibes, cursive', fontSize: '2.5rem', color: '#fff', marginTop: '2rem' }}>You said Yes!</p>
              <p style={{ color: colors.ivory, fontSize: '1.2rem', fontWeight: 300, marginTop: '0.5rem' }}>Forever and always, my love &#10084;</p>
            </motion.div>
          )}
        </motion.div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '3rem 2rem', textAlign: 'center', background: colors.ivory }}>
        <p style={{ fontFamily: 'Great Vibes, cursive', fontSize: '1.5rem', color: colors.rose }}>With all my love, forever yours</p>
        <p style={{ color: colors.gold, marginTop: '0.5rem', letterSpacing: 4 }}>&#10084; &#10084; &#10084;</p>
      </footer>
    </div>
  );
}
