import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiUser, FiMail, FiPhone, FiMapPin, FiFileText, FiBriefcase, FiStar, FiImage, FiTrash2, FiPlus, FiChevronDown, FiChevronUp, FiSave, FiRefreshCw, FiX, FiUpload, FiCamera, FiLink, FiCheck } from 'react-icons/fi'

const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  borderRadius: '8px',
  border: '1px solid rgba(255,255,255,0.12)',
  background: 'rgba(255,255,255,0.06)',
  color: '#fff',
  fontSize: '13px',
  fontFamily: "'Poppins', sans-serif",
  boxSizing: 'border-box',
  outline: 'none',
  transition: 'border-color 0.2s',
}

function FormSection({ title, icon, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div style={{ marginBottom: '6px', borderRadius: '10px', background: 'rgba(255,255,255,0.03)', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.05)' }}>
      <button onClick={() => setOpen(!open)} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', background: 'transparent', border: 'none', color: '#fff', cursor: 'pointer', fontFamily: "'Poppins', sans-serif", fontSize: '12px', fontWeight: 600 }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: open ? '#667eea' : '#fff' }}>{icon} {title}</span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}><FiChevronDown size={14} style={{ color: 'rgba(255,255,255,0.4)' }} /></motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} style={{ overflow: 'hidden' }}>
            <div style={{ padding: '0 14px 14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function FieldLabel({ children }) {
  return <label style={{ fontSize: '10px', color: 'rgba(255,255,255,0.45)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.8px', marginTop: '2px' }}>{children}</label>
}

function PhotoUploader({ photos, onAddPhoto, onRemovePhoto }) {
  const fileInputRef = useRef(null)
  const [dragOver, setDragOver] = useState(false)

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files)
    files.forEach(file => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader()
        reader.onload = (ev) => {
          onAddPhoto({ src: ev.target.result, name: file.name, type: 'upload' })
        }
        reader.readAsDataURL(file)
      }
    })
    e.target.value = ''
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    const files = Array.from(e.dataTransfer.files)
    files.forEach(file => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader()
        reader.onload = (ev) => {
          onAddPhoto({ src: ev.target.result, name: file.name, type: 'upload' })
        }
        reader.readAsDataURL(file)
      }
    })
  }

  return (
    <div>
      <input ref={fileInputRef} type="file" accept="image/*" multiple onChange={handleFileSelect} style={{ display: 'none' }} />

      {/* Upload Area */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        style={{
          border: `2px dashed ${dragOver ? '#667eea' : 'rgba(255,255,255,0.15)'}`,
          borderRadius: '10px',
          padding: '20px',
          textAlign: 'center',
          cursor: 'pointer',
          background: dragOver ? 'rgba(102,126,234,0.08)' : 'rgba(255,255,255,0.02)',
          transition: 'all 0.2s',
        }}
      >
        <FiUpload size={24} style={{ color: dragOver ? '#667eea' : 'rgba(255,255,255,0.3)', marginBottom: '8px' }} />
        <div style={{ fontSize: '12px', color: dragOver ? '#667eea' : 'rgba(255,255,255,0.5)', fontWeight: 600 }}>
          Drop photos here or click to browse
        </div>
        <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.3)', marginTop: '4px' }}>
          JPG, PNG, WebP supported
        </div>
      </div>

      {/* Photo Grid */}
      {photos.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px', marginTop: '10px' }}>
          {photos.map((photo, i) => (
            <div key={i} style={{ position: 'relative', borderRadius: '8px', overflow: 'hidden', aspectRatio: '1', border: '1px solid rgba(255,255,255,0.1)' }}>
              <img src={photo.src} alt={photo.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <button onClick={(e) => { e.stopPropagation(); onRemovePhoto(i) }} style={{
                position: 'absolute', top: '4px', right: '4px', width: '20px', height: '20px', borderRadius: '50%',
                background: 'rgba(255,0,0,0.8)', border: 'none', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px',
              }}><FiX size={10} /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function EditorSidebar({ userData, onUpdate, onReset, onClose, editCount, templateName, photos, onAddPhoto, onRemovePhoto, onPhotoUrlAdd }) {
  const [activeTab, setActiveTab] = useState('form')
  const [urlInput, setUrlInput] = useState('')

  const getValue = (key) => userData[key] || ''
  const handleChange = (key, value) => onUpdate(key, value)

  const handleUrlSubmit = () => {
    if (urlInput.trim()) {
      onPhotoUrlAdd({ src: urlInput.trim(), name: 'URL Image', type: 'url' })
      setUrlInput('')
    }
  }

  return (
    <div style={{
      width: '340px',
      height: '100vh',
      position: 'fixed',
      top: 0,
      left: 0,
      zIndex: 10001,
      background: 'linear-gradient(180deg, rgba(8,8,18,0.98) 0%, rgba(12,12,28,0.98) 100%)',
      backdropFilter: 'blur(30px)',
      borderRight: '1px solid rgba(255,255,255,0.06)',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: "'Poppins', sans-serif",
    }}>
      {/* Header */}
      <div style={{ padding: '14px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'linear-gradient(135deg, #667eea, #764ba2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FiStar size={14} style={{ color: '#fff' }} />
          </div>
          <div>
            <div style={{ fontSize: '14px', fontWeight: 700, color: '#fff' }}>Edit Portfolio</div>
            <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)' }}>{templateName}</div>
          </div>
        </div>
        <motion.button whileHover={{ scale: 1.1, background: 'rgba(255,255,255,0.12)' }} whileTap={{ scale: 0.9 }} onClick={onClose} style={{ background: 'rgba(255,255,255,0.06)', border: 'none', borderRadius: '8px', width: '30px', height: '30px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.5)', cursor: 'pointer' }}><FiX size={14} /></motion.button>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', padding: '8px 12px', gap: '4px', background: 'rgba(0,0,0,0.2)' }}>
        {[{ id: 'form', label: 'Details', icon: <FiUser size={12} /> }, { id: 'photos', label: 'Photos', icon: <FiCamera size={12} /> }, { id: 'edits', label: `Edits (${editCount})`, icon: <FiCheck size={12} /> }].map(tab => (
          <motion.button key={tab.id} whileHover={{ background: 'rgba(102,126,234,0.15)' }} onClick={() => setActiveTab(tab.id)} style={{
            flex: 1, padding: '7px 4px', borderRadius: '8px', border: 'none',
            background: activeTab === tab.id ? 'rgba(102,126,234,0.2)' : 'transparent',
            color: activeTab === tab.id ? '#667eea' : 'rgba(255,255,255,0.35)',
            fontSize: '11px', fontWeight: 600, cursor: 'pointer', fontFamily: "'Poppins', sans-serif",
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px',
          }}>{tab.icon} {tab.label}</motion.button>
        ))}
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '10px 12px' }}>
        {activeTab === 'form' ? (
          <>
            {/* Tip */}
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} style={{ padding: '10px 12px', borderRadius: '10px', background: 'linear-gradient(135deg, rgba(102,126,234,0.08), rgba(118,75,162,0.08))', marginBottom: '10px', border: '1px solid rgba(102,126,234,0.15)' }}>
              <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.5 }}>
                Fill fields below or <strong style={{ color: '#667eea' }}>click any text</strong> in the preview. Hover over text to see the blue highlight.
              </div>
            </motion.div>

            <FormSection title="Personal Info" icon={<FiUser size={14} />} defaultOpen>
              <FieldLabel>Full Name</FieldLabel>
              <input placeholder="Your full name" value={getValue('fullName')} onChange={e => handleChange('fullName', e.target.value)} style={inputStyle} onFocus={e => e.target.style.borderColor = '#667eea'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'} />
              <FieldLabel>Title / Role</FieldLabel>
              <input placeholder="e.g. Full Stack Developer" value={getValue('title')} onChange={e => handleChange('title', e.target.value)} style={inputStyle} onFocus={e => e.target.style.borderColor = '#667eea'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'} />
              <FieldLabel>Tagline</FieldLabel>
              <input placeholder="Short tagline or motto" value={getValue('tagline')} onChange={e => handleChange('tagline', e.target.value)} style={inputStyle} onFocus={e => e.target.style.borderColor = '#667eea'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'} />
            </FormSection>

            <FormSection title="Bio / About" icon={<FiFileText size={14} />}>
              <FieldLabel>About You</FieldLabel>
              <textarea placeholder="Write your bio..." value={getValue('bio')} onChange={e => handleChange('bio', e.target.value)} rows={4} style={{ ...inputStyle, resize: 'vertical' }} onFocus={e => e.target.style.borderColor = '#667eea'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'} />
            </FormSection>

            <FormSection title="Contact Info" icon={<FiMail size={14} />}>
              <FieldLabel>Email</FieldLabel>
              <input placeholder="your@email.com" value={getValue('email')} onChange={e => handleChange('email', e.target.value)} style={inputStyle} onFocus={e => e.target.style.borderColor = '#667eea'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'} />
              <FieldLabel>Phone</FieldLabel>
              <input placeholder="+1 (555) 000-0000" value={getValue('phone')} onChange={e => handleChange('phone', e.target.value)} style={inputStyle} onFocus={e => e.target.style.borderColor = '#667eea'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'} />
              <FieldLabel>Location</FieldLabel>
              <input placeholder="City, Country" value={getValue('location')} onChange={e => handleChange('location', e.target.value)} style={inputStyle} onFocus={e => e.target.style.borderColor = '#667eea'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'} />
              <FieldLabel>Website</FieldLabel>
              <input placeholder="https://yoursite.com" value={getValue('website')} onChange={e => handleChange('website', e.target.value)} style={inputStyle} onFocus={e => e.target.style.borderColor = '#667eea'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'} />
            </FormSection>

            <FormSection title="Social Links" icon={<FiLink size={14} />}>
              <FieldLabel>LinkedIn</FieldLabel>
              <input placeholder="https://linkedin.com/in/..." value={getValue('linkedin')} onChange={e => handleChange('linkedin', e.target.value)} style={inputStyle} onFocus={e => e.target.style.borderColor = '#667eea'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'} />
              <FieldLabel>GitHub</FieldLabel>
              <input placeholder="https://github.com/..." value={getValue('github')} onChange={e => handleChange('github', e.target.value)} style={inputStyle} onFocus={e => e.target.style.borderColor = '#667eea'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'} />
              <FieldLabel>Twitter / X</FieldLabel>
              <input placeholder="https://twitter.com/..." value={getValue('twitter')} onChange={e => handleChange('twitter', e.target.value)} style={inputStyle} onFocus={e => e.target.style.borderColor = '#667eea'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'} />
              <FieldLabel>Instagram</FieldLabel>
              <input placeholder="https://instagram.com/..." value={getValue('instagram')} onChange={e => handleChange('instagram', e.target.value)} style={inputStyle} onFocus={e => e.target.style.borderColor = '#667eea'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'} />
            </FormSection>
          </>
        ) : activeTab === 'photos' ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div style={{ padding: '10px 0', marginBottom: '10px' }}>
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.5, marginBottom: '12px' }}>
                Upload photos from your device. Click on any image placeholder in the preview, then select a photo to replace it.
              </div>

              <PhotoUploader photos={photos} onAddPhoto={onAddPhoto} onRemovePhoto={onRemovePhoto} />

              {/* URL Input */}
              <div style={{ marginTop: '14px' }}>
                <FieldLabel>Or paste image URL</FieldLabel>
                <div style={{ display: 'flex', gap: '6px', marginTop: '4px' }}>
                  <input placeholder="https://..." value={urlInput} onChange={e => setUrlInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleUrlSubmit()} style={{ ...inputStyle, flex: 1 }} onFocus={e => e.target.style.borderColor = '#667eea'} onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.12)'} />
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleUrlSubmit} style={{ padding: '8px 12px', borderRadius: '8px', background: '#667eea', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '12px' }}><FiPlus size={14} /></motion.button>
                </div>
              </div>

              {photos.length > 0 && (
                <div style={{ marginTop: '14px', padding: '10px', borderRadius: '8px', background: 'rgba(0,230,118,0.08)', border: '1px solid rgba(0,230,118,0.15)' }}>
                  <div style={{ fontSize: '11px', color: '#00e676', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}><FiCheck size={12} /> {photos.length} photo{photos.length !== 1 ? 's' : ''} uploaded</div>
                  <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', marginTop: '2px' }}>Click image placeholders in the preview to replace them</div>
                </div>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ padding: '8px 0' }}>
            <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', lineHeight: 1.6, marginBottom: '16px' }}>
              Text you've edited by clicking in the preview.
            </div>
            {editCount === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 16px', color: 'rgba(255,255,255,0.25)' }}>
                <FiFileText size={28} style={{ marginBottom: '10px', opacity: 0.4 }} />
                <div style={{ fontSize: '12px' }}>No edits yet</div>
                <div style={{ fontSize: '10px', marginTop: '4px' }}>Click text in the preview to edit</div>
              </div>
            ) : (
              <div style={{ padding: '12px', borderRadius: '10px', background: 'rgba(0,230,118,0.06)', border: '1px solid rgba(0,230,118,0.12)' }}>
                <div style={{ fontSize: '13px', color: '#00e676', fontWeight: 600 }}>{editCount} edit{editCount !== 1 ? 's' : ''} applied</div>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginTop: '4px' }}>All changes will be included in your download.</div>
              </div>
            )}
          </motion.div>
        )}
      </div>

      {/* Footer */}
      <div style={{ padding: '10px 14px', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: '6px' }}>
        <motion.button whileHover={{ background: 'rgba(255,60,60,0.15)', borderColor: 'rgba(255,60,60,0.3)' }} onClick={onReset} style={{ flex: 1, padding: '9px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)', background: 'transparent', color: 'rgba(255,255,255,0.5)', fontSize: '11px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', fontFamily: "'Poppins', sans-serif", transition: 'all 0.2s' }}>
          <FiRefreshCw size={11} /> Reset All
        </motion.button>
      </div>
    </div>
  )
}
