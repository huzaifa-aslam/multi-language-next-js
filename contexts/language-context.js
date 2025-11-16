"use client"

import { createContext, useContext, useState, useEffect } from "react"

const LanguageContext = createContext()

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("en")
  const [isClient, setIsClient] = useState(false)

  // Hydrate from localStorage on client
  useEffect(() => {
    setIsClient(true)
    const saved = localStorage.getItem("language") || "en"
    setLanguage(saved)
  }, [])

  const changeLanguage = (lang) => {
    setLanguage(lang)
    localStorage.setItem("language", lang)
  }

  return <LanguageContext.Provider value={{ language, changeLanguage, isClient }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider")
  }
  return context
}
