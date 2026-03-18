import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiEye, FiEdit3 } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'

export default function TemplateCard({ template, index }) {
  const { darkMode } = useTheme()

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      style={{
        borderRadius: '20px',
        overflow: 'hidden',
        background: darkMode ? '#1e1e30' : '#fff',
        boxShadow: darkMode
          ? '0 10px 40px rgba(0,0,0,0.3)'
          : '0 10px 40px rgba(0,0,0,0.08)',
        transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        cursor: 'pointer',
      }}
      whileHover={{ y: -10, boxShadow: '0 20px 60px rgba(102,126,234,0.3)' }}
    >
      <div style={{ position: 'relative', overflow: 'hidden', height: '220px' }}>
        <img
          src={template.preview}
          alt={template.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.6s ease',
          }}
          onMouseEnter={e => e.target.style.transform = 'scale(1.1)'}
          onMouseLeave={e => e.target.style.transform = 'scale(1)'}
        />
        <div style={{
          position: 'absolute',
          top: '12px',
          right: '12px',
          background: template.accent,
          color: '#fff',
          padding: '4px 12px',
          borderRadius: '20px',
          fontSize: '12px',
          fontWeight: 600,
        }}>
          {template.category}
        </div>
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)',
        }} />
      </div>

      <div style={{ padding: '24px' }}>
        <h3 style={{
          fontSize: '20px',
          fontWeight: 700,
          marginBottom: '8px',
          color: darkMode ? '#fff' : '#1a1a2e',
          fontFamily: "'Montserrat', sans-serif",
        }}>
          {template.name}
        </h3>
        <p style={{
          fontSize: '13px',
          color: darkMode ? 'rgba(255,255,255,0.5)' : '#666',
          lineHeight: 1.6,
          marginBottom: '16px',
        }}>
          {template.description}
        </p>
        <div style={{ display: 'flex', gap: '6px', marginBottom: '16px', flexWrap: 'wrap' }}>
          {template.tags.map(tag => (
            <span key={tag} style={{
              fontSize: '11px',
              padding: '3px 10px',
              borderRadius: '12px',
              background: darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)',
              color: darkMode ? 'rgba(255,255,255,0.6)' : '#666',
              fontWeight: 500,
            }}>
              #{tag}
            </span>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Link to={`/template/${template.id}`}
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              padding: '12px 16px',
              borderRadius: '12px',
              background: darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)',
              color: darkMode ? 'rgba(255,255,255,0.8)' : '#555',
              fontWeight: 600,
              fontSize: '13px',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = darkMode ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)'
            }}>
            <FiEye size={14} /> Preview
          </Link>
          <Link to={`/template/${template.id}/edit`}
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              padding: '12px 16px',
              borderRadius: '12px',
              background: `linear-gradient(135deg, ${template.accent}, ${template.accent}dd)`,
              color: '#fff',
              fontWeight: 600,
              fontSize: '13px',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.style.boxShadow = `0 8px 25px ${template.accent}44`
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = 'none'
            }}>
            <FiEdit3 size={14} /> Use & Edit
          </Link>
        </div>
      </div>
    </motion.div>
  )
}
