import { motion } from 'framer-motion'

export default function Timeline({ items, accentColor = '#667eea', darkBg = false }) {
  return (
    <div style={{ position: 'relative', padding: '20px 0' }}>
      {/* Center line */}
      <div style={{
        position: 'absolute',
        left: '50%',
        top: 0,
        bottom: 0,
        width: '3px',
        background: `linear-gradient(to bottom, transparent, ${accentColor}, transparent)`,
        transform: 'translateX(-50%)',
      }} />

      {items.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15 }}
          style={{
            display: 'flex',
            justifyContent: i % 2 === 0 ? 'flex-end' : 'flex-start',
            paddingRight: i % 2 === 0 ? 'calc(50% + 30px)' : '0',
            paddingLeft: i % 2 !== 0 ? 'calc(50% + 30px)' : '0',
            marginBottom: '40px',
            position: 'relative',
          }}
        >
          {/* Dot */}
          <div style={{
            position: 'absolute',
            left: '50%',
            top: '20px',
            transform: 'translateX(-50%)',
            width: '16px',
            height: '16px',
            borderRadius: '50%',
            background: accentColor,
            border: `3px solid ${darkBg ? '#1a1a2e' : '#fff'}`,
            boxShadow: `0 0 0 4px ${accentColor}33`,
            zIndex: 1,
          }} />

          <div style={{
            background: darkBg ? 'rgba(255,255,255,0.05)' : '#fff',
            padding: '24px',
            borderRadius: '16px',
            boxShadow: darkBg ? '0 4px 20px rgba(0,0,0,0.3)' : '0 4px 20px rgba(0,0,0,0.08)',
            maxWidth: '400px',
            width: '100%',
          }}>
            <span style={{
              fontSize: '13px',
              color: accentColor,
              fontWeight: 600,
              marginBottom: '8px',
              display: 'block',
            }}>
              {item.date}
            </span>
            <h4 style={{
              fontSize: '18px',
              fontWeight: 700,
              marginBottom: '8px',
              color: darkBg ? '#fff' : '#1a1a2e',
            }}>
              {item.title}
            </h4>
            <p style={{
              fontSize: '14px',
              color: darkBg ? 'rgba(255,255,255,0.6)' : '#666',
              lineHeight: 1.6,
            }}>
              {item.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
