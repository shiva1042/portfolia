import { useState, useRef, useCallback, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiArrowLeft, FiDownload, FiCheck, FiLoader, FiEdit3, FiEye, FiX, FiSidebar, FiSave, FiMaximize, FiMinimize } from 'react-icons/fi'
import { templates } from '../data/templates'
import { TemplateDataProvider, useTemplateData } from '../context/TemplateDataContext'
import EditorSidebar from '../components/editor/EditorSidebar'

// Import all template components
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
import RestaurantTemplate from '../templates/restaurant/RestaurantTemplate'
import MusicTemplate from '../templates/music/MusicTemplate'
import RealEstateTemplate from '../templates/realestate/RealEstateTemplate'
import MedicalTemplate from '../templates/medical/MedicalTemplate'
import LawyerTemplate from '../templates/lawyer/LawyerTemplate'
import FashionTemplate from '../templates/fashion/FashionTemplate'
import ArchitectureTemplate from '../templates/architecture/ArchitectureTemplate'
import GamingTemplate from '../templates/gaming/GamingTemplate'
import PodcastTemplate from '../templates/podcast/PodcastTemplate'
import NonprofitTemplate from '../templates/nonprofit/NonprofitTemplate'
import PetTemplate from '../templates/pet/PetTemplate'
import TeacherTemplate from '../templates/teacher/TeacherTemplate'
import StartupTemplate from '../templates/startup/StartupTemplate'
import WriterTemplate from '../templates/writer/WriterTemplate'
import EventTemplate from '../templates/event/EventTemplate'
import YogaTemplate from '../templates/yoga/YogaTemplate'
import SalonTemplate from '../templates/salon/SalonTemplate'
import AutomotiveTemplate from '../templates/automotive/AutomotiveTemplate'
import AgricultureTemplate from '../templates/agriculture/AgricultureTemplate'
import InteriorTemplate from '../templates/interior/InteriorTemplate'
import ConsultantTemplate from '../templates/consultant/ConsultantTemplate'
import AccountantTemplate from '../templates/accountant/AccountantTemplate'
import EngineerTemplate from '../templates/engineer/EngineerTemplate'
import RusticWeddingTemplate from '../templates/rusticwedding/RusticWeddingTemplate'
import BeachWeddingTemplate from '../templates/beachwedding/BeachWeddingTemplate'
import ModernWeddingTemplate from '../templates/modernwedding/ModernWeddingTemplate'
import GardenWeddingTemplate from '../templates/gardenwedding/GardenWeddingTemplate'
import FamilyTreeTemplate from '../templates/familytree/FamilyTreeTemplate'
import BabyBookTemplate from '../templates/babybook/BabyBookTemplate'
import ReunionTemplate from '../templates/reunion/ReunionTemplate'
import HeritageTemplate from '../templates/heritage/HeritageTemplate'
import BackpackerTemplate from '../templates/backpacker/BackpackerTemplate'
import LuxuryTravelTemplate from '../templates/luxurytravel/LuxuryTravelTemplate'
import RoadTripTemplate from '../templates/roadtrip/RoadTripTemplate'
import FoodTravelTemplate from '../templates/foodtravel/FoodTravelTemplate'
import UniversityTemplate from '../templates/university/UniversityTemplate'
import TutorTemplate from '../templates/tutor/TutorTemplate'
import ElearningTemplate from '../templates/elearning/ElearningTemplate'
import PharmacyTemplate from '../templates/pharmacy/PharmacyTemplate'
import ComedianTemplate from '../templates/comedian/ComedianTemplate'
import FilmmakerTemplate from '../templates/filmmaker/FilmmakerTemplate'
import BakeryTemplate from '../templates/bakery/BakeryTemplate'
import CafeTemplate from '../templates/cafe/CafeTemplate'
import FoodTruckTemplate from '../templates/foodtruck/FoodTruckTemplate'
import CateringTemplate from '../templates/catering/CateringTemplate'
import DevPortfolioTemplate from '../templates/devportfolio/DevPortfolioTemplate'
import CybersecurityTemplate from '../templates/cybersecurity/CybersecurityTemplate'
import AppDevTemplate from '../templates/appdev/AppDevTemplate'
import DataScienceTemplate from '../templates/datascience/DataScienceTemplate'
import AnimalRescueTemplate from '../templates/animalrescue/AnimalRescueTemplate'
import EnvironmentalTemplate from '../templates/environmental/EnvironmentalTemplate'
import YouthOrgTemplate from '../templates/youthorg/YouthOrgTemplate'
import HumanitarianTemplate from '../templates/humanitarian/HumanitarianTemplate'
import FloristTemplate from '../templates/florist/FloristTemplate'
import SpaTemplate from '../templates/spa/SpaTemplate'
import BookshopTemplate from '../templates/bookshop/BookshopTemplate'

