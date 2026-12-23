import { useCallback, useEffect, useState } from 'react'
import { TICKET_URL } from './content'
import { LanguageProvider } from './lib/i18n'
import { startLenis, getLenis, scrollTo } from './lib/lenis'
import Loader from './components/Loader'
import Nav from './components/Nav'
import Hero from './components/Hero'
import IdeaSection from './components/IdeaSection'
import AboutTedx from './components/AboutTedx'
import VenuesSection from './components/VenuesSection'
import Speakers from './components/Speakers'
import ProgramSection from './components/ProgramSection'
import BackendForms from './components/BackendForms'
import FooterSection from './components/FooterSection'
import TicketModal from './components/TicketModal'

export default function App() {
  const [ready, setReady] = useState(false)
  const [ticketOpen, setTicketOpen] = useState(false)
  const [pickedSpace, setPickedSpace] = useState<{ space: string; seq: number } | null>(null)

  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    const l = startLenis()
    l.stop()
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('is-loading', !ready)
    if (ready) getLenis()?.start()
  }, [ready])

  const openBuyTicket = useCallback(() => {
    if (TICKET_URL.trim()) {
      window.open(TICKET_URL.trim(), '_blank', 'noopener,noreferrer')
      return
    }
    setTicketOpen(true)
  }, [])

  const selectTicketTier = useCallback((spaceKey: 'biblioteka' | 'watch-party') => {
    setTicketOpen(false)
    setPickedSpace((prev) => ({ space: spaceKey, seq: (prev?.seq ?? 0) + 1 }))
    setTimeout(() => {
      scrollTo('#zapisy')
      setTimeout(() => {
        document.getElementById('reg-name')?.focus({ preventScroll: true })
      }, 650)
    }, 60)
  }, [])

  return (
    <LanguageProvider>
      <Loader onDone={() => setReady(true)} />
      <Nav onBuyTicket={openBuyTicket} />
      <main>
        <Hero ready={ready} onBuyTicket={openBuyTicket} />
        <IdeaSection />
        <AboutTedx />
        <VenuesSection onBuyTicket={openBuyTicket} onSelectSpace={selectTicketTier} />
        <Speakers />
        <ProgramSection />
        <BackendForms pickedSpace={pickedSpace} />
      </main>
      <FooterSection />
      <TicketModal
        open={ticketOpen}
        onClose={() => setTicketOpen(false)}
        onSelectTier={selectTicketTier}
      />
    </LanguageProvider>
  )
}
