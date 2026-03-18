import React from 'react';
import { motion } from 'framer-motion';
import { FiPhone, FiMail, FiMapPin, FiClock, FiBook, FiUsers, FiCalendar, FiSend, FiBookOpen } from 'react-icons/fi';

const colors = { green: '#1B4332', amber: '#D4A843', parchment: '#F4EDDE', burgundy: '#722F37' };
const fonts = { heading: "'Cormorant Garamond', serif", body: "'Lora', serif" };
const fade = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } };
const stagger = { visible: { transition: { staggerChildren: 0.12 } } };

const Section = ({ children, bg, style }) => (
  <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={stagger}
    style={{ padding: '80px 20px', background: bg || colors.parchment, ...style }}>
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>{children}</div>
  </motion.section>
);

const Heading = ({ children, color }) => (
  <motion.h2 variants={fade} style={{ fontFamily: fonts.heading, fontSize: '2.4rem', color: color || colors.green, textAlign: 'center', marginBottom: 40 }}>
    {children}
  </motion.h2>
);

const staffPicks = [
  { title: 'The Midnight Library', author: 'Matt Haig', gradient: 'linear-gradient(135deg,#1B4332,#2d6b4f)' },
  { title: 'Piranesi', author: 'Susanna Clarke', gradient: 'linear-gradient(135deg,#722F37,#a34d58)' },
  { title: 'Klara and the Sun', author: 'Kazuo Ishiguro', gradient: 'linear-gradient(135deg,#D4A843,#e8c87a)' },
  { title: 'Cloud Cuckoo Land', author: 'Anthony Doerr', gradient: 'linear-gradient(135deg,#1B4332,#722F37)' },
  { title: 'The Lincoln Highway', author: 'Amor Towles', gradient: 'linear-gradient(135deg,#D4A843,#1B4332)' },
  { title: 'Lessons in Chemistry', author: 'Bonnie Garmus', gradient: 'linear-gradient(135deg,#722F37,#D4A843)' },
];

const bookClubs = [
  { name: 'First Pages', desc: 'Contemporary fiction — meets the first Tuesday of each month at 7 PM.', members: 24 },
  { name: 'Between the Lines', desc: 'Literary classics and modern retellings — every third Saturday at 2 PM.', members: 18 },
  { name: 'Young Readers Circle', desc: 'Ages 12-17, YA fiction and graphic novels — second Friday at 4 PM.', members: 15 },
];

const events = [
  { title: 'Author Signing: Elena Marks', date: 'March 28, 2026', desc: 'Meet the bestselling author of "Winter Lanterns" and get your copy signed.' },
  { title: 'Poetry Reading Night', date: 'April 5, 2026', desc: 'Local poets share original work. Open mic slots available — sign up in store.' },
  { title: 'Children\'s Story Hour', date: 'Every Saturday, 10 AM', desc: 'Interactive storytelling for ages 3-8 with crafts and treats.' },
];

const categories = ['Literary Fiction', 'Mystery & Thriller', 'Science Fiction', 'Poetry', 'History & Biography', 'Children\'s Books', 'Graphic Novels', 'Local Authors'];

