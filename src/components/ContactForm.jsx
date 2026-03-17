import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiSend, FiCheck } from 'react-icons/fi'

export default function ContactForm({ accentColor = '#667eea', darkBg = false }) {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  const inputStyle = {
    width: '100%',
    padding: '14px 18px',
    borderRadius: '12px',
    border: `2px solid ${darkBg ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)'}`,
    background: darkBg ? 'rgba(255,255,255,0.05)' : '#fff',
    color: darkBg ? '#fff' : '#333',
    fontSize: '15px',
    transition: 'all 0.3s ease',
    boxSizing: 'border-box',
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '500px', width: '100%' }}
    >
      <input
        type="text"
        placeholder="Your Name"
        required
        value={formData.name}
        onChange={e => setFormData({ ...formData, name: e.target.value })}
        style={inputStyle}
        onFocus={e => e.target.style.borderColor = accentColor}
        onBlur={e => e.target.style.borderColor = darkBg ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)'}
      />
      <input
        type="email"
        placeholder="Your Email"
        required
        value={formData.email}
        onChange={e => setFormData({ ...formData, email: e.target.value })}
        style={inputStyle}
        onFocus={e => e.target.style.borderColor = accentColor}
        onBlur={e => e.target.style.borderColor = darkBg ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)'}
      />
      <textarea
        placeholder="Your Message"
        required
        rows={5}
        value={formData.message}
        onChange={e => setFormData({ ...formData, message: e.target.value })}
        style={{ ...inputStyle, resize: 'vertical' }}
        onFocus={e => e.target.style.borderColor = accentColor}
        onBlur={e => e.target.style.borderColor = darkBg ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)'}
      />
      <motion.button
        type="submit"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        style={{
          padding: '14px 28px',
          borderRadius: '12px',
          background: submitted ? '#22c55e' : accentColor,
          color: '#fff',
          fontWeight: 600,
          fontSize: '16px',
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          cursor: 'pointer',
          transition: 'background 0.3s ease',
        }}
      >
        {submitted ? <><FiCheck /> Sent!</> : <><FiSend /> Send Message</>}
      </motion.button>
    </motion.form>
  )
}
