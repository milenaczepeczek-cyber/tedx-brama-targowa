import { useEffect, useState } from 'react'
import { startLenis, getLenis } from './lib/lenis'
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

export default function App() {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    const l = startLenis(); l.stop()
  }, [])
  useEffect(() => {
    document.documentElement.classList.toggle('is-loading', !ready)
    if (ready) getLenis()?.start()
  }, [ready])

  return (
    <>
      <Loader onDone={() => setReady(true)} />
      <Nav />
      <main>
        <Hero ready={ready} />
        <IdeaSection />
        <AboutTedx />
        <VenuesSection />
        <Speakers />
        <ProgramSection />
        <BackendForms />
      </main>
      <FooterSection />
    </>
  )
}
