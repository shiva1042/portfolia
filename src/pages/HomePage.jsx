import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiSearch, FiLayout, FiSmartphone, FiZap, FiImage, FiHeart, FiStar, FiArrowDown, FiCheck } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'
import TemplateCard from '../components/TemplateCard'
import { templates, categories } from '../data/templates'
import AnimatedCounter from '../components/AnimatedCounter'
import ParticleBackground from '../components/ParticleBackground'

export default function HomePage() {
  const { darkMode } = useTheme()
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredTemplates = templates.filter(t => {
    const matchesCategory = activeCategory === 'All' || t.category === activeCategory
    const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const features = [
    { icon: <FiLayout size={28} />, title: 'Beautiful Templates', desc: '66+ stunning portfolio templates for every occasion and profession' },
    { icon: <FiSmartphone size={28} />, title: 'Fully Responsive', desc: 'Perfect on every device - desktop, tablet, and mobile' },
    { icon: <FiZap size={28} />, title: 'Lightning Fast', desc: 'Built with React & Vite for blazing fast performance' },
    { icon: <FiImage size={28} />, title: 'Photo Galleries', desc: 'Stunning photo galleries with lightbox and masonry layouts' },
    { icon: <FiHeart size={28} />, title: 'Interactive Design', desc: 'Smooth animations and interactive elements throughout' },
    { icon: <FiStar size={28} />, title: 'Easy to Customize', desc: 'Simple to modify colors, content, and layouts to your needs' },
  ]

  const stats = [
    { value: 66, suffix: '+', label: 'Templates' },
    { value: 500, suffix: '+', label: 'Components' },
    { value: 300, suffix: '+', label: 'Animations' },
    { value: 60, suffix: 'K+', label: 'Lines of Code' },
  ]

  const bg = darkMode ? '#0a0a15' : '#fff'
  const text = darkMode ? '#fff' : '#1a1a2e'
  const textMuted = darkMode ? 'rgba(255,255,255,0.6)' : '#666'
  const cardBg = darkMode ? '#1e1e30' : '#fff'
  const sectionBg = darkMode ? '#12121f' : '#f8f9ff'

  return (
    <div style={{ background: bg, color: text, minHeight: '100vh' }}>
      <ParticleBackground color={darkMode ? '#667eea' : '#667eea'} count={40} opacity={0.2} />

      {/* Hero Section */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 20px 80px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          background: darkMode
            ? 'radial-gradient(ellipse at 30% 20%, rgba(102,126,234,0.15) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(118,75,162,0.15) 0%, transparent 50%)'
            : 'radial-gradient(ellipse at 30% 20%, rgba(102,126,234,0.08) 0%, transparent 50%), radial-gradient(ellipse at 70% 80%, rgba(118,75,162,0.08) 0%, transparent 50%)',
          zIndex: 0,
        }} />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ position: 'relative', zIndex: 1, maxWidth: '900px' }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 20px',
              borderRadius: '50px',
              background: 'linear-gradient(135deg, rgba(102,126,234,0.15), rgba(118,75,162,0.15))',
              border: '1px solid rgba(102,126,234,0.3)',
              fontSize: '14px',
              fontWeight: 500,
              color: '#667eea',
              marginBottom: '32px',
            }}
          >
            <FiStar /> 66+ Beautiful Templates Available
          </motion.div>

          <h1 style={{
            fontSize: 'clamp(40px, 7vw, 80px)',
            fontWeight: 900,
            fontFamily: "'Montserrat', sans-serif",
            lineHeight: 1.1,
            marginBottom: '24px',
            letterSpacing: '-2px',
          }}>
            Create Your{' '}
            <span style={{
              background: 'linear-gradient(135deg, #667eea, #764ba2, #e94560)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              Perfect Portfolio
            </span>
          </h1>

          <p style={{
            fontSize: 'clamp(16px, 2vw, 20px)',
            color: textMuted,
            lineHeight: 1.7,
            marginBottom: '40px',
            maxWidth: '700px',
            margin: '0 auto 40px',
          }}>
            Stunning portfolio templates for weddings, careers, families, photography,
            travel, and more. Beautifully crafted with React and packed with animations.
          </p>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <motion.a
              href="#templates"
              whileHover={{ scale: 1.05, boxShadow: '0 10px 40px rgba(102,126,234,0.4)' }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: '16px 40px',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                color: '#fff',
                fontWeight: 700,
                fontSize: '16px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 4px 20px rgba(102,126,234,0.3)',
              }}
            >
              Browse Templates <FiArrowDown />
            </motion.a>
          </div>
        </motion.div>

        {/* Floating preview cards */}
        <div style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          animation: 'float 3s ease-in-out infinite',
        }}>
          <FiArrowDown size={24} style={{ color: textMuted, opacity: 0.5 }} />
        </div>
      </section>

      {/* Stats Section */}
      <section style={{
        padding: '60px 20px',
        background: 'linear-gradient(135deg, #667eea, #764ba2)',
        position: 'relative',
        zIndex: 1,
      }}>
        <div style={{
          maxWidth: '1000px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '32px',
          textAlign: 'center',
        }}>
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div style={{ fontSize: '48px', fontWeight: 900, color: '#fff', fontFamily: "'Montserrat', sans-serif" }}>
                <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              </div>
              <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '16px', fontWeight: 500 }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Templates Section */}
      <section id="templates" style={{
        padding: '100px 20px',
        maxWidth: '1300px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1,
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '50px' }}
        >
          <h2 style={{
            fontSize: 'clamp(32px, 5vw, 48px)',
            fontWeight: 800,
            fontFamily: "'Montserrat', sans-serif",
            marginBottom: '16px',
          }}>
            Explore Our{' '}
            <span style={{
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>Templates</span>
          </h2>
          <p style={{ color: textMuted, fontSize: '18px', maxWidth: '600px', margin: '0 auto 40px' }}>
            Choose from our collection of beautifully designed portfolio templates
          </p>

          {/* Search Bar */}
          <div style={{
            position: 'relative',
            maxWidth: '500px',
            margin: '0 auto 32px',
          }}>
            <FiSearch style={{
              position: 'absolute',
              left: '18px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: textMuted,
              fontSize: '18px',
            }} />
            <input
              type="text"
              placeholder="Search templates..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '14px 18px 14px 48px',
                borderRadius: '14px',
                border: `2px solid ${darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)'}`,
                background: darkMode ? 'rgba(255,255,255,0.05)' : '#fff',
                color: text,
                fontSize: '15px',
                boxSizing: 'border-box',
                transition: 'border-color 0.3s',
              }}
              onFocus={e => e.target.style.borderColor = '#667eea'}
              onBlur={e => e.target.style.borderColor = darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)'}
            />
          </div>

          {/* Category Filters */}
          <div style={{
            display: 'flex',
            gap: '8px',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}>
            {categories.map(cat => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '10px 24px',
                  borderRadius: '50px',
                  border: 'none',
                  background: activeCategory === cat
                    ? 'linear-gradient(135deg, #667eea, #764ba2)'
                    : darkMode ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)',
                  color: activeCategory === cat ? '#fff' : textMuted,
                  fontWeight: 600,
                  fontSize: '14px',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Templates Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: '30px',
        }}>
          {filteredTemplates.map((template, i) => (
            <TemplateCard key={template.id} template={template} index={i} />
          ))}
        </div>

        {filteredTemplates.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: textMuted }}>
            <p style={{ fontSize: '18px' }}>No templates found matching your search.</p>
          </div>
        )}
      </section>

      {/* Features Section */}
      <section id="features" style={{
        padding: '100px 20px',
        background: sectionBg,
        position: 'relative',
        zIndex: 1,
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: '60px' }}
          >
            <h2 style={{
              fontSize: 'clamp(32px, 5vw, 48px)',
              fontWeight: 800,
              fontFamily: "'Montserrat', sans-serif",
              marginBottom: '16px',
            }}>
              Why Choose{' '}
              <span style={{
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>Portfolia</span>
            </h2>
            <p style={{ color: textMuted, fontSize: '18px' }}>
              Everything you need to create a stunning online presence
            </p>
          </motion.div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px',
          }}>
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5, boxShadow: darkMode ? '0 10px 40px rgba(102,126,234,0.2)' : '0 10px 40px rgba(0,0,0,0.1)' }}
                style={{
                  padding: '36px',
                  borderRadius: '20px',
                  background: cardBg,
                  boxShadow: darkMode ? '0 4px 20px rgba(0,0,0,0.2)' : '0 4px 20px rgba(0,0,0,0.06)',
                  transition: 'all 0.3s ease',
                }}
              >
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '14px',
                  background: 'linear-gradient(135deg, rgba(102,126,234,0.15), rgba(118,75,162,0.15))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#667eea',
                  marginBottom: '20px',
                }}>
                  {feature.icon}
                </div>
                <h3 style={{
                  fontSize: '20px',
                  fontWeight: 700,
                  marginBottom: '10px',
                  fontFamily: "'Montserrat', sans-serif",
                }}>
                  {feature.title}
                </h3>
                <p style={{ color: textMuted, fontSize: '15px', lineHeight: 1.7 }}>
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About/CTA Section */}
      <section id="about" style={{
        padding: '100px 20px',
        position: 'relative',
        zIndex: 1,
      }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 style={{
              fontSize: 'clamp(32px, 5vw, 48px)',
              fontWeight: 800,
              fontFamily: "'Montserrat', sans-serif",
              marginBottom: '24px',
            }}>
              Ready to Build Your{' '}
              <span style={{
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}>Portfolio?</span>
            </h2>
            <p style={{ color: textMuted, fontSize: '18px', lineHeight: 1.8, marginBottom: '40px' }}>
              Every template is fully responsive, beautifully animated, and easy to customize.
              Whether you're celebrating a wedding, showcasing your career, preserving family
              memories, or displaying creative work — we have the perfect template for you.
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '20px',
              marginBottom: '40px',
              textAlign: 'left',
            }}>
              {[
                'React + Vite powered',
                'Framer Motion animations',
                'Photo galleries with lightbox',
                'Interactive timelines',
                'Contact forms',
                'Dark mode support',
                'Fully responsive design',
                'Easy customization',
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    background: darkMode ? 'rgba(102,126,234,0.08)' : 'rgba(102,126,234,0.06)',
                  }}
                >
                  <FiCheck style={{ color: '#667eea', flexShrink: 0 }} />
                  <span style={{ fontSize: '15px', fontWeight: 500 }}>{item}</span>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="#templates"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '16px 40px',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                color: '#fff',
                fontWeight: 700,
                fontSize: '16px',
                boxShadow: '0 4px 20px rgba(102,126,234,0.3)',
              }}
            >
              Get Started Now
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
