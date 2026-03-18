import { useState, useRef, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiArrowLeft, FiExternalLink, FiDownload, FiCheck, FiLoader, FiEdit3 } from 'react-icons/fi'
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

// New template imports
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

// Round 3 imports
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
  restaurant: RestaurantTemplate,
  music: MusicTemplate,
  realestate: RealEstateTemplate,
  medical: MedicalTemplate,
  lawyer: LawyerTemplate,
  fashion: FashionTemplate,
  architecture: ArchitectureTemplate,
  gaming: GamingTemplate,
  podcast: PodcastTemplate,
  nonprofit: NonprofitTemplate,
  pet: PetTemplate,
  teacher: TeacherTemplate,
  startup: StartupTemplate,
  writer: WriterTemplate,
  event: EventTemplate,
  yoga: YogaTemplate,
  salon: SalonTemplate,
  automotive: AutomotiveTemplate,
  agriculture: AgricultureTemplate,
  interior: InteriorTemplate,
  consultant: ConsultantTemplate,
  accountant: AccountantTemplate,
  engineer: EngineerTemplate,
  rusticwedding: RusticWeddingTemplate,
  beachwedding: BeachWeddingTemplate,
  modernwedding: ModernWeddingTemplate,
  gardenwedding: GardenWeddingTemplate,
  familytree: FamilyTreeTemplate,
  babybook: BabyBookTemplate,
  reunion: ReunionTemplate,
  heritage: HeritageTemplate,
  backpacker: BackpackerTemplate,
  luxurytravel: LuxuryTravelTemplate,
  roadtrip: RoadTripTemplate,
  foodtravel: FoodTravelTemplate,
  university: UniversityTemplate,
  tutor: TutorTemplate,
  elearning: ElearningTemplate,
  pharmacy: PharmacyTemplate,
  comedian: ComedianTemplate,
  filmmaker: FilmmakerTemplate,
  bakery: BakeryTemplate,
  cafe: CafeTemplate,
  foodtruck: FoodTruckTemplate,
  catering: CateringTemplate,
  devportfolio: DevPortfolioTemplate,
  cybersecurity: CybersecurityTemplate,
  appdev: AppDevTemplate,
  datascience: DataScienceTemplate,
  animalrescue: AnimalRescueTemplate,
  environmental: EnvironmentalTemplate,
  youthorg: YouthOrgTemplate,
  humanitarian: HumanitarianTemplate,
  florist: FloristTemplate,
  spa: SpaTemplate,
  bookshop: BookshopTemplate,
  proposal1: Proposal1Template,
  proposal2: Proposal2Template,
  proposal3: Proposal3Template,
}

