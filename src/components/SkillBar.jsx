import { motion } from 'framer-motion'

export default function SkillBar({ skill, level, color = '#667eea', darkBg = false }) {
  return (
    <div style={{ marginBottom: '16px' }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: '8px',
      }}>
        <span style={{
          fontSize: '14px',
          fontWeight: 600,
          color: darkBg ? '#fff' : '#333',
        }}>
          {skill}
        </span>
        <span style={{
          fontSize: '13px',
          color: darkBg ? 'rgba(255,255,255,0.6)' : '#666',
        }}>
          {level}%
        </span>
      </div>
      <div style={{
        height: '8px',
        background: darkBg ? 'rgba(255,255,255,0.1)' : '#eee',
        borderRadius: '4px',
        overflow: 'hidden',
      }}>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut' }}
          style={{
            height: '100%',
            background: `linear-gradient(90deg, ${color}, ${color}bb)`,
            borderRadius: '4px',
          }}
        />
      </div>
    </div>
  )
}
