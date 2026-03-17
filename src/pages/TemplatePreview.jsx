import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowLeft, FiExternalLink } from 'react-icons/fi'
import { templates } from '../data/templates'
import { useTheme } from '../context/ThemeContext'

// Template imports
import CareerTemplate from '../templates/career/CareerTemplate'
import MarriageTemplate from '../templates/marriage/MarriageTemplate'
import FamilyTemplate from '../templates/family/FamilyTemplate'
import PhotographyTemplate from '../templates/photography/PhotographyTemplate'
import TravelTemplate from '../templates/travel/TravelTemplate'
import StudentTemplate from '../templates/student/StudentTemplate'
import FreelancerTemplate from '../templates/freelancer/FreelancerTemplate'
import BusinessTemplate from '../templates/business/BusinessTemplate'
import CreativeTemplate from '../templates/creative/CreativeTemplate'
import FitnessTemplate from '../templates/fitness/FitnessTemplate'

const templateComponents = {
  career: CareerTemplate,
  marriage: MarriageTemplate,
  family: FamilyTemplate,
  photography: PhotographyTemplate,
  travel: TravelTemplate,
  student: StudentTemplate,
  freelancer: FreelancerTemplate,
  business: BusinessTemplate,
  creative: CreativeTemplate,
  fitness: FitnessTemplate,
}

export default function TemplatePreview() {
  const { id } = useParams()
  const { darkMode } = useTheme()
  const template = templates.find(t => t.id === id)
  const TemplateComponent = templateComponents[id]

  if (!template || !TemplateComponent) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: darkMode ? '#0a0a15' : '#fff',
        color: darkMode ? '#fff' : '#1a1a2e',
        padding: '20px',
        textAlign: 'center',
      }}>
        <h2 style={{ fontSize: '48px', marginBottom: '16px' }}>404</h2>
        <p style={{ marginBottom: '24px', color: darkMode ? 'rgba(255,255,255,0.6)' : '#666' }}>
          Template not found
        </p>
        <Link to="/" style={{
          padding: '12px 28px',
          borderRadius: '12px',
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          color: '#fff',
          fontWeight: 600,
        }}>
          Back to Home
        </Link>
      </div>
    )
  }

  return (
    <div>
      {/* Top bar */}
      <motion.div
        initial={{ y: -60 }}
        animate={{ y: 0 }}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 10000,
          background: 'rgba(0,0,0,0.9)',
          backdropFilter: 'blur(20px)',
          padding: '12px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        <Link to="/" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          color: '#fff',
          fontSize: '14px',
          fontWeight: 500,
          padding: '8px 16px',
          borderRadius: '8px',
          background: 'rgba(255,255,255,0.1)',
          transition: 'background 0.3s',
        }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
        onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
        >
          <FiArrowLeft /> Back to Templates
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{
            color: 'rgba(255,255,255,0.6)',
            fontSize: '13px',
          }}>
            Previewing:
          </span>
          <span style={{
            color: '#fff',
            fontWeight: 700,
            fontSize: '15px',
            fontFamily: "'Montserrat', sans-serif",
          }}>
            {template.name}
          </span>
          <span style={{
            padding: '4px 12px',
            borderRadius: '20px',
            background: template.accent,
            color: '#fff',
            fontSize: '11px',
            fontWeight: 600,
          }}>
            {template.category}
          </span>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              padding: '8px 20px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              color: '#fff',
              fontWeight: 600,
              fontSize: '13px',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <FiExternalLink size={14} /> Use Template
          </motion.button>
        </div>
      </motion.div>

      {/* Template Content */}
      <div style={{ paddingTop: '56px' }}>
        <TemplateComponent />
      </div>
    </div>
  )
}