export default function TemplatePreview() {
  const { id } = useParams()
  const { darkMode } = useTheme()
  const template = templates.find(t => t.id === id)
  const TemplateComponent = templateComponents[id]
  const templateRef = useRef(null)
  const [downloading, setDownloading] = useState(false)
  const [downloadSuccess, setDownloadSuccess] = useState(false)
  const [showDownloadMenu, setShowDownloadMenu] = useState(false)

  const handleDownloadPDF = useCallback(async () => {
    if (!templateRef.current || downloading) return
    setDownloading(true)
    setShowDownloadMenu(false)

    try {
      const html2canvas = (await import('html2canvas')).default
      const { jsPDF } = await import('jspdf')

      const element = templateRef.current
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        windowWidth: 1440,
      })

      const imgData = canvas.toDataURL('image/png')
      const imgWidth = 210 // A4 width in mm
      const pageHeight = 297 // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width

      const pdf = new jsPDF('p', 'mm', 'a4')
      let heightLeft = imgHeight
      let position = 0

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
      heightLeft -= pageHeight

      while (heightLeft > 0) {
        position = -(imgHeight - heightLeft)
        pdf.addPage()
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
        heightLeft -= pageHeight
      }

      pdf.save(`${template.name.replace(/\s+/g, '-').toLowerCase()}-portfolio.pdf`)
      setDownloadSuccess(true)
      setTimeout(() => setDownloadSuccess(false), 3000)
    } catch (err) {
      console.error('PDF download failed:', err)
      alert('Download failed. Please try again.')
    } finally {
      setDownloading(false)
    }
  }, [downloading, template])

  const handleDownloadImage = useCallback(async () => {
    if (!templateRef.current || downloading) return
    setDownloading(true)
    setShowDownloadMenu(false)

    try {
      const html2canvas = (await import('html2canvas')).default

      const element = templateRef.current
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        windowWidth: 1440,
      })

      const link = document.createElement('a')
      link.download = `${template.name.replace(/\s+/g, '-').toLowerCase()}-portfolio.png`
      link.href = canvas.toDataURL('image/png')
      link.click()

      setDownloadSuccess(true)
      setTimeout(() => setDownloadSuccess(false), 3000)
    } catch (err) {
      console.error('Image download failed:', err)
      alert('Download failed. Please try again.')
    } finally {
      setDownloading(false)
    }
  }, [downloading, template])

  const handleDownloadHTML = useCallback(() => {
    if (!templateRef.current) return
    setShowDownloadMenu(false)

    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${template.name} Portfolio</title>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&family=Poppins:wght@300;400;500;600;700;800&family=Montserrat:wght@400;500;600;700;800;900&family=Raleway:wght@300;400;500;600;700&family=Oswald:wght@400;500;600;700&family=Lora:wght@400;500;600;700&family=Cormorant+Garamond:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: 'Poppins', sans-serif; }
  </style>
</head>
<body>
  ${templateRef.current.innerHTML}
</body>
</html>`

    const blob = new Blob([htmlContent], { type: 'text/html' })
    const link = document.createElement('a')
    link.download = `${template.name.replace(/\s+/g, '-').toLowerCase()}-portfolio.html`
    link.href = URL.createObjectURL(blob)
    link.click()
    URL.revokeObjectURL(link.href)

    setDownloadSuccess(true)
    setTimeout(() => setDownloadSuccess(false), 3000)
  }, [template])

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

        <div style={{ display: 'flex', gap: '8px', position: 'relative' }}>
          {/* Download Button */}
          <div style={{ position: 'relative' }}>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowDownloadMenu(!showDownloadMenu)}
              disabled={downloading}
              style={{
                padding: '8px 20px',
                borderRadius: '8px',
                background: downloadSuccess
                  ? 'linear-gradient(135deg, #00c853, #00e676)'
                  : 'linear-gradient(135deg, #f093fb, #f5576c)',
                color: '#fff',
                fontWeight: 600,
                fontSize: '13px',
                border: 'none',
                cursor: downloading ? 'wait' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                opacity: downloading ? 0.7 : 1,
              }}
            >
              {downloading ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    <FiLoader size={14} />
                  </motion.div>
                  Downloading...
                </>
              ) : downloadSuccess ? (
                <>
                  <FiCheck size={14} /> Downloaded!
                </>
              ) : (
                <>
                  <FiDownload size={14} /> Download
                </>
              )}
            </motion.button>

            {/* Download Dropdown Menu */}
            <AnimatePresence>
              {showDownloadMenu && !downloading && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  style={{
                    position: 'absolute',
                    top: '100%',
                    right: 0,
                    marginTop: '8px',
                    background: 'rgba(20,20,30,0.98)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.15)',
                    padding: '8px',
                    minWidth: '200px',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                    zIndex: 10001,
                  }}
                >
                  {[
                    { label: 'Download as PDF', desc: 'High-quality PDF document', action: handleDownloadPDF, icon: '📄' },
                    { label: 'Download as Image', desc: 'PNG screenshot', action: handleDownloadImage, icon: '🖼️' },
                    { label: 'Download as HTML', desc: 'Editable HTML file', action: handleDownloadHTML, icon: '💻' },
                  ].map((item, i) => (
                    <motion.button
                      key={i}
                      whileHover={{ background: 'rgba(255,255,255,0.1)' }}
                      onClick={item.action}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        width: '100%',
                        padding: '12px 14px',
                        borderRadius: '8px',
                        border: 'none',
                        background: 'transparent',
                        color: '#fff',
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <span style={{ fontSize: '20px' }}>{item.icon}</span>
                      <div>
                        <div style={{ fontSize: '13px', fontWeight: 600 }}>{item.label}</div>
                        <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>{item.desc}</div>
                      </div>
                    </motion.button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link to={`/template/${id}/edit`}>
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
              <FiEdit3 size={14} /> Use Template
            </motion.button>
          </Link>
        </div>
      </motion.div>

      {/* Click outside to close download menu */}
      {showDownloadMenu && (
        <div
          onClick={() => setShowDownloadMenu(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
          }}
        />
      )}

      {/* Template Content */}
      <div ref={templateRef} style={{ paddingTop: '56px' }}>
        <TemplateComponent />
      </div>
    </div>
  )
}
