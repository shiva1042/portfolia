import { FiGithub, FiTwitter, FiInstagram, FiHeart, FiMail } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'

export default function Footer() {
  const { darkMode } = useTheme()

  const footerStyle = {
    background: darkMode ? '#0a0a15' : '#1a1a2e',
    color: '#fff',
    padding: '60px 40px 30px',
  }

  return (
    <footer style={footerStyle}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '40px', marginBottom: '40px' }}>
          <div>
            <h3 style={{ fontSize: '28px', fontFamily: "'Montserrat', sans-serif", fontWeight: 800, marginBottom: '16px',
              background: 'linear-gradient(135deg, #667eea, #764ba2)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Portfolia
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, fontSize: '14px' }}>
              Create stunning portfolio websites with our collection of beautifully crafted templates.
              Perfect for every occasion and profession.
            </p>
          </div>
          <div>
            <h4 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '16px' }}>Quick Links</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {['Templates', 'Features', 'About', 'Contact'].map(link => (
                <a key={link} href={`/#${link.toLowerCase()}`}
                  style={{ color: 'rgba(255,255,255,0.6)', fontSize: '14px', transition: 'color 0.3s' }}
                  onMouseEnter={e => e.target.style.color = '#667eea'}
                  onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.6)'}>
                  {link}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '16px' }}>Stay Connected</h4>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '20px' }}>
              {[FiGithub, FiTwitter, FiInstagram, FiMail].map((Icon, i) => (
                <a key={i} href="#" style={{
                  width: '40px', height: '40px', borderRadius: '50%',
                  background: 'rgba(255,255,255,0.1)', display: 'flex',
                  alignItems: 'center', justifyContent: 'center',
                  color: '#fff', transition: 'all 0.3s',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = '#667eea'
                  e.currentTarget.style.transform = 'translateY(-3px)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.1)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}>
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '20px', textAlign: 'center',
          color: 'rgba(255,255,255,0.4)', fontSize: '14px', display: 'flex', alignItems: 'center',
          justifyContent: 'center', gap: '6px' }}>
          Made with <FiHeart style={{ color: '#e94560' }} /> by Portfolia Team &copy; {new Date().getFullYear()}
        </div>
      </div>
    </footer>
  )
}
