import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { darkMode, toggleDarkMode } = useTheme()
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    padding: scrolled ? '12px 40px' : '20px 40px',
    background: scrolled ? 'rgba(255,255,255,0.95)' : 'transparent',
    backdropFilter: scrolled ? 'blur(20px)' : 'none',
    borderBottom: scrolled ? '1px solid rgba(0,0,0,0.08)' : 'none',
    transition: 'all 0.3s ease',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  }

  if (darkMode) {
    navStyle.background = scrolled ? 'rgba(15,15,25,0.95)' : 'transparent'
    navStyle.borderBottom = scrolled ? '1px solid rgba(255,255,255,0.08)' : 'none'
  }

  const logoStyle = {
    fontSize: '28px',
    fontWeight: 800,
    fontFamily: "'Montserrat', sans-serif",
    background: 'linear-gradient(135deg, #667eea, #764ba2)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    letterSpacing: '-1px',
  }

  const linkStyle = {
    color: darkMode ? '#e0e0e0' : '#333',
    fontSize: '15px',
    fontWeight: 500,
    padding: '8px 16px',
    borderRadius: '8px',
    transition: 'all 0.3s ease',
  }

  const menuLinks = [
    { name: 'Home', path: '/' },
    { name: 'Templates', path: '/#templates' },
    { name: 'Features', path: '/#features' },
    { name: 'About', path: '/#about' },
  ]

  return (
    <nav style={navStyle}>
      <Link to="/" style={logoStyle}>
        Portfolia
      </Link>

      {/* Desktop Menu */}
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '4px', marginRight: '16px' }}
             className="desktop-nav">
          {menuLinks.map(link => (
            <a key={link.name} href={link.path} style={linkStyle}
               onMouseEnter={e => {
                 e.target.style.background = darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'
               }}
               onMouseLeave={e => {
                 e.target.style.background = 'transparent'
               }}>
              {link.name}
            </a>
          ))}
        </div>

        <button onClick={toggleDarkMode}
          style={{
            background: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
            border: 'none',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: darkMode ? '#ffd43b' : '#333',
            fontSize: '18px',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
          }}>
          {darkMode ? <FiSun /> : <FiMoon />}
        </button>

        <button onClick={() => setMenuOpen(!menuOpen)}
          className="mobile-menu-btn"
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            fontSize: '24px',
            color: darkMode ? '#fff' : '#333',
            cursor: 'pointer',
          }}>
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              background: darkMode ? '#1a1a2e' : '#fff',
              padding: '20px',
              boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}>
            {menuLinks.map(link => (
              <a key={link.name} href={link.path}
                style={{ ...linkStyle, padding: '12px 16px' }}
                onClick={() => setMenuOpen(false)}>
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}
