import React, { createContext, useContext, useEffect, useState } from 'react'

export type ThemeMode = 'dark' | 'light'
export type LangCode = 'vi' | 'en'

interface PreferencesContextValue {
  theme: ThemeMode
  toggleTheme: () => void
  lang: LangCode
  setLang: (lang: LangCode) => void
  toggleLang: () => void
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null)

export const PreferencesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = window.localStorage.getItem('lucas-theme')
      return saved === 'light' || saved === 'dark' ? saved : 'dark'
    } catch {
      return 'dark'
    }
  })

  const [lang, setLangState] = useState<LangCode>(() => {
    try {
      const saved = window.localStorage.getItem('lucas-lang')
      return saved === 'en' || saved === 'vi' ? saved : 'vi'
    } catch {
      return 'vi'
    }
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      window.localStorage.setItem('lucas-theme', theme)
    } catch {
      // ignore storage errors
    }
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      window.localStorage.setItem('lucas-lang', lang)
    } catch {
      // ignore storage errors
    }
  }, [lang])

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  const setLang = (next: LangCode) => setLangState(next)
  const toggleLang = () => setLangState((prev) => (prev === 'vi' ? 'en' : 'vi'))

  return (
    <PreferencesContext.Provider value={{ theme, toggleTheme, lang, setLang, toggleLang }}>
      {children}
    </PreferencesContext.Provider>
  )
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext)
  if (!ctx) {
    throw new Error('usePreferences must be used within a PreferencesProvider')
  }
  return ctx
}
