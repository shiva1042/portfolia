import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi'

export default function PhotoGallery({ photos, columns = 3, gap = '16px', rounded = '12px' }) {
  const [selected, setSelected] = useState(null)

  const goNext = () => {
    setSelected(prev => (prev + 1) % photos.length)
  }
  const goPrev = () => {
    setSelected(prev => (prev - 1 + photos.length) % photos.length)
  }

  return (
    <>
      <div style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        gap,
      }}>
        {photos.map((photo, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelected(i)}
            style={{
              cursor: 'pointer',
              borderRadius: rounded,
              overflow: 'hidden',
              aspectRatio: photo.aspect || '1',
              position: 'relative',
            }}
          >
            <img
              src={photo.url}
              alt={photo.caption || ''}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            {photo.caption && (
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                padding: '20px 12px 12px',
                background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)',
                color: '#fff',
                fontSize: '13px',
                fontWeight: 500,
              }}>
                {photo.caption}
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              background: 'rgba(0,0,0,0.92)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '40px',
            }}
          >
            <button onClick={e => { e.stopPropagation(); setSelected(null) }}
              style={{
                position: 'absolute', top: '20px', right: '20px',
                background: 'rgba(255,255,255,0.1)', border: 'none',
                borderRadius: '50%', width: '48px', height: '48px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontSize: '24px', cursor: 'pointer',
              }}>
              <FiX />
            </button>
            <button onClick={e => { e.stopPropagation(); goPrev() }}
              style={{
                position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)',
                background: 'rgba(255,255,255,0.1)', border: 'none',
                borderRadius: '50%', width: '48px', height: '48px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontSize: '24px', cursor: 'pointer',
              }}>
              <FiChevronLeft />
            </button>
            <button onClick={e => { e.stopPropagation(); goNext() }}
              style={{
                position: 'absolute', right: '20px', top: '50%', transform: 'translateY(-50%)',
                background: 'rgba(255,255,255,0.1)', border: 'none',
                borderRadius: '50%', width: '48px', height: '48px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontSize: '24px', cursor: 'pointer',
              }}>
              <FiChevronRight />
            </button>
            <motion.img
              key={selected}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              src={photos[selected]?.url}
              alt=""
              onClick={e => e.stopPropagation()}
              style={{ maxWidth: '90%', maxHeight: '85vh', borderRadius: '12px', objectFit: 'contain' }}
            />
            {photos[selected]?.caption && (
              <div style={{
                position: 'absolute', bottom: '30px', left: '50%', transform: 'translateX(-50%)',
                color: '#fff', fontSize: '16px', fontWeight: 500,
                background: 'rgba(0,0,0,0.5)', padding: '8px 20px', borderRadius: '20px',
              }}>
                {photos[selected].caption}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
