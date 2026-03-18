import { createContext, useContext, useState, useCallback, useEffect } from 'react'

const TemplateDataContext = createContext()

export function TemplateDataProvider({ templateId, children }) {
  const storageKey = `portfolia_editor_${templateId}`

  const [userData, setUserData] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey)
      return saved ? JSON.parse(saved) : {}
    } catch {
      return {}
    }
  })

  const [editHistory, setEditHistory] = useState([])
  const [isEditing, setIsEditing] = useState(true)

  // Debounce save to localStorage
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(storageKey, JSON.stringify(userData))
      } catch {}
    }, 500)
    return () => clearTimeout(timer)
  }, [userData, storageKey])

  const updateField = useCallback((fieldPath, value) => {
    setUserData(prev => {
      const updated = { ...prev, [fieldPath]: value }
      setEditHistory(h => [...h, { fieldPath, oldValue: prev[fieldPath], newValue: value, timestamp: Date.now() }])
      return updated
    })
  }, [])

  const resetData = useCallback(() => {
    setUserData({})
    setEditHistory([])
    localStorage.removeItem(storageKey)
  }, [storageKey])

  return (
    <TemplateDataContext.Provider value={{ userData, setUserData, updateField, resetData, editHistory, isEditing, setIsEditing, templateId }}>
      {children}
    </TemplateDataContext.Provider>
  )
}

export function useTemplateData() {
  const context = useContext(TemplateDataContext)
  if (!context) return { userData: {}, isEditing: false }
  return context
}
