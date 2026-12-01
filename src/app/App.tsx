import { AnimatePresence, motion } from 'motion/react'
import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router'

import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { Preloader } from './components/Preloader'
import { Contact } from './pages/Contact'
import { Cv } from './pages/Cv'
import { Entreprise } from './pages/Entreprise'
import { Formation } from './pages/Formation'
import { Home } from './pages/Home'
import { Realisations } from './pages/Realisations'
import { Veille } from './pages/Veille'
import { Work } from './pages/Work'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 })
      return
    }
    // La page change avec une transition : la cible n'est pas encore dans le
    // document au premier passage, on réessaie quelques centaines de ms.
    const id = hash.slice(1)
    let tries = 0
    let timer: number | undefined
    const scroll = () => {
      const target = document.getElementById(id)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
      if (tries < 20) {
        tries += 1
        timer = window.setTimeout(scroll, 50)
      }
    }
    scroll()
    return () => {
      if (timer) window.clearTimeout(timer)
    }
  }, [pathname, hash])
  return null
}

function Pages() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes location={location}>
          <Route index element={<Home />} />
          <Route path="realisations" element={<Realisations />} />
          <Route path="realisations/:slug" element={<Work />} />
          <Route path="formation" element={<Formation />} />
          <Route path="entreprise" element={<Entreprise />} />
          <Route path="veille" element={<Veille />} />
          <Route path="cv" element={<Cv />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  )
}

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Preloader />
      <ScrollManager />
      <Nav />
      <Pages />
      <Footer />
    </BrowserRouter>
  )
}