import Proposal1Template from '../templates/proposal1/Proposal1Template'
import Proposal2Template from '../templates/proposal2/Proposal2Template'
import Proposal3Template from '../templates/proposal3/Proposal3Template'

const templateComponents = {
  career: CareerTemplate, marriage: MarriageTemplate, family: FamilyTemplate,
  photography: PhotographyTemplate, travel: TravelTemplate, student: StudentTemplate,
  freelancer: FreelancerTemplate, business: BusinessTemplate, creative: CreativeTemplate,
  fitness: FitnessTemplate, restaurant: RestaurantTemplate, music: MusicTemplate,
  realestate: RealEstateTemplate, medical: MedicalTemplate, lawyer: LawyerTemplate,
  fashion: FashionTemplate, architecture: ArchitectureTemplate, gaming: GamingTemplate,
  podcast: PodcastTemplate, nonprofit: NonprofitTemplate, pet: PetTemplate,
  teacher: TeacherTemplate, startup: StartupTemplate, writer: WriterTemplate,
  event: EventTemplate, yoga: YogaTemplate, salon: SalonTemplate,
  automotive: AutomotiveTemplate, agriculture: AgricultureTemplate, interior: InteriorTemplate,
  consultant: ConsultantTemplate, accountant: AccountantTemplate, engineer: EngineerTemplate,
  rusticwedding: RusticWeddingTemplate, beachwedding: BeachWeddingTemplate,
  modernwedding: ModernWeddingTemplate, gardenwedding: GardenWeddingTemplate,
  familytree: FamilyTreeTemplate, babybook: BabyBookTemplate,
  reunion: ReunionTemplate, heritage: HeritageTemplate,
  backpacker: BackpackerTemplate, luxurytravel: LuxuryTravelTemplate,
  roadtrip: RoadTripTemplate, foodtravel: FoodTravelTemplate,
  university: UniversityTemplate, tutor: TutorTemplate,
  elearning: ElearningTemplate, pharmacy: PharmacyTemplate,
  comedian: ComedianTemplate, filmmaker: FilmmakerTemplate,
  bakery: BakeryTemplate, cafe: CafeTemplate,
  foodtruck: FoodTruckTemplate, catering: CateringTemplate,
  devportfolio: DevPortfolioTemplate, cybersecurity: CybersecurityTemplate,
  appdev: AppDevTemplate, datascience: DataScienceTemplate,
  animalrescue: AnimalRescueTemplate, environmental: EnvironmentalTemplate,
  youthorg: YouthOrgTemplate, humanitarian: HumanitarianTemplate,
  florist: FloristTemplate, spa: SpaTemplate, bookshop: BookshopTemplate,
  proposal1: Proposal1Template, proposal2: Proposal2Template, proposal3: Proposal3Template,
}

// CSS for editable hover effects
const editorCSS = `
  .editor-preview [data-editable]:hover {
    outline: 2px dashed rgba(102,126,234,0.5) !important;
    outline-offset: 2px !important;
    cursor: text !important;
    border-radius: 3px !important;
  }
  .editor-preview .editing-highlight {
    outline: 2px solid #667eea !important;
    outline-offset: 3px !important;
    border-radius: 4px !important;
    background: rgba(102,126,234,0.05) !important;
  }
  .editor-preview img:hover,
  .editor-preview [style*="gradient"]:not(section):not(div > div):hover {
    outline: 2px dashed rgba(102,126,234,0.4) !important;
    outline-offset: 2px !important;
    cursor: pointer !important;
  }
  @keyframes confetti-fall {
    0% { transform: translateY(-100vh) rotate(0deg); opacity: 1; }
    100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
  }
  .editor-toast {
    animation: toast-in 0.3s ease-out;
  }
  @keyframes toast-in {
    from { transform: translateY(20px) scale(0.95); opacity: 0; }
    to { transform: translateY(0) scale(1); opacity: 1; }
  }
`

