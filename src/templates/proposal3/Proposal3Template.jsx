import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiHeart, FiBookOpen, FiStar, FiCamera, FiArrowRight } from 'react-icons/fi';

const colors = { purple: '#1A0533', pink: '#FF69B4', warmWhite: '#FFF5F5', gold: '#FFD700' };

const css = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Dancing+Script:wght@400;700&family=Lora:wght@300;400;500&display=swap');
@keyframes twinkle {
  0%, 100% { opacity: 0.2; }
  50% { opacity: 1; }
}
@keyframes emojiRain {
  0% { transform: translateY(-5vh) rotate(0deg); opacity: 1; }
  100% { transform: translateY(105vh) rotate(360deg); opacity: 0; }
}
@keyframes gentlePulse { 0%,100% { transform: scale(1); } 50% { transform: scale(1.1); } }
@keyframes dropCapGlow { 0%,100% { text-shadow: 0 0 10px rgba(255,105,180,0.3); } 50% { text-shadow: 0 0 25px rgba(255,105,180,0.6); } }
`;

const fallingMoments = [
  { title: 'The First Laugh', desc: 'When you laughed for the first time and I felt my heart crack open.' },
  { title: 'The Late Night Talks', desc: 'Hours melting away as we shared our dreams and deepest fears.' },
  { title: 'The Quiet Moments', desc: 'Sitting in comfortable silence, needing nothing but each other.' },
  { title: 'The Look', desc: 'When I caught you looking at me and knew - this is it. This is love.' },
];

const whyYou = [
  'You see beauty in everything, especially in me.',
  'You make the darkest days feel full of light.',
  'Your courage inspires me to be braver.',
  'You love without condition, without limit.',
  'With you, I am the truest version of myself.',
];

const futureChapter = [
  'Morning coffee on the porch of our dream home',
  'Adventures in countries we have only dreamed about',
  'Building traditions that are only ours',
  'A family filled with so much love it overflows',
  'Growing old together, still holding hands, still in love',
];

const albumPhotos = [
  'Chapter 1 - The Beginning', 'Chapter 2 - The Middle',
  'Our Favorite Memory', 'The Adventure',
  'A Quiet Moment', 'Forever After',
];

export default function Proposal3Template() {
  const [revealed, setRevealed] = useState(false);
  const [celebrating, setCelebrating] = useState(false);

  const handleReveal = () => setRevealed(true);
  const handleYes = () => setCelebrating(true);

  return (
    <div style={{ background: colors.purple, fontFamily: 'Lora, serif', color: colors.warmWhite, overflowX: 'hidden' }}>
      <style>{css}</style>

      {/* Hero */}
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', textAlign: 'center', padding: '2rem', background: `radial-gradient(ellipse at 50% 30%, #2D1050 0%, ${colors.purple} 70%)` }}>
        {[...Array(25)].map((_, i) => (
          <span key={i} style={{ position: 'absolute', left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, width: 2, height: 2, borderRadius: '50%', background: colors.gold, animation: `twinkle ${2 + Math.random() * 4}s ease-in-out infinite`, animationDelay: `${Math.random() * 5}s` }} />
        ))}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: colors.gold, marginBottom: '1rem', fontSize: '0.9rem', letterSpacing: 4, textTransform: 'uppercase' }}>
          <FiBookOpen /> Chapter One
        </motion.div>
        <motion.h1 initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: 0.3 }} style={{ fontFamily: 'Dancing Script, cursive', fontSize: 'clamp(2.5rem, 8vw, 5rem)', color: colors.warmWhite, margin: '0.5rem 0' }}>Once Upon A Time...</motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1rem, 3vw, 1.5rem)', color: colors.pink, fontWeight: 400, maxWidth: 500, marginTop: '1rem' }}>A Love Story Written in the Stars</motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }} style={{ width: 40, height: 1, background: colors.gold, margin: '2rem auto 0' }} />
      </section>

      {/* Chapter 1 - The Day We Met */}
      <section style={{ padding: '5rem 2rem', maxWidth: 750, margin: '0 auto' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: colors.gold, marginBottom: '0.5rem', fontSize: '0.85rem', letterSpacing: 3, textTransform: 'uppercase' }}><FiStar size={12} /> Chapter One</div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '2.2rem', color: colors.warmWhite, marginBottom: '2rem' }}>The Day We Met</h2>
          <p style={{ lineHeight: 2.2, fontWeight: 300, color: `${colors.warmWhite}CC`, fontSize: '1.05rem' }}>
            <span style={{ fontFamily: 'Playfair Display, serif', fontSize: '3.5rem', float: 'left', lineHeight: 1, marginRight: '0.3rem', marginTop: '0.1rem', color: colors.pink, fontWeight: 900, animation: 'dropCapGlow 3s ease-in-out infinite' }}>I</span>
            remember it like it was yesterday - the exact moment you walked into my life and changed everything. The air shifted, time slowed down, and somewhere deep inside me, something whispered: pay attention, this one matters. I did not know then that you would become my everything, my reason, my home. But looking back now, I think some part of me always knew. That day was not just the day we met. It was the day my real life began. Every moment before you was simply waiting. Every moment since has been a gift I will never take for granted.
          </p>
        </motion.div>
      </section>

      {/* Chapter 2 - Falling In Love */}
      <section style={{ padding: '5rem 2rem', background: `linear-gradient(to bottom, transparent, ${colors.pink}08, transparent)` }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: colors.gold, marginBottom: '0.5rem', fontSize: '0.85rem', letterSpacing: 3, textTransform: 'uppercase' }}><FiStar size={12} /> Chapter Two</div>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '2.2rem' }}>Falling In Love</h2>
            <p style={{ fontFamily: 'Dancing Script, cursive', color: colors.pink, fontSize: '1.3rem', marginTop: '0.5rem' }}>The moments that made me yours</p>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            {fallingMoments.map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} whileHover={{ y: -5 }} style={{ padding: '2rem', background: `linear-gradient(135deg, ${colors.purple}, #2D1050)`, border: `1px solid ${colors.pink}20`, borderRadius: 16 }}>
                <FiHeart style={{ color: colors.pink, marginBottom: '0.8rem' }} />
                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.3rem', marginBottom: '0.5rem', color: colors.warmWhite }}>{m.title}</h3>
                <p style={{ color: `${colors.warmWhite}99`, fontWeight: 300, lineHeight: 1.7 }}>{m.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Chapter 3 - Why You're My Person */}
      <section style={{ padding: '5rem 2rem', maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: colors.gold, marginBottom: '0.5rem', fontSize: '0.85rem', letterSpacing: 3, textTransform: 'uppercase' }}><FiStar size={12} /> Chapter Three</div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '2.2rem', marginBottom: '0.5rem' }}>Why You Are My Person</h2>
          <p style={{ fontFamily: 'Dancing Script, cursive', color: colors.pink, fontSize: '1.3rem', marginBottom: '2.5rem' }}>In every universe, I choose you</p>
        </motion.div>
        {whyYou.map((w, i) => (
          <motion.div key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} style={{ padding: '1.2rem 2rem', marginBottom: '1rem', borderLeft: `3px solid ${colors.pink}`, background: `${colors.pink}08`, borderRadius: '0 12px 12px 0', textAlign: 'left' }}>
            <p style={{ color: colors.warmWhite, fontWeight: 300, fontStyle: 'italic', lineHeight: 1.7 }}>"{w}"</p>
          </motion.div>
        ))}
      </section>

      {/* Photo Album */}
      <section style={{ padding: '5rem 2rem', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '2.2rem', marginBottom: '3rem' }}>Our Photo Album</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', maxWidth: 900, margin: '0 auto' }}>
          {albumPhotos.map((p, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} style={{ background: `linear-gradient(135deg, ${colors.pink}30, ${colors.purple})`, borderRadius: 8, overflow: 'hidden', border: `1px solid ${colors.gold}20` }}>
              <div style={{ height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FiCamera style={{ fontSize: '1.8rem', color: colors.pink, opacity: 0.4 }} />
              </div>
              <p style={{ padding: '0.8rem', fontFamily: 'Dancing Script, cursive', color: colors.gold, fontSize: '0.95rem', borderTop: `1px solid ${colors.gold}15` }}>{p}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Chapter 4 - Our Greatest Adventure */}
      <section style={{ padding: '5rem 2rem', background: `linear-gradient(to bottom, transparent, ${colors.gold}05, transparent)` }}>
        <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: colors.gold, marginBottom: '0.5rem', fontSize: '0.85rem', letterSpacing: 3, textTransform: 'uppercase' }}><FiStar size={12} /> Chapter Four</div>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '2.2rem', marginBottom: '0.5rem' }}>Our Greatest Adventure</h2>
            <p style={{ fontFamily: 'Dancing Script, cursive', color: colors.pink, fontSize: '1.3rem', marginBottom: '2.5rem' }}>What I imagine for our forever</p>
          </motion.div>
          {futureChapter.map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 1.5rem', marginBottom: '0.8rem', background: `${colors.gold}08`, borderRadius: 12, textAlign: 'left' }}>
              <FiArrowRight style={{ color: colors.gold, flexShrink: 0 }} />
              <p style={{ color: colors.warmWhite, fontWeight: 300 }}>{f}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* The Final Chapter */}
      <section style={{ padding: '5rem 2rem', textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} style={{ maxWidth: 700, margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: colors.gold, marginBottom: '1rem', fontSize: '0.85rem', letterSpacing: 3, textTransform: 'uppercase' }}><FiStar size={12} /> The Final Chapter</div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.5rem, 5vw, 2.5rem)', lineHeight: 1.4 }}>I Choose You.</h2>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.5rem, 5vw, 2.5rem)', color: colors.pink, lineHeight: 1.4 }}>Every Day.</h2>
          <h2 style={{ fontFamily: 'Dancing Script, cursive', fontSize: 'clamp(2rem, 6vw, 3.5rem)', color: colors.gold, lineHeight: 1.4 }}>Forever.</h2>
          <div style={{ animation: 'gentlePulse 2s ease-in-out infinite', fontSize: '3rem', margin: '2rem 0' }}>&#128141;</div>
        </motion.div>
      </section>

      {/* Interactive Ending */}
      <section style={{ minHeight: '70vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '4rem 2rem', position: 'relative', overflow: 'hidden', background: `radial-gradient(ellipse at center, #2D1050 0%, ${colors.purple} 70%)` }}>
        {celebrating && [...Array(35)].map((_, i) => (
          <span key={i} style={{ position: 'absolute', left: `${Math.random() * 100}%`, fontSize: `${14 + Math.random() * 18}px`, animation: `emojiRain ${2 + Math.random() * 3}s linear forwards`, animationDelay: `${Math.random() * 1.5}s` }}>{['&#127881;', '&#10084;', '&#10024;', '&#128150;', '&#127880;', '&#128141;'][i % 6]}</span>
        ))}
        <AnimatePresence mode="wait">
          {!revealed ? (
            <motion.div key="button" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <p style={{ fontFamily: 'Dancing Script, cursive', fontSize: '1.5rem', color: colors.pink, marginBottom: '2rem' }}>Are you ready?</p>
              <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }} onClick={handleReveal} style={{ padding: '1rem 3rem', fontSize: '1.1rem', fontFamily: 'Playfair Display, serif', background: `linear-gradient(135deg, ${colors.pink}, ${colors.gold})`, color: colors.purple, border: 'none', borderRadius: 50, cursor: 'pointer', fontWeight: 700, letterSpacing: 2, display: 'flex', alignItems: 'center', gap: '0.5rem', boxShadow: `0 4px 25px ${colors.pink}40` }}>Turn The Page <FiArrowRight /></motion.button>
            </motion.div>
          ) : !celebrating ? (
            <motion.div key="question" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: 'spring', stiffness: 150 }} style={{ textAlign: 'center' }}>
              <motion.h1 animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 2.5 }} style={{ fontFamily: 'Dancing Script, cursive', fontSize: 'clamp(2.5rem, 8vw, 5rem)', color: colors.gold, marginBottom: '0.5rem' }}>Will You Marry Me?</motion.h1>
              <p style={{ fontFamily: 'Lora, serif', color: colors.pink, fontSize: '1.2rem', fontWeight: 300, marginBottom: '2.5rem' }}>Say yes and begin our greatest chapter</p>
              <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }} onClick={handleYes} style={{ padding: '1.2rem 4rem', fontSize: '1.4rem', fontFamily: 'Playfair Display, serif', background: `linear-gradient(135deg, ${colors.gold}, ${colors.pink})`, color: colors.purple, border: 'none', borderRadius: 50, cursor: 'pointer', fontWeight: 700, letterSpacing: 3, boxShadow: `0 4px 30px ${colors.gold}40` }}>YES!</motion.button>
            </motion.div>
          ) : (
            <motion.div key="celebration" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 200 }} style={{ textAlign: 'center' }}>
              <h2 style={{ fontFamily: 'Dancing Script, cursive', fontSize: 'clamp(2rem, 6vw, 3.5rem)', color: colors.gold }}>You Said Yes!</h2>
              <p style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.5rem', color: colors.pink, marginTop: '1rem' }}>And so begins our happily ever after</p>
              <p style={{ color: `${colors.warmWhite}99`, fontWeight: 300, marginTop: '1rem', fontSize: '1.1rem' }}>I love you more than words could ever say</p>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Footer */}
      <footer style={{ padding: '3rem 2rem', textAlign: 'center', borderTop: `1px solid ${colors.gold}15` }}>
        <p style={{ fontFamily: 'Dancing Script, cursive', fontSize: '1.5rem', color: colors.pink }}>The End...</p>
        <p style={{ fontFamily: 'Playfair Display, serif', color: colors.gold, fontSize: '1rem', marginTop: '0.5rem', fontStyle: 'italic' }}>or rather, The Beginning</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.3rem', marginTop: '1rem' }}>
          {[...Array(5)].map((_, i) => <FiStar key={i} style={{ color: colors.gold, fontSize: '0.7rem' }} />)}
        </div>
      </footer>
    </div>
  );
}
