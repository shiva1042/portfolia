import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiAward, FiCalendar, FiMapPin, FiMail, FiStar, FiExternalLink, FiFeather, FiSend, FiInstagram, FiTwitter } from 'react-icons/fi';

const colors = { parchment: '#F4EDDE', brown: '#3C2415', burgundy: '#722F37', gold: '#C4A35A', ink: '#1A1A1A', muted: '#8B7E6A' };
const fonts = { heading: "'Cormorant Garamond', serif", body: "'Lora', serif" };
const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

const books = [
  { title: 'The Midnight Garden', year: '2024', genre: 'Literary Fiction', desc: 'A haunting tale of memory and loss set in a forgotten estate.', gradient: `linear-gradient(135deg, ${colors.burgundy}, ${colors.brown})` },
  { title: 'Whispers of Light', year: '2022', genre: 'Poetry', desc: 'A collection of poems exploring love, grief, and renewal.', gradient: `linear-gradient(135deg, ${colors.gold}, ${colors.burgundy})` },
  { title: 'The Last Cartographer', year: '2020', genre: 'Historical Fiction', desc: 'An epic journey across uncharted territories in the Age of Exploration.', gradient: `linear-gradient(135deg, ${colors.brown}, ${colors.ink})` },
  { title: 'Still Waters', year: '2018', genre: 'Literary Fiction', desc: 'A family saga spanning three generations in rural New England.', gradient: `linear-gradient(135deg, ${colors.ink}, ${colors.burgundy})` },
];

const awards = [
  { year: '2024', title: 'National Book Award - Finalist', book: 'The Midnight Garden' },
  { year: '2023', title: 'PEN/Faulkner Award', book: 'The Midnight Garden' },
  { year: '2021', title: 'Pulitzer Prize - Finalist', book: 'Whispers of Light' },
  { year: '2020', title: 'Booker Prize - Longlist', book: 'The Last Cartographer' },
  { year: '2019', title: 'Guggenheim Fellowship', book: 'Body of Work' },
];

const articles = [
  { title: 'On the Art of Revision', date: 'Mar 2024', excerpt: 'The first draft is telling yourself the story. Every draft after is telling the reader.' },
  { title: 'Why We Need Slow Reading', date: 'Jan 2024', excerpt: 'In an age of infinite scrolling, the radical act of reading slowly becomes essential.' },
  { title: 'Letters to My Younger Self', date: 'Nov 2023', excerpt: 'What I wish I knew when I first put pen to paper twenty years ago.' },
];

const events = [
  { title: 'Book Signing - The Midnight Garden', date: 'Apr 12, 2024', location: 'The Strand, NYC' },
  { title: 'Writers Festival Keynote', date: 'May 5, 2024', location: 'Edinburgh, Scotland' },
  { title: 'Reading & Q&A', date: 'Jun 20, 2024', location: 'Powell\'s Books, Portland' },
];

const press = ['The New York Times', 'The Atlantic', 'The New Yorker', 'The Paris Review', 'Granta'];

