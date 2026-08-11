import { useEffect, useState } from 'react'
import Nav from './sections/Nav'
import Hero from './sections/Hero'
import CredentialBar from './sections/CredentialBar'
import About from './sections/About'
import Work from './sections/Work'
import WhatIBring from './sections/WhatIBring'
import TechSection from './sections/TechSection'
import Experience from './sections/Experience'
import Stats from './sections/Stats'
import Process from './sections/Process'
import Contact from './sections/Contact'

export default function App() {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('theme')
    if (saved) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }, [dark])

  return (
    <div style={{ backgroundColor: 'var(--bg)', color: 'var(--fg)', minHeight: '100vh', transition: 'background-color 0.4s ease, color 0.4s ease' }}>
      <Nav dark={dark} onToggleDark={() => setDark((d) => !d)} />
      <Hero />
      <CredentialBar />
      <About />
      <Work />
      <WhatIBring />
      <TechSection />
      <Experience />
      <Stats />
      <Process />
      <Contact />
    </div>
  )
}