const BookshopTemplate = () => (
  <div style={{ fontFamily: fonts.body, color: colors.green, background: colors.parchment }}>
    {/* Hero */}
    <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}
      style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column',
        background: `linear-gradient(135deg, ${colors.green}, #2d5040)`, textAlign: 'center', padding: 20, color: colors.parchment }}>
      <motion.p initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3, type: 'spring' }} style={{ fontSize: '4rem', marginBottom: 10 }}>📚</motion.p>
      <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(2.5rem,6vw,4rem)', color: colors.parchment, margin: '0 0 12px' }}>The Reading Nook</h1>
      <p style={{ fontSize: '1.1rem', color: colors.amber, letterSpacing: 3, textTransform: 'uppercase' }}>Independent Books Since 1985</p>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
        style={{ marginTop: 28, maxWidth: 520, lineHeight: 1.8, color: '#c8d6c0' }}>
        A neighborhood haven for book lovers. Curated shelves, community events, and the lingering scent of well-loved pages.
      </motion.p>
    </motion.section>

    {/* About */}
    <Section bg={colors.parchment}>
      <Heading>Our Story</Heading>
      <motion.p variants={fade} style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto', lineHeight: 1.9, fontSize: '1.05rem' }}>
        For four decades, The Reading Nook has been a cornerstone of our literary community. Founded by Margaret & Harold Finch in 1985, we have grown from a tiny storefront to a beloved three-story book sanctuary. Every shelf is hand-curated by our passionate staff, and every visitor is treated like family.
      </motion.p>
    </Section>

    {/* Staff Picks */}
    <Section bg="#fff">
      <Heading>Staff Picks</Heading>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 20 }}>
        {staffPicks.map(b => (
          <motion.div key={b.title} variants={fade} whileHover={{ y: -6 }} style={{ textAlign: 'center', cursor: 'pointer' }}>
            <div style={{ background: b.gradient, borderRadius: 8, height: 220, marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
              <FiBookOpen style={{ fontSize: '2.5rem', color: colors.parchment, opacity: 0.5 }} />
            </div>
            <h4 style={{ fontFamily: fonts.heading, fontSize: '1.1rem', color: colors.green, marginBottom: 4 }}>{b.title}</h4>
            <p style={{ fontSize: '0.9rem', color: colors.burgundy }}>{b.author}</p>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* Book Clubs */}
    <Section bg={colors.parchment}>
      <Heading>Book Clubs</Heading>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 24 }}>
        {bookClubs.map(c => (
          <motion.div key={c.name} variants={fade} whileHover={{ y: -4 }}
            style={{ background: '#fff', borderRadius: 12, padding: 28, borderTop: `4px solid ${colors.amber}` }}>
            <h3 style={{ fontFamily: fonts.heading, fontSize: '1.4rem', color: colors.green, marginBottom: 8 }}>{c.name}</h3>
            <p style={{ lineHeight: 1.8, fontSize: '0.95rem', marginBottom: 12 }}>{c.desc}</p>
            <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: colors.burgundy, fontSize: '0.9rem' }}>
              <FiUsers /> {c.members} members
            </span>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* Events */}
    <Section bg="#fff">
      <Heading>Upcoming Events</Heading>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 700, margin: '0 auto' }}>
        {events.map(e => (
          <motion.div key={e.title} variants={fade} style={{ display: 'flex', gap: 20, background: colors.parchment, borderRadius: 12, padding: 24, alignItems: 'flex-start' }}>
            <FiCalendar style={{ fontSize: '1.8rem', color: colors.amber, flexShrink: 0, marginTop: 4 }} />
            <div>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '1.2rem', color: colors.green, marginBottom: 4 }}>{e.title}</h3>
              <p style={{ color: colors.burgundy, fontSize: '0.9rem', marginBottom: 8 }}>{e.date}</p>
              <p style={{ lineHeight: 1.7, fontSize: '0.95rem' }}>{e.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>

    {/* Categories */}
    <Section bg={`linear-gradient(135deg, ${colors.green}, #2d5040)`}>
      <Heading color={colors.amber}>Browse by Category</Heading>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 14 }}>
        {categories.map(c => (
          <motion.div key={c} variants={fade} whileHover={{ scale: 1.04 }}
            style={{ background: '#ffffff15', borderRadius: 10, padding: '18px 20px', textAlign: 'center', color: colors.parchment, fontFamily: fonts.heading, fontSize: '1.1rem', cursor: 'pointer', border: `1px solid ${colors.amber}33` }}>
            <FiBook style={{ marginRight: 8, color: colors.amber }} />{c}
          </motion.div>
        ))}
      </div>
    </Section>

    {/* Newsletter */}
    <Section bg={colors.parchment}>
      <Heading>Newsletter</Heading>
      <motion.div variants={fade} style={{ textAlign: 'center', maxWidth: 500, margin: '0 auto' }}>
        <p style={{ lineHeight: 1.8, marginBottom: 24 }}>
          Get weekly staff picks, event announcements, and exclusive discounts delivered to your inbox. Join 2,000+ fellow readers.
        </p>
        <form onSubmit={e => e.preventDefault()} style={{ display: 'flex', gap: 12 }}>
          <input placeholder="Your email address" style={{ flex: 1, padding: 14, borderRadius: 8, border: `1px solid ${colors.green}44`, fontFamily: fonts.body, fontSize: '1rem', outline: 'none' }} />
          <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            style={{ padding: '14px 24px', background: colors.amber, color: colors.green, border: 'none', borderRadius: 8, fontFamily: fonts.heading, fontSize: '1.05rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }}>
            <FiSend /> Subscribe
          </motion.button>
        </form>
      </motion.div>
    </Section>

    {/* Hours & Contact */}
    <Section bg="#fff">
      <Heading>Visit Us</Heading>
      <motion.div variants={fade} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))', gap: 32, textAlign: 'center' }}>
        <div>
          <FiClock style={{ fontSize: '2rem', color: colors.amber, marginBottom: 12 }} />
          <h3 style={{ fontFamily: fonts.heading, fontSize: '1.3rem', marginBottom: 12 }}>Hours</h3>
          <p style={{ lineHeight: 2 }}>Monday – Saturday: 9 AM – 9 PM<br />Sunday: 10 AM – 6 PM<br />Holidays: 11 AM – 4 PM</p>
        </div>
        <div>
          <FiMapPin style={{ fontSize: '2rem', color: colors.amber, marginBottom: 12 }} />
          <h3 style={{ fontFamily: fonts.heading, fontSize: '1.3rem', marginBottom: 12 }}>Location</h3>
          <p style={{ lineHeight: 2 }}>87 Chestnut Street<br />Maplewood, MA 02148<br />Corner of Chestnut & Elm</p>
        </div>
        <div>
          <FiPhone style={{ fontSize: '2rem', color: colors.amber, marginBottom: 12 }} />
          <h3 style={{ fontFamily: fonts.heading, fontSize: '1.3rem', marginBottom: 12 }}>Contact</h3>
          <p style={{ lineHeight: 2 }}>(555) 876-5432<br />hello@thereadingnook.com<br />@thereadingnook</p>
        </div>
      </motion.div>
    </Section>

    {/* Footer */}
    <footer style={{ background: colors.green, color: colors.parchment, padding: '50px 20px', textAlign: 'center' }}>
      <h3 style={{ fontFamily: fonts.heading, fontSize: '1.6rem', marginBottom: 8 }}>The Reading Nook</h3>
      <p style={{ color: colors.amber, marginBottom: 20, fontSize: '0.95rem' }}>Independent Books Since 1985</p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 24, marginBottom: 20, flexWrap: 'wrap', fontSize: '0.9rem' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><FiMapPin /> 87 Chestnut St, Maplewood</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><FiMail /> hello@thereadingnook.com</span>
      </div>
      <p style={{ fontSize: '0.85rem', opacity: 0.6 }}>© 2026 The Reading Nook. Every book finds its reader.</p>
    </footer>
  </div>
);

export default BookshopTemplate;
