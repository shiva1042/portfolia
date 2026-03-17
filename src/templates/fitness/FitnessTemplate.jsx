import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiActivity, FiAward, FiCalendar, FiCheck, FiChevronRight,
  FiClock, FiHeart, FiInstagram, FiMail, FiMapPin, FiPhone,
  FiStar, FiTarget, FiTrendingUp, FiTwitter, FiUsers, FiYoutube,
  FiZap, FiArrowRight, FiDollarSign, FiGrid
} from 'react-icons/fi';

const colors = {
  dark: '#0a0a0a',
  darkAlt: '#111111',
  darkCard: '#1a1a1a',
  neon: '#00ff87',
  cyan: '#00b4d8',
  red: '#ff6b6b',
  white: '#ffffff',
  gray: '#888888',
  lightGray: '#cccccc',
};

const fonts = {
  heading: "'Oswald', sans-serif",
  body: "'Poppins', sans-serif",
};

const glowNeon = `0 0 10px ${colors.neon}, 0 0 30px ${colors.neon}44`;
const glowCyan = `0 0 10px ${colors.cyan}, 0 0 30px ${colors.cyan}44`;
const glowRed = `0 0 10px ${colors.red}, 0 0 30px ${colors.red}44`;

const sectionStyle = {
  padding: '100px 20px',
  maxWidth: 1200,
  margin: '0 auto',
};

const sectionTitle = {
  fontFamily: fonts.heading,
  fontSize: 'clamp(2rem, 5vw, 3.5rem)',
  textTransform: 'uppercase',
  color: colors.white,
  textAlign: 'center',
  marginBottom: 10,
  letterSpacing: 3,
};

