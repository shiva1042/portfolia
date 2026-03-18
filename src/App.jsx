import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import HomePage from './pages/HomePage'
import TemplatePreview from './pages/TemplatePreview'
import TemplateEditor from './pages/TemplateEditor'

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={
          <>
            <Navbar />
            <HomePage />
            <Footer />
          </>
        } />
        <Route path="/template/:id" element={<TemplatePreview />} />
        <Route path="/template/:id/edit" element={<TemplateEditor />} />
      </Routes>
    </>
  )
}

export default App