export default function WriterTemplate() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  return (
    <div style={{ fontFamily: fonts.body, color: colors.brown, background: colors.parchment }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', background: colors.ink, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 20px', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 50%, ${colors.burgundy}15 0%, transparent 60%)` }} />
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5 }} style={{ position: 'relative', zIndex: 1 }}>
          <FiFeather size={36} style={{ color: colors.gold, marginBottom: '24px' }} />
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(44px, 8vw, 88px)', color: colors.parchment, fontWeight: 600, lineHeight: 1.1, marginBottom: '16px', fontStyle: 'italic' }}>Eleanor Hart</h1>
          <div style={{ width: '60px', height: '1px', background: colors.gold, margin: '0 auto 20px' }} />
          <p style={{ color: `${colors.parchment}80`, fontSize: '20px', fontFamily: fonts.heading, fontStyle: 'italic' }}>Stories That Move the Soul</p>
          <p style={{ color: `${colors.parchment}50`, fontSize: '14px', marginTop: '24px', letterSpacing: '4px', textTransform: 'uppercase' }}>Novelist · Poet · Essayist</p>
        </motion.div>
      </section>

      {/* About */}
      <section style={{ padding: '100px 20px', maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <span style={{ color: colors.burgundy, fontSize: '13px', letterSpacing: '4px', textTransform: 'uppercase' }}>About the Author</span>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '38px', fontWeight: 600, color: colors.ink, margin: '16px 0 28px', fontStyle: 'italic' }}>A Life in Letters</h2>
          <p style={{ color: colors.muted, lineHeight: 2, fontSize: '16px' }}>Eleanor Hart is the author of four critically acclaimed books. A graduate of the Iowa Writers' Workshop, her work explores the landscapes of memory, belonging, and the quiet dramas of ordinary lives. She has been a fellow at Yaddo, MacDowell, and the Bread Loaf Writers' Conference. She lives in a converted barn in Vermont with her dog, Hemingway.</p>
        </motion.div>
      </section>

      {/* Books */}
      <section style={{ padding: '100px 20px', background: colors.ink }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 600, color: colors.parchment, fontStyle: 'italic' }}>Published Works</h2>
          </motion.div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '24px' }}>
            {books.map((b, i) => (
              <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ y: -8 }} style={{ borderRadius: '4px', overflow: 'hidden', cursor: 'pointer' }}>
                <div style={{ height: '300px', background: b.gradient, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
                  <FiBookOpen size={32} style={{ color: 'rgba(255,255,255,0.2)', marginBottom: '16px' }} />
                  <div style={{ fontFamily: fonts.heading, fontSize: '24px', color: colors.parchment, fontWeight: 600, fontStyle: 'italic', textAlign: 'center' }}>{b.title}</div>
                </div>
                <div style={{ padding: '20px', background: `${colors.ink}F0` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ color: colors.gold, fontSize: '12px', fontWeight: 600 }}>{b.genre}</span>
                    <span style={{ color: `${colors.parchment}50`, fontSize: '12px' }}>{b.year}</span>
                  </div>
                  <p style={{ color: `${colors.parchment}70`, fontSize: '13px', lineHeight: 1.7 }}>{b.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section style={{ padding: '100px 20px', maxWidth: 800, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 600, color: colors.ink, fontStyle: 'italic' }}>Awards & Recognition</h2>
        </motion.div>
        {awards.map((a, i) => (
          <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', gap: '24px', padding: '20px 0', borderBottom: `1px solid ${colors.brown}15` }}>
            <span style={{ fontFamily: fonts.heading, fontSize: '16px', color: colors.gold, minWidth: '50px', fontWeight: 600 }}>{a.year}</span>
            <div>
              <div style={{ fontFamily: fonts.heading, fontSize: '18px', fontWeight: 600, color: colors.ink }}>{a.title}</div>
              <div style={{ color: colors.muted, fontSize: '14px', fontStyle: 'italic' }}>{a.book}</div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Press */}
      <section style={{ padding: '60px 20px', background: `${colors.brown}08` }}>
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          <span style={{ fontSize: '12px', letterSpacing: '4px', textTransform: 'uppercase', color: colors.muted }}>Featured In</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '32px', marginTop: '28px' }}>
            {press.map((p, i) => <span key={i} style={{ fontFamily: fonts.heading, fontSize: '20px', fontStyle: 'italic', color: `${colors.brown}40` }}>{p}</span>)}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section style={{ padding: '100px 20px', maxWidth: 800, margin: '0 auto' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 600, color: colors.ink, fontStyle: 'italic' }}>Essays & Articles</h2>
        </motion.div>
        {articles.map((a, i) => (
          <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} whileHover={{ x: 5 }} style={{ padding: '28px 0', borderBottom: `1px solid ${colors.brown}15`, cursor: 'pointer' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '22px', fontWeight: 600, color: colors.ink }}>{a.title}</h3>
              <span style={{ color: colors.muted, fontSize: '13px', whiteSpace: 'nowrap', marginLeft: '16px' }}>{a.date}</span>
            </div>
            <p style={{ color: colors.muted, fontSize: '15px', lineHeight: 1.7, fontStyle: 'italic' }}>{a.excerpt}</p>
          </motion.div>
        ))}
      </section>

      {/* Events */}
      <section style={{ padding: '100px 20px', background: colors.burgundy }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 600, color: colors.parchment, fontStyle: 'italic' }}>Upcoming Events</h2>
          </motion.div>
          {events.map((e, i) => (
            <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 0', borderBottom: '1px solid rgba(244,237,222,0.15)' }}>
              <div>
                <h3 style={{ fontFamily: fonts.heading, fontSize: '20px', color: colors.parchment, marginBottom: '6px' }}>{e.title}</h3>
                <div style={{ display: 'flex', gap: '16px', color: `${colors.parchment}60`, fontSize: '13px' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><FiCalendar size={12} /> {e.date}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><FiMapPin size={12} /> {e.location}</span>
                </div>
              </div>
              <FiExternalLink size={16} style={{ color: colors.gold }} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section style={{ padding: '80px 20px', textAlign: 'center' }}>
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <FiFeather size={28} style={{ color: colors.gold, marginBottom: '16px' }} />
          <h2 style={{ fontFamily: fonts.heading, fontSize: '36px', fontWeight: 600, color: colors.ink, fontStyle: 'italic', marginBottom: '12px' }}>The Marginalia</h2>
          <p style={{ color: colors.muted, marginBottom: '28px', fontSize: '15px' }}>Monthly musings on writing, reading, and the literary life.</p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', maxWidth: '440px', margin: '0 auto' }}>
            <input type="email" placeholder="Your email" value={newsletterEmail} onChange={e => setNewsletterEmail(e.target.value)} style={{ flex: 1, padding: '14px', border: `1px solid ${colors.brown}20`, background: '#fff', fontFamily: fonts.body, fontSize: '14px' }} />
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ padding: '14px 28px', background: colors.burgundy, color: colors.parchment, fontFamily: fonts.body, fontSize: '14px', fontWeight: 600, border: 'none', cursor: 'pointer' }}>Subscribe</motion.button>
          </div>
        </motion.div>
      </section>

      {/* Contact */}
      <section style={{ padding: '100px 20px', background: '#fff' }}>
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontFamily: fonts.heading, fontSize: '42px', fontWeight: 600, color: colors.ink, fontStyle: 'italic' }}>Contact</h2>
          </motion.div>
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ padding: '14px', border: 'none', borderBottom: `1px solid ${colors.brown}20`, fontFamily: fonts.body, fontSize: '14px', background: 'transparent' }} />
            <input placeholder="Email" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ padding: '14px', border: 'none', borderBottom: `1px solid ${colors.brown}20`, fontFamily: fonts.body, fontSize: '14px', background: 'transparent' }} />
            <select value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} style={{ padding: '14px', border: 'none', borderBottom: `1px solid ${colors.brown}20`, fontFamily: fonts.body, fontSize: '14px', background: 'transparent' }}>
              <option value="">Subject</option>
              <option value="agent">Literary Agent</option>
              <option value="press">Press Inquiry</option>
              <option value="event">Event Request</option>
              <option value="reader">Reader Message</option>
            </select>
            <textarea placeholder="Your message" rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} style={{ padding: '14px', border: 'none', borderBottom: `1px solid ${colors.brown}20`, fontFamily: fonts.body, fontSize: '14px', background: 'transparent', resize: 'vertical' }} />
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ padding: '16px', background: colors.ink, color: colors.parchment, fontFamily: fonts.body, fontSize: '14px', fontWeight: 600, border: 'none', cursor: 'pointer', marginTop: '8px' }}>Send Message</motion.button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 20px', background: colors.ink, textAlign: 'center' }}>
        <div style={{ fontFamily: fonts.heading, fontSize: '28px', color: colors.parchment, fontStyle: 'italic', marginBottom: '12px' }}>Eleanor Hart</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '16px' }}>{[FiInstagram, FiTwitter].map((Icon, i) => <Icon key={i} size={16} style={{ color: `${colors.parchment}40`, cursor: 'pointer' }} />)}</div>
        <p style={{ color: `${colors.parchment}30`, fontSize: '12px' }}>© 2024 Eleanor Hart. All rights reserved.</p>
      </footer>
    </div>
  );
}
