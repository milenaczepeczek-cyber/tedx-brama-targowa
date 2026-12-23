import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Lang = 'pl' | 'en'

interface I18nContextValue {
  lang: Lang
  setLang: (lang: Lang) => void
  toggleLang: () => void
}

const STORAGE_KEY = 'tedx_brama_lang'

function detectInitialLang(): Lang {
  if (typeof window === 'undefined') return 'pl'
  try {
    const urlLang = new URLSearchParams(window.location.search).get('lang')?.toLowerCase()
    if (urlLang === 'en' || urlLang === 'pl') return urlLang
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'pl') return saved
  } catch {
    // ignore storage errors in restricted environments
  }
  return 'pl'
}

const I18nContext = createContext<I18nContextValue>({
  lang: 'pl',
  setLang: () => {},
  toggleLang: () => {},
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectInitialLang)

  const setLang = (next: Lang) => {
    setLangState(next)
    try {
      window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // ignore storage errors
    }
  }

  const toggleLang = () => setLang(lang === 'pl' ? 'en' : 'pl')

  useEffect(() => {
    document.documentElement.lang = lang
    document.title =
      lang === 'pl'
        ? 'TEDxBramaTargowa — Przekraczając próg | 12 czerwca 2027 · Elbląg'
        : 'TEDxBramaTargowa — Crossing the Threshold | June 12, 2027 · Elbląg'
  }, [lang])

  return (
    <I18nContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useLang() {
  return useContext(I18nContext)
}