const sectionSub = {
  fontFamily: fonts.body,
  fontSize: '1rem',
  color: colors.gray,
  textAlign: 'center',
  marginBottom: 60,
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

// ─── DATA ──────────────────────────────────────────────────────────
const services = [
  { icon: <FiTarget size={28} />, title: 'Personal Training', desc: 'Custom 1-on-1 programs tailored to your exact goals and body type.' },
  { icon: <FiUsers size={28} />, title: 'Group Classes', desc: 'High-energy group sessions that push you to your limits together.' },
  { icon: <FiGrid size={28} />, title: 'Online Coaching', desc: 'Remote training plans with weekly check-ins and form reviews.' },
  { icon: <FiHeart size={28} />, title: 'Nutrition Plans', desc: 'Macro-calculated meal plans for cutting, bulking, or maintenance.' },
  { icon: <FiAward size={28} />, title: 'Competition Prep', desc: 'Stage-ready physique coaching for bodybuilding and physique shows.' },
  { icon: <FiActivity size={28} />, title: 'Recovery', desc: 'Mobility work, deep stretching, and injury prevention protocols.' },
];

const transformations = [
  { name: 'Jake R.', before: '220 lbs', after: '175 lbs', weeks: 16, img: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=500&fit=crop' },
  { name: 'Sarah M.', before: '185 lbs', after: '140 lbs', weeks: 20, img: 'https://images.unsplash.com/photo-1550345332-09e3ac987658?w=400&h=500&fit=crop' },
  { name: 'David K.', before: '160 lbs', after: '190 lbs', weeks: 24, img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=500&fit=crop' },
];

const programs = [
  { title: 'SHRED', level: 'Intermediate', duration: '8 Weeks', price: 199, color: colors.neon, features: ['Custom meal plan', '5-day split', 'Weekly check-ins', 'Cardio protocols'] },
  { title: 'MASS BUILDER', level: 'Advanced', duration: '12 Weeks', price: 299, color: colors.cyan, features: ['Hypertrophy focus', '6-day PPL', 'Supplement guide', 'Progress tracking'] },
  { title: 'TOTAL TRANSFORM', level: 'All Levels', duration: '16 Weeks', price: 449, color: colors.red, features: ['Full coaching', 'Nutrition + Training', 'Daily support', '1-on-1 calls'] },
];

const schedule = [
  { time: '6:00 AM', mon: 'HIIT Blast', tue: 'Strength', wed: 'HIIT Blast', thu: 'Strength', fri: 'HIIT Blast', sat: 'Open Gym' },
  { time: '8:00 AM', mon: 'Yoga Flow', tue: 'Boxing', wed: 'Yoga Flow', thu: 'Boxing', fri: 'Yoga Flow', sat: 'Boxing' },
  { time: '12:00 PM', mon: 'Express Lift', tue: 'Core Burn', wed: 'Express Lift', thu: 'Core Burn', fri: 'Express Lift', sat: '-' },
  { time: '5:00 PM', mon: 'CrossTrain', tue: 'Legs & Glutes', wed: 'CrossTrain', thu: 'Upper Body', fri: 'CrossTrain', sat: '-' },
  { time: '7:00 PM', mon: 'Boxing', tue: 'Stretch & Recover', wed: 'Boxing', thu: 'Stretch & Recover', fri: 'Fight Night', sat: '-' },
];

const stats = [
  { label: 'Clients Transformed', value: '500+', icon: <FiUsers size={30} /> },
  { label: 'Years Experience', value: '15+', icon: <FiClock size={30} /> },
  { label: 'Certifications', value: '12', icon: <FiAward size={30} /> },
  { label: 'Success Rate', value: '98%', icon: <FiTrendingUp size={30} /> },
];

const testimonials = [
  { name: 'Mike T.', role: 'Lost 50 lbs in 6 months', text: 'Marcus changed my life. I went from barely climbing stairs to running a half marathon. His dedication is unmatched.', rating: 5, startWeight: '250 lbs' },
  { name: 'Lisa P.', role: 'Bikini Competitor', text: 'He took me from zero stage experience to placing top 3 in my first show. The attention to detail is incredible.', rating: 5, startWeight: '155 lbs' },
  { name: 'Tom W.', role: 'Corporate Executive', text: 'As a busy CEO, I needed efficient workouts. Marcus designed a program that fits my schedule and delivered jaw-dropping results.', rating: 5, startWeight: '210 lbs' },
];

const gallery = [
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&h=400&fit=crop',
  'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500&h=500&fit=crop',
  'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=400&fit=crop',
  'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=500&h=500&fit=crop',
];

const certifications = [
  'NASM Certified Personal Trainer',
  'ISSA Sports Nutrition Specialist',
  'ACE Group Fitness Instructor',
  'Precision Nutrition Level 2',
  'USA Weightlifting Coach',
  'CPR / AED Certified',
];

// ─── COMPONENT ─────────────────────────────────────────────────────
const FitnessTemplate = () => {
  const [hoveredService, setHoveredService] = useState(null);
  const [hoveredProgram, setHoveredProgram] = useState(null);
  const [selectedMembership, setSelectedMembership] = useState('monthly');
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', goal: '' });

  const handleFormChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div style={{ background: colors.dark, color: colors.white, fontFamily: fonts.body, overflowX: 'hidden' }}>
      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section
        style={{
          position: 'relative',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundImage: 'url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1400&h=800&fit=crop)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,10,10,0.7) 0%, rgba(10,10,10,0.9) 100%)' }} />
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 20px', maxWidth: 900 }}
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={{ fontFamily: fonts.body, fontSize: '1rem', letterSpacing: 6, color: colors.neon, marginBottom: 10, textTransform: 'uppercase' }}
          >
            Elite Personal Training
          </motion.p>
          <h1 style={{ fontFamily: fonts.heading, fontSize: 'clamp(3rem, 8vw, 6rem)', textTransform: 'uppercase', lineHeight: 1, margin: 0, letterSpacing: 4 }}>
            TRANSFORM<br />
            <span style={{ color: colors.neon, textShadow: glowNeon }}>YOUR BODY</span>
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            style={{ fontFamily: fonts.heading, fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', letterSpacing: 8, color: colors.lightGray, margin: '15px 0 30px', textTransform: 'uppercase' }}
          >
            MARCUS STEEL
          </motion.p>

          {/* Stats Overlay */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            style={{ display: 'flex', justifyContent: 'center', gap: 40, flexWrap: 'wrap', marginBottom: 40 }}
          >
            {[['15+', 'Years'], ['500+', 'Clients'], ['100%', 'Dedication']].map(([val, lbl]) => (
              <div key={lbl} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: fonts.heading, fontSize: '2.2rem', color: colors.neon, textShadow: glowNeon }}>{val}</div>
                <div style={{ fontFamily: fonts.body, fontSize: '0.85rem', color: colors.gray, textTransform: 'uppercase', letterSpacing: 2 }}>{lbl}</div>
              </div>
            ))}
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.05, boxShadow: glowNeon }}
            whileTap={{ scale: 0.97 }}
            style={{
              fontFamily: fonts.heading,
              fontSize: '1.1rem',
              textTransform: 'uppercase',
              letterSpacing: 3,
              padding: '16px 48px',
              background: colors.neon,
              color: colors.dark,
              border: 'none',
              cursor: 'pointer',
              fontWeight: 700,
            }}
          >
            Start Your Journey <FiArrowRight style={{ verticalAlign: 'middle', marginLeft: 8 }} />
          </motion.button>
        </motion.div>
      </section>

      {/* ─── ABOUT ────────────────────────────────────────────── */}
      <section style={{ ...sectionStyle, padding: '100px 20px' }}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.h2 variants={fadeUp} style={sectionTitle}>ABOUT <span style={{ color: colors.neon }}>MARCUS</span></motion.h2>
          <motion.p variants={fadeUp} style={sectionSub}>More than a trainer. A lifestyle architect.</motion.p>
          <div style={{ display: 'flex', gap: 60, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center' }}>
            <motion.div variants={fadeUp} style={{ flex: '0 0 auto' }}>
              <img
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=500&fit=crop"
                alt="Marcus Steel"
                style={{ width: '100%', maxWidth: 360, height: 'auto', objectFit: 'cover', border: `3px solid ${colors.neon}`, boxShadow: glowNeon }}
              />
            </motion.div>
            <motion.div variants={fadeUp} style={{ flex: 1, minWidth: 300 }}>
              <h3 style={{ fontFamily: fonts.heading, fontSize: '1.8rem', textTransform: 'uppercase', color: colors.white, marginBottom: 15 }}>
                BUILT THROUGH <span style={{ color: colors.neon }}>DISCIPLINE</span>
              </h3>
              <p style={{ color: colors.lightGray, lineHeight: 1.8, marginBottom: 20, fontSize: '0.95rem' }}>
                With over 15 years in the fitness industry, I have dedicated my life to transforming bodies and minds.
                From competitive bodybuilding stages to training Fortune 500 executives, my approach combines
                cutting-edge sports science with relentless mental conditioning. I do not believe in shortcuts. I
                believe in systems, consistency, and pushing past every limit you think you have.
              </p>
              <p style={{ color: colors.cyan, fontFamily: fonts.heading, fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: 2, marginBottom: 25 }}>
                "Your body can stand almost anything. It is your mind you have to convince."
              </p>
              <h4 style={{ fontFamily: fonts.heading, textTransform: 'uppercase', color: colors.white, marginBottom: 12, letterSpacing: 2 }}>Certifications</h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 8 }}>
                {certifications.map((cert) => (
                  <div key={cert} style={{ display: 'flex', alignItems: 'center', gap: 10, color: colors.lightGray, fontSize: '0.9rem' }}>
                    <FiCheck style={{ color: colors.neon, flexShrink: 0 }} /> {cert}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ─── SERVICES ─────────────────────────────────────────── */}
      <section style={{ background: colors.darkAlt, padding: '100px 20px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} style={sectionTitle}>WHAT I <span style={{ color: colors.cyan }}>OFFER</span></motion.h2>
            <motion.p variants={fadeUp} style={sectionSub}>Tailored services for every fitness level and goal.</motion.p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 25 }}>
              {services.map((svc, i) => (
                <motion.div
                  key={svc.title}
                  variants={fadeUp}
                  onMouseEnter={() => setHoveredService(i)}
                  onMouseLeave={() => setHoveredService(null)}
                  style={{
                    background: colors.darkCard,
                    padding: 35,
                    border: `1px solid ${hoveredService === i ? colors.neon : '#222'}`,
                    boxShadow: hoveredService === i ? glowNeon : 'none',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ color: hoveredService === i ? colors.neon : colors.cyan, marginBottom: 15, transition: 'color 0.3s' }}>{svc.icon}</div>
                  <h3 style={{ fontFamily: fonts.heading, textTransform: 'uppercase', fontSize: '1.3rem', letterSpacing: 2, marginBottom: 10 }}>{svc.title}</h3>
                  <p style={{ color: colors.gray, lineHeight: 1.7, fontSize: '0.9rem' }}>{svc.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── TRANSFORMATIONS ──────────────────────────────────── */}
      <section style={sectionStyle}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.h2 variants={fadeUp} style={sectionTitle}>CLIENT <span style={{ color: colors.red }}>TRANSFORMATIONS</span></motion.h2>
          <motion.p variants={fadeUp} style={sectionSub}>Real people. Real results. No excuses.</motion.p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 30 }}>
            {transformations.map((t) => (
              <motion.div
                key={t.name}
                variants={fadeUp}
                whileHover={{ y: -8 }}
                style={{
                  background: colors.darkCard,
                  overflow: 'hidden',
                  border: `1px solid #222`,
                }}
              >
                <div style={{ position: 'relative', overflow: 'hidden', height: 350 }}>
                  <img src={t.img} alt={t.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{
                    position: 'absolute', bottom: 0, left: 0, right: 0,
                    background: 'linear-gradient(transparent, rgba(10,10,10,0.95))',
                    padding: '60px 20px 20px',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end',
                  }}>
                    <div>
                      <div style={{ fontFamily: fonts.body, fontSize: '0.75rem', color: colors.gray, textTransform: 'uppercase', letterSpacing: 2 }}>Before</div>
                      <div style={{ fontFamily: fonts.heading, fontSize: '1.6rem', color: colors.red }}>{t.before}</div>
                    </div>
                    <FiChevronRight style={{ color: colors.neon, fontSize: 24 }} />
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontFamily: fonts.body, fontSize: '0.75rem', color: colors.gray, textTransform: 'uppercase', letterSpacing: 2 }}>After</div>
                      <div style={{ fontFamily: fonts.heading, fontSize: '1.6rem', color: colors.neon }}>{t.after}</div>
                    </div>
                  </div>
                </div>
                <div style={{ padding: '20px 25px' }}>
                  <div style={{ fontFamily: fonts.heading, textTransform: 'uppercase', fontSize: '1.1rem', letterSpacing: 2 }}>{t.name}</div>
                  <div style={{ color: colors.cyan, fontSize: '0.85rem', marginTop: 4 }}>{t.weeks} Week Program</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ─── PROGRAMS ─────────────────────────────────────────── */}
      <section style={{ background: colors.darkAlt, padding: '100px 20px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} style={sectionTitle}>TRAINING <span style={{ color: colors.neon }}>PROGRAMS</span></motion.h2>
            <motion.p variants={fadeUp} style={sectionSub}>Choose your path. Commit to the grind.</motion.p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 30 }}>
              {programs.map((prog, i) => (
                <motion.div
                  key={prog.title}
                  variants={fadeUp}
                  onMouseEnter={() => setHoveredProgram(i)}
                  onMouseLeave={() => setHoveredProgram(null)}
                  style={{
                    background: colors.darkCard,
                    padding: '40px 30px',
                    border: `2px solid ${hoveredProgram === i ? prog.color : '#222'}`,
                    boxShadow: hoveredProgram === i ? `0 0 20px ${prog.color}44` : 'none',
                    transition: 'all 0.3s ease',
                    textAlign: 'center',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, height: 4,
                    background: prog.color,
                    boxShadow: `0 0 10px ${prog.color}`,
                  }} />
                  <div style={{ fontFamily: fonts.body, fontSize: '0.75rem', color: prog.color, textTransform: 'uppercase', letterSpacing: 3, marginBottom: 8 }}>{prog.level}</div>
                  <h3 style={{ fontFamily: fonts.heading, fontSize: '2rem', textTransform: 'uppercase', letterSpacing: 3, marginBottom: 5 }}>{prog.title}</h3>
                  <div style={{ color: colors.gray, fontSize: '0.9rem', marginBottom: 20 }}>{prog.duration}</div>
                  <div style={{ fontFamily: fonts.heading, fontSize: '3rem', color: prog.color, margin: '20px 0' }}>
                    <span style={{ fontSize: '1.2rem', verticalAlign: 'super' }}>$</span>{prog.price}
                  </div>
                  <div style={{ marginBottom: 30 }}>
                    {prog.features.map((f) => (
                      <div key={f} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '8px 0', color: colors.lightGray, fontSize: '0.9rem' }}>
                        <FiCheck style={{ color: prog.color }} /> {f}
                      </div>
                    ))}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.03, boxShadow: `0 0 15px ${prog.color}66` }}
                    whileTap={{ scale: 0.97 }}
                    style={{
                      fontFamily: fonts.heading, textTransform: 'uppercase', letterSpacing: 3,
                      padding: '14px 40px', background: 'transparent', color: prog.color,
                      border: `2px solid ${prog.color}`, cursor: 'pointer', fontSize: '0.95rem', fontWeight: 600,
                    }}
                  >
                    ENROLL NOW
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── SCHEDULE ─────────────────────────────────────────── */}
      <section style={sectionStyle}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.h2 variants={fadeUp} style={sectionTitle}>WEEKLY <span style={{ color: colors.cyan }}>SCHEDULE</span></motion.h2>
          <motion.p variants={fadeUp} style={sectionSub}>Find a class that fits your week. No excuses.</motion.p>
          <motion.div variants={fadeUp} style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 700 }}>
              <thead>
                <tr>
                  {['Time', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                    <th key={d} style={{
                      fontFamily: fonts.heading, textTransform: 'uppercase', letterSpacing: 2,
                      padding: '15px 12px', borderBottom: `2px solid ${colors.neon}`, color: colors.neon,
                      textAlign: 'left', fontSize: '0.9rem',
                    }}>{d}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {schedule.map((row, ri) => (
                  <tr key={ri} style={{ background: ri % 2 === 0 ? 'transparent' : colors.darkAlt }}>
                    <td style={{ fontFamily: fonts.heading, color: colors.cyan, padding: '14px 12px', fontSize: '0.9rem', letterSpacing: 1 }}>{row.time}</td>
                    {['mon', 'tue', 'wed', 'thu', 'fri', 'sat'].map((day) => (
                      <td key={day} style={{
                        padding: '14px 12px', color: row[day] === '-' ? colors.gray : colors.lightGray,
                        fontSize: '0.85rem', fontFamily: fonts.body, borderLeft: `1px solid #222`,
                      }}>{row[day]}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </motion.div>
      </section>

      {/* ─── STATS ────────────────────────────────────────────── */}
      <section style={{ background: `linear-gradient(135deg, ${colors.darkAlt} 0%, ${colors.dark} 100%)`, padding: '80px 20px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 40, textAlign: 'center' }}
          >
            {stats.map((s) => (
              <motion.div key={s.label} variants={fadeUp}>
                <div style={{ color: colors.neon, marginBottom: 12 }}>{s.icon}</div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, type: 'spring' }}
                  style={{ fontFamily: fonts.heading, fontSize: 'clamp(2.5rem, 5vw, 3.5rem)', color: colors.white, textShadow: glowNeon }}
                >
                  {s.value}
                </motion.div>
                <div style={{ fontFamily: fonts.body, fontSize: '0.85rem', color: colors.gray, textTransform: 'uppercase', letterSpacing: 2, marginTop: 5 }}>{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─────────────────────────────────────── */}
      <section style={sectionStyle}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.h2 variants={fadeUp} style={sectionTitle}>SUCCESS <span style={{ color: colors.neon }}>STORIES</span></motion.h2>
          <motion.p variants={fadeUp} style={sectionSub}>Hear it from those who put in the work.</motion.p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 30 }}>
            {testimonials.map((t) => (
              <motion.div
                key={t.name}
                variants={fadeUp}
                whileHover={{ y: -5, borderColor: colors.neon }}
                style={{
                  background: colors.darkCard, padding: 35,
                  border: `1px solid #222`, transition: 'all 0.3s',
                }}
              >
                <div style={{ display: 'flex', gap: 4, marginBottom: 15 }}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <FiStar key={i} style={{ color: colors.neon, fill: colors.neon }} size={16} />
                  ))}
                </div>
                <p style={{ color: colors.lightGray, lineHeight: 1.8, fontSize: '0.95rem', marginBottom: 20, fontStyle: 'italic' }}>
                  &ldquo;{t.text}&rdquo;
                </p>
                <div style={{ borderTop: `1px solid #333`, paddingTop: 15, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontFamily: fonts.heading, textTransform: 'uppercase', letterSpacing: 2, fontSize: '1rem' }}>{t.name}</div>
                    <div style={{ color: colors.cyan, fontSize: '0.8rem', marginTop: 3 }}>{t.role}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ color: colors.gray, fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: 1 }}>Started at</div>
                    <div style={{ fontFamily: fonts.heading, color: colors.red, fontSize: '1rem' }}>{t.startWeight}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ─── GALLERY ──────────────────────────────────────────── */}
      <section style={{ background: colors.darkAlt, padding: '100px 20px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} style={sectionTitle}>TRAINING <span style={{ color: colors.cyan }}>GALLERY</span></motion.h2>
            <motion.p variants={fadeUp} style={sectionSub}>Action shots from the grind.</motion.p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 15 }}>
              {gallery.map((src, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  whileHover={{ scale: 1.03 }}
                  style={{ overflow: 'hidden', position: 'relative', cursor: 'pointer' }}
                >
                  <img src={src} alt={`Training ${i + 1}`} style={{ width: '100%', height: 280, objectFit: 'cover', display: 'block' }} />
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    style={{
                      position: 'absolute', inset: 0,
                      background: `${colors.neon}22`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      transition: 'opacity 0.3s',
                    }}
                  >
                    <FiZap size={32} style={{ color: colors.neon }} />
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── CONTACT / JOIN ───────────────────────────────────── */}
      <section style={sectionStyle}>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.h2 variants={fadeUp} style={sectionTitle}>JOIN THE <span style={{ color: colors.red }}>MOVEMENT</span></motion.h2>
          <motion.p variants={fadeUp} style={sectionSub}>Stop wishing. Start doing. Your transformation starts now.</motion.p>

          {/* Membership Toggle */}
          <motion.div variants={fadeUp} style={{ display: 'flex', justifyContent: 'center', gap: 0, marginBottom: 40 }}>
            {['monthly', 'annual'].map((opt) => (
              <button
                key={opt}
                onClick={() => setSelectedMembership(opt)}
                style={{
                  fontFamily: fonts.heading, textTransform: 'uppercase', letterSpacing: 3, padding: '12px 30px',
                  background: selectedMembership === opt ? colors.neon : 'transparent',
                  color: selectedMembership === opt ? colors.dark : colors.gray,
                  border: `2px solid ${colors.neon}`, cursor: 'pointer', fontSize: '0.9rem', fontWeight: 700,
                }}
              >
                {opt}
              </button>
            ))}
          </motion.div>

          <div style={{ display: 'flex', gap: 40, flexWrap: 'wrap', justifyContent: 'center', alignItems: 'flex-start' }}>
            {/* Membership Cards */}
            <motion.div variants={fadeUp} style={{ flex: 1, minWidth: 300, maxWidth: 450 }}>
              <div style={{ background: colors.darkCard, border: `1px solid #222`, padding: '35px 30px', marginBottom: 20 }}>
                <h3 style={{ fontFamily: fonts.heading, textTransform: 'uppercase', letterSpacing: 2, marginBottom: 6 }}>BASIC ACCESS</h3>
                <div style={{ fontFamily: fonts.heading, fontSize: '2.5rem', color: colors.neon }}>
                  ${selectedMembership === 'monthly' ? '49' : '39'}<span style={{ fontSize: '1rem', color: colors.gray }}>/mo</span>
                </div>
                <ul style={{ listStyle: 'none', padding: 0, marginTop: 15 }}>
                  {['Gym floor access', 'Locker room', '2 group classes/week', 'App access'].map((f) => (
                    <li key={f} style={{ padding: '6px 0', color: colors.lightGray, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: 10 }}>
                      <FiCheck style={{ color: colors.neon }} /> {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div style={{ background: colors.darkCard, border: `2px solid ${colors.neon}`, boxShadow: glowNeon, padding: '35px 30px' }}>
                <div style={{ fontFamily: fonts.body, fontSize: '0.7rem', color: colors.neon, textTransform: 'uppercase', letterSpacing: 3, marginBottom: 8 }}>Most Popular</div>
                <h3 style={{ fontFamily: fonts.heading, textTransform: 'uppercase', letterSpacing: 2, marginBottom: 6 }}>ELITE MEMBERSHIP</h3>
                <div style={{ fontFamily: fonts.heading, fontSize: '2.5rem', color: colors.neon }}>
                  ${selectedMembership === 'monthly' ? '129' : '99'}<span style={{ fontSize: '1rem', color: colors.gray }}>/mo</span>
                </div>
                <ul style={{ listStyle: 'none', padding: 0, marginTop: 15 }}>
                  {['Everything in Basic', 'Unlimited group classes', '2 PT sessions/month', 'Nutrition consult', 'InBody scans', 'Priority booking'].map((f) => (
                    <li key={f} style={{ padding: '6px 0', color: colors.lightGray, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: 10 }}>
                      <FiCheck style={{ color: colors.neon }} /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div variants={fadeUp} style={{ flex: 1, minWidth: 300, maxWidth: 500 }}>
              <div style={{ background: colors.darkCard, padding: '40px 35px', border: `1px solid #222` }}>
                <h3 style={{ fontFamily: fonts.heading, textTransform: 'uppercase', letterSpacing: 2, marginBottom: 25, fontSize: '1.5rem' }}>
                  GET <span style={{ color: colors.neon }}>STARTED</span>
                </h3>
                <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                  {[
                    { name: 'name', placeholder: 'YOUR NAME', type: 'text' },
                    { name: 'email', placeholder: 'EMAIL ADDRESS', type: 'email' },
                    { name: 'phone', placeholder: 'PHONE NUMBER', type: 'tel' },
                  ].map((field) => (
                    <input
                      key={field.name}
                      name={field.name}
                      type={field.type}
                      placeholder={field.placeholder}
                      value={formData[field.name]}
                      onChange={handleFormChange}
                      style={{
                        fontFamily: fonts.body, padding: '14px 16px', background: '#111', border: `1px solid #333`,
                        color: colors.white, fontSize: '0.9rem', outline: 'none', letterSpacing: 1,
                      }}
                    />
                  ))}
                  <select
                    name="goal"
                    value={formData.goal}
                    onChange={handleFormChange}
                    style={{
                      fontFamily: fonts.body, padding: '14px 16px', background: '#111', border: `1px solid #333`,
                      color: formData.goal ? colors.white : colors.gray, fontSize: '0.9rem', outline: 'none', letterSpacing: 1,
                    }}
                  >
                    <option value="" disabled>SELECT YOUR GOAL</option>
                    <option value="lose-fat">Lose Fat</option>
                    <option value="build-muscle">Build Muscle</option>
                    <option value="competition">Competition Prep</option>
                    <option value="general">General Fitness</option>
                    <option value="rehab">Injury Recovery</option>
                  </select>
                  <motion.button
                    whileHover={{ scale: 1.02, boxShadow: glowNeon }}
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    style={{
                      fontFamily: fonts.heading, textTransform: 'uppercase', letterSpacing: 3,
                      padding: '16px', background: colors.neon, color: colors.dark,
                      border: 'none', cursor: 'pointer', fontSize: '1.1rem', fontWeight: 700, marginTop: 8,
                    }}
                  >
                    CLAIM YOUR SPOT <FiZap style={{ verticalAlign: 'middle', marginLeft: 8 }} />
                  </motion.button>
                </form>
                <div style={{ display: 'flex', gap: 25, marginTop: 30, justifyContent: 'center' }}>
                  {[
                    { icon: <FiPhone size={16} />, text: '(555) 123-4567' },
                    { icon: <FiMail size={16} />, text: 'marcus@steelfit.com' },
                  ].map((c, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, color: colors.gray, fontSize: '0.85rem' }}>
                      <span style={{ color: colors.neon }}>{c.icon}</span> {c.text}
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 15, marginTop: 20, justifyContent: 'center' }}>
                  {[FiInstagram, FiYoutube, FiTwitter].map((Icon, i) => (
                    <motion.a
                      key={i}
                      whileHover={{ color: colors.neon, scale: 1.2 }}
                      style={{ color: colors.gray, cursor: 'pointer' }}
                    >
                      <Icon size={20} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ─── FOOTER ───────────────────────────────────────────── */}
      <footer style={{
        background: colors.darkAlt, padding: '40px 20px', textAlign: 'center',
        borderTop: `1px solid #222`,
      }}>
        <div style={{ fontFamily: fonts.heading, fontSize: '1.5rem', textTransform: 'uppercase', letterSpacing: 4, marginBottom: 10 }}>
          MARCUS <span style={{ color: colors.neon }}>STEEL</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, alignItems: 'center', color: colors.gray, fontSize: '0.85rem', marginBottom: 10 }}>
          <FiMapPin size={14} style={{ color: colors.neon }} /> 742 Iron Avenue, Los Angeles, CA 90001
        </div>
        <p style={{ color: colors.gray, fontSize: '0.8rem' }}>
          &copy; {new Date().getFullYear()} Marcus Steel Fitness. All rights reserved. Built with sweat and discipline.
        </p>
      </footer>
    </div>
  );
};

export default FitnessTemplate;