function EditorContent() {
  const { id } = useParams()
  const navigate = useNavigate()
  const template = templates.find(t => t.id === id)
  const TemplateComponent = templateComponents[id]
  const { userData, updateField, resetData } = useTemplateData()

  const templateRef = useRef(null)
  const photoInputRef = useRef(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [editingElement, setEditingElement] = useState(null)
  const [editingValue, setEditingValue] = useState('')
  const [editCount, setEditCount] = useState(0)
  const [downloading, setDownloading] = useState(false)
  const [downloadSuccess, setDownloadSuccess] = useState(false)
  const [showDownloadMenu, setShowDownloadMenu] = useState(false)
  const [editPopupPos, setEditPopupPos] = useState({ top: 0, left: 0 })
  const [photos, setPhotos] = useState([])
  const [replacingImage, setReplacingImage] = useState(null)
  const [toast, setToast] = useState(null)
  const [fullscreen, setFullscreen] = useState(false)

  // Show toast notification
  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 2500)
  }, [])

  // Inject editable data attributes after render
  useEffect(() => {
    if (!templateRef.current) return
    const timer = setTimeout(() => {
      const el = templateRef.current
      if (!el) return

      // Mark ALL text-containing elements as editable
      const textElements = el.querySelectorAll('h1, h2, h3, h4, h5, h6, p, span, li, td, th, label, blockquote, figcaption, cite, address, em, strong, b, i, u, small, div')
      textElements.forEach(node => {
        // Only mark leaf text nodes (not containers with many children)
        const hasDirectText = Array.from(node.childNodes).some(child =>
          child.nodeType === Node.TEXT_NODE && child.textContent.trim().length > 0
        )
        const isLeaf = node.children.length === 0 || (node.children.length <= 2 && hasDirectText)

        if (isLeaf && node.textContent.trim().length > 0 && node.textContent.trim().length < 3000) {
          // Don't mark interactive elements
          if (!node.closest('button') && !node.closest('a') && !node.closest('input') && !node.closest('textarea') && !node.closest('select')) {
            node.setAttribute('data-editable', 'true')
          }
        }
      })
    }, 800)
    return () => clearTimeout(timer)
  }, [id])

  // Click-to-edit handler - IMPROVED to handle all text
  const handlePreviewClick = useCallback((e) => {
    const tag = e.target.tagName.toLowerCase()

    // Handle image click - replace with uploaded photo
    if (tag === 'img' || (e.target.style.background && e.target.style.background.includes('gradient') && e.target.children.length <= 1)) {
      if (photos.length > 0) {
        e.preventDefault()
        e.stopPropagation()
        setReplacingImage(e.target)
        photoInputRef.current?.click()
        return
      }
    }

    // Skip interactive elements
    if (['button', 'input', 'textarea', 'select', 'svg', 'path'].includes(tag)) return
    if (e.target.closest('button') || e.target.closest('input') || e.target.closest('textarea') || e.target.closest('select')) return

    // Find the best editable element
    let el = e.target

    // If clicked element has data-editable, use it
    if (!el.getAttribute('data-editable')) {
      // Try parent
      const parent = el.closest('[data-editable]')
      if (parent) el = parent
      else return
    }

    const text = el.textContent.trim()
    if (!text || text.length === 0) return

    e.preventDefault()
    e.stopPropagation()

    const rect = el.getBoundingClientRect()
    const scrollTop = window.scrollY || document.documentElement.scrollTop

    // Remove previous highlight
    if (editingElement) {
      editingElement.classList.remove('editing-highlight')
    }

    setEditingElement(el)
    setEditingValue(text)
    setEditPopupPos({
      top: rect.top + scrollTop - 60,
      left: Math.max(sidebarOpen ? 350 : 10, Math.min(rect.left, window.innerWidth - 430)),
    })

    el.classList.add('editing-highlight')
  }, [editingElement, photos.length, sidebarOpen])

  // Apply edit
  const applyEdit = useCallback(() => {
    if (editingElement && editingValue.trim() !== editingElement.textContent.trim()) {
      // Preserve child structure - only replace text nodes
      const walker = document.createTreeWalker(editingElement, NodeFilter.SHOW_TEXT)
      const textNodes = []
      let node
      while (node = walker.nextNode()) textNodes.push(node)

      if (textNodes.length === 1) {
        textNodes[0].textContent = editingValue
      } else if (textNodes.length === 0) {
        editingElement.textContent = editingValue
      } else {
        // Multiple text nodes - replace first significant one
        const mainNode = textNodes.find(n => n.textContent.trim().length > 0)
        if (mainNode) mainNode.textContent = editingValue
      }

      setEditCount(c => c + 1)
      showToast('Text updated!')
    }
    if (editingElement) editingElement.classList.remove('editing-highlight')
    setEditingElement(null)
    setEditingValue('')
  }, [editingElement, editingValue, showToast])

  // Cancel edit
  const cancelEdit = useCallback(() => {
    if (editingElement) editingElement.classList.remove('editing-highlight')
    setEditingElement(null)
    setEditingValue('')
  }, [editingElement])

  // Photo management
  const handleAddPhoto = useCallback((photo) => {
    setPhotos(prev => [...prev, photo])
    showToast('Photo added!')
  }, [showToast])

  const handleRemovePhoto = useCallback((index) => {
    setPhotos(prev => prev.filter((_, i) => i !== index))
  }, [])

  // Replace image in template with uploaded photo
  const handleImageReplace = useCallback((e) => {
    const file = e.target.files[0]
    if (!file || !replacingImage) return

    const reader = new FileReader()
    reader.onload = (ev) => {
      const target = replacingImage
      if (target.tagName === 'IMG') {
        target.src = ev.target.result
      } else {
        // Replace gradient background with image
        target.style.backgroundImage = `url(${ev.target.result})`
        target.style.backgroundSize = 'cover'
        target.style.backgroundPosition = 'center'
        target.style.background = `url(${ev.target.result}) center/cover`
        // Hide the label text inside
        const label = target.querySelector('span')
        if (label) label.style.display = 'none'
      }
      setEditCount(c => c + 1)
      showToast('Image replaced!')
      setReplacingImage(null)
    }
    reader.readAsDataURL(file)
    e.target.value = ''
  }, [replacingImage, showToast])

  // Download handlers - IMPROVED with better rendering
  const handleDownloadPDF = useCallback(async () => {
    if (!templateRef.current || downloading) return
    setDownloading(true)
    setShowDownloadMenu(false)
    showToast('Generating PDF...', 'info')
    try {
      const html2canvas = (await import('html2canvas')).default
      const { jsPDF } = await import('jspdf')

      // Temporarily hide editor UI artifacts
      const el = templateRef.current
      el.style.cursor = 'default'

      const canvas = await html2canvas(el, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        logging: false,
        backgroundColor: null,
        windowWidth: 1440,
        scrollY: -window.scrollY,
        height: el.scrollHeight,
        onclone: (clonedDoc) => {
          // Remove editing outlines from clone
          const editables = clonedDoc.querySelectorAll('[data-editable]')
          editables.forEach(e => {
            e.removeAttribute('data-editable')
            e.style.outline = 'none'
          })
          // Remove editing highlights
          const highlights = clonedDoc.querySelectorAll('.editing-highlight')
          highlights.forEach(e => e.classList.remove('editing-highlight'))
        }
      })

      el.style.cursor = 'text'

      const imgData = canvas.toDataURL('image/jpeg', 0.95)
      const imgWidth = 210
      const pageHeight = 297
      const imgHeight = (canvas.height * imgWidth) / canvas.width

      const pdf = new jsPDF('p', 'mm', 'a4')
      let heightLeft = imgHeight
      let position = 0

      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight)
      heightLeft -= pageHeight

      while (heightLeft > 0) {
        position = -(imgHeight - heightLeft)
        pdf.addPage()
        pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight)
        heightLeft -= pageHeight
      }

      pdf.save(`${template.name.replace(/\s+/g, '-').toLowerCase()}-portfolio.pdf`)
      setDownloadSuccess(true)
      showToast('PDF downloaded!')
      setTimeout(() => setDownloadSuccess(false), 3000)
    } catch (err) {
      console.error('PDF download failed:', err)
      showToast('Download failed. Try again.', 'error')
    } finally { setDownloading(false) }
  }, [downloading, template, showToast])

  const handleDownloadImage = useCallback(async () => {
    if (!templateRef.current || downloading) return
    setDownloading(true)
    setShowDownloadMenu(false)
    showToast('Capturing image...', 'info')
    try {
      const html2canvas = (await import('html2canvas')).default
      const canvas = await html2canvas(templateRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        logging: false,
        backgroundColor: null,
        windowWidth: 1440,
        scrollY: -window.scrollY,
        height: templateRef.current.scrollHeight,
        onclone: (clonedDoc) => {
          const editables = clonedDoc.querySelectorAll('[data-editable]')
          editables.forEach(e => { e.removeAttribute('data-editable'); e.style.outline = 'none' })
        }
      })
      const link = document.createElement('a')
      link.download = `${template.name.replace(/\s+/g, '-').toLowerCase()}-portfolio.png`
      link.href = canvas.toDataURL('image/png')
      link.click()
      setDownloadSuccess(true)
      showToast('Image downloaded!')
      setTimeout(() => setDownloadSuccess(false), 3000)
    } catch (err) {
      console.error('Image download failed:', err)
      showToast('Download failed. Try again.', 'error')
    } finally { setDownloading(false) }
  }, [downloading, template, showToast])

  const handleDownloadHTML = useCallback(() => {
    if (!templateRef.current) return
    setShowDownloadMenu(false)

    // Clone and clean up the HTML
    const clone = templateRef.current.cloneNode(true)
    clone.querySelectorAll('[data-editable]').forEach(e => e.removeAttribute('data-editable'))
    clone.querySelectorAll('.editing-highlight').forEach(e => e.classList.remove('editing-highlight'))

    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${template.name} Portfolio</title>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&family=Poppins:wght@300;400;500;600;700;800&family=Montserrat:wght@400;500;600;700;800;900&family=Raleway:wght@300;400;500;600;700&family=Oswald:wght@400;500;600;700&family=Lora:wght@400;500;600;700&family=Cormorant+Garamond:wght@400;500;600;700&family=Dancing+Script:wght@400;500;600;700&family=Great+Vibes&family=Satisfy&display=swap" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Poppins', sans-serif; }
    img { max-width: 100%; }
  </style>
</head>
<body>
  ${clone.innerHTML}
</body>
</html>`
    const blob = new Blob([htmlContent], { type: 'text/html' })
    const link = document.createElement('a')
    link.download = `${template.name.replace(/\s+/g, '-').toLowerCase()}-portfolio.html`
    link.href = URL.createObjectURL(blob)
    link.click()
    URL.revokeObjectURL(link.href)
    setDownloadSuccess(true)
    showToast('HTML file downloaded!')
    setTimeout(() => setDownloadSuccess(false), 3000)
  }, [template, showToast])

  if (!template || !TemplateComponent) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#0a0a15', color: '#fff', padding: '20px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '48px', marginBottom: '16px' }}>404</h2>
        <p style={{ marginBottom: '24px', color: 'rgba(255,255,255,0.6)' }}>Template not found</p>
        <Link to="/" style={{ padding: '12px 28px', borderRadius: '12px', background: 'linear-gradient(135deg, #667eea, #764ba2)', color: '#fff', fontWeight: 600 }}>Back to Home</Link>
      </div>
    )
  }

  const sidebarW = sidebarOpen && !fullscreen ? 340 : 0

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#0a0a15' }}>
      <style>{editorCSS}</style>

      {/* Hidden file input for image replacement */}
      <input ref={photoInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleImageReplace} />

      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && !fullscreen && (
          <motion.div initial={{ x: -340 }} animate={{ x: 0 }} exit={{ x: -340 }} transition={{ type: 'spring', damping: 25, stiffness: 200 }}>
            <EditorSidebar
              userData={userData}
              onUpdate={updateField}
              onReset={() => { resetData(); setEditCount(0); setPhotos([]); navigate(0) }}
              onClose={() => setSidebarOpen(false)}
              editCount={editCount}
              templateName={template.name}
              photos={photos}
              onAddPhoto={handleAddPhoto}
              onRemovePhoto={handleRemovePhoto}
              onPhotoUrlAdd={handleAddPhoto}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div style={{ flex: 1, marginLeft: `${sidebarW}px`, transition: 'margin-left 0.3s ease' }}>
        {/* Top Bar */}
        <motion.div
          initial={{ y: -50 }}
          animate={{ y: 0 }}
          style={{
            position: 'fixed',
            top: 0,
            left: `${sidebarW}px`,
            right: 0,
            zIndex: 10000,
            background: 'rgba(5,5,15,0.92)',
            backdropFilter: 'blur(20px)',
            padding: '8px 16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(255,255,255,0.06)',
            transition: 'left 0.3s ease',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {(!sidebarOpen || fullscreen) && (
              <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }} onClick={() => { setSidebarOpen(true); setFullscreen(false) }} style={{ background: 'rgba(255,255,255,0.08)', border: 'none', borderRadius: '7px', padding: '7px', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                <FiSidebar size={14} />
              </motion.button>
            )}
            <Link to={`/template/${id}`} style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'rgba(255,255,255,0.7)', fontSize: '12px', fontWeight: 500, padding: '6px 12px', borderRadius: '7px', background: 'rgba(255,255,255,0.06)', textDecoration: 'none' }}>
              <FiArrowLeft size={12} /> Preview
            </Link>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#667eea' }} />
              <span style={{ color: '#fff', fontWeight: 700, fontSize: '13px', fontFamily: "'Montserrat', sans-serif" }}>{template.name}</span>
              <span style={{ padding: '2px 8px', borderRadius: '10px', background: `${template.accent}30`, color: template.accent, fontSize: '10px', fontWeight: 600 }}>{template.category}</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {editCount > 0 && (
              <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} style={{ fontSize: '11px', color: '#00e676', display: 'flex', alignItems: 'center', gap: '3px', padding: '4px 10px', borderRadius: '20px', background: 'rgba(0,230,118,0.08)' }}>
                <FiCheck size={10} /> {editCount}
              </motion.span>
            )}

            {/* Fullscreen toggle */}
            <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }} onClick={() => { setFullscreen(!fullscreen); if (!fullscreen) setSidebarOpen(false) }} style={{ background: 'rgba(255,255,255,0.06)', border: 'none', borderRadius: '7px', padding: '7px', color: 'rgba(255,255,255,0.5)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
              {fullscreen ? <FiMinimize size={13} /> : <FiMaximize size={13} />}
            </motion.button>

            {/* Download */}
            <div style={{ position: 'relative' }}>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setShowDownloadMenu(!showDownloadMenu)} disabled={downloading} style={{
                padding: '6px 16px', borderRadius: '8px',
                background: downloadSuccess ? 'linear-gradient(135deg, #00c853, #00e676)' : 'linear-gradient(135deg, #667eea, #764ba2)',
                color: '#fff', fontWeight: 600, fontSize: '12px', border: 'none', cursor: downloading ? 'wait' : 'pointer', display: 'flex', alignItems: 'center', gap: '5px', opacity: downloading ? 0.7 : 1,
                fontFamily: "'Poppins', sans-serif",
              }}>
                {downloading ? (<><motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}><FiLoader size={11} /></motion.div> Generating...</>) : downloadSuccess ? (<><FiCheck size={11} /> Done!</>) : (<><FiDownload size={11} /> Download</>)}
              </motion.button>

              <AnimatePresence>
                {showDownloadMenu && !downloading && (
                  <motion.div initial={{ opacity: 0, y: -8, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.96 }} transition={{ duration: 0.15 }} style={{
                    position: 'absolute', top: '100%', right: 0, marginTop: '6px',
                    background: 'rgba(15,15,25,0.98)', backdropFilter: 'blur(20px)', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)', padding: '4px', minWidth: '180px', boxShadow: '0 16px 48px rgba(0,0,0,0.5)', zIndex: 10001,
                  }}>
                    {[
                      { label: 'PDF Document', desc: 'Best for printing', action: handleDownloadPDF, icon: '📄' },
                      { label: 'PNG Image', desc: 'Full page screenshot', action: handleDownloadImage, icon: '🖼' },
                      { label: 'HTML File', desc: 'Editable source code', action: handleDownloadHTML, icon: '💻' },
                    ].map((item, i) => (
                      <motion.button key={i} whileHover={{ background: 'rgba(102,126,234,0.1)' }} onClick={item.action} style={{
                        display: 'flex', alignItems: 'center', gap: '10px', width: '100%', padding: '10px 12px', borderRadius: '8px', border: 'none', background: 'transparent', color: '#fff', cursor: 'pointer', textAlign: 'left', fontFamily: "'Poppins', sans-serif",
                      }}>
                        <span style={{ fontSize: '18px' }}>{item.icon}</span>
                        <div>
                          <div style={{ fontSize: '12px', fontWeight: 600 }}>{item.label}</div>
                          <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.35)' }}>{item.desc}</div>
                        </div>
                      </motion.button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Close download menu overlay */}
        {showDownloadMenu && <div onClick={() => setShowDownloadMenu(false)} style={{ position: 'fixed', inset: 0, zIndex: 9999 }} />}

        {/* Toast Notification */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              style={{
                position: 'fixed',
                bottom: '24px',
                right: '24px',
                zIndex: 10003,
                padding: '12px 20px',
                borderRadius: '10px',
                background: toast.type === 'error' ? 'rgba(255,60,60,0.9)' : toast.type === 'info' ? 'rgba(102,126,234,0.9)' : 'rgba(0,200,100,0.9)',
                backdropFilter: 'blur(10px)',
                color: '#fff',
                fontSize: '13px',
                fontWeight: 600,
                fontFamily: "'Poppins', sans-serif",
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
              }}
            >
              <FiCheck size={14} /> {toast.message}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Inline Edit Popup */}
        <AnimatePresence>
          {editingElement && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.15 }}
              style={{
                position: 'absolute',
                top: editPopupPos.top,
                left: editPopupPos.left,
                zIndex: 10002,
                background: 'rgba(10,10,20,0.97)',
                backdropFilter: 'blur(24px)',
                borderRadius: '14px',
                border: '1px solid rgba(102,126,234,0.25)',
                padding: '14px',
                boxShadow: '0 24px 64px rgba(0,0,0,0.5), 0 0 0 1px rgba(102,126,234,0.1)',
                width: '420px',
                maxWidth: 'calc(100vw - 40px)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <div style={{ fontSize: '11px', color: '#667eea', fontWeight: 600, fontFamily: "'Poppins', sans-serif", display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <FiEdit3 size={11} /> Edit Text
                </div>
                <button onClick={cancelEdit} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.3)', cursor: 'pointer', padding: '2px' }}><FiX size={12} /></button>
              </div>
              <textarea
                autoFocus
                value={editingValue}
                onChange={e => setEditingValue(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); applyEdit() }
                  if (e.key === 'Escape') cancelEdit()
                }}
                rows={Math.min(8, Math.max(2, Math.ceil(editingValue.length / 45)))}
                style={{
                  width: '100%', padding: '10px 12px', borderRadius: '10px',
                  border: '1px solid rgba(102,126,234,0.2)', background: 'rgba(255,255,255,0.04)',
                  color: '#fff', fontSize: '13px', fontFamily: "'Poppins', sans-serif",
                  resize: 'vertical', outline: 'none', boxSizing: 'border-box',
                  lineHeight: 1.6,
                }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.25)' }}>Enter = save · Esc = cancel</span>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={cancelEdit} style={{ padding: '6px 14px', borderRadius: '7px', border: '1px solid rgba(255,255,255,0.1)', background: 'transparent', color: 'rgba(255,255,255,0.5)', fontSize: '11px', cursor: 'pointer', fontFamily: "'Poppins', sans-serif" }}>Cancel</motion.button>
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={applyEdit} style={{ padding: '6px 14px', borderRadius: '7px', border: 'none', background: 'linear-gradient(135deg, #667eea, #764ba2)', color: '#fff', fontSize: '11px', fontWeight: 600, cursor: 'pointer', fontFamily: "'Poppins', sans-serif" }}>Apply</motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Template Preview */}
        <div
          ref={templateRef}
          className="editor-preview"
          onClick={handlePreviewClick}
          style={{
            paddingTop: '48px',
            minHeight: '100vh',
          }}
        >
          <TemplateComponent />
        </div>
      </div>
    </div>
  )
}

export default function TemplateEditor() {
  const { id } = useParams()
  return (
    <TemplateDataProvider templateId={id}>
      <EditorContent />
    </TemplateDataProvider>
  )
}
