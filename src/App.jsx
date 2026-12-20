import Footer from './components/layout/Footer.jsx'
import Navbar from './components/layout/Navbar.jsx'
import Contact from './components/sections/Contact.jsx'
import Experience from './components/sections/Experience.jsx'
import Hero from './components/sections/Hero.jsx'
import Projects from './components/sections/Projects.jsx'
import Skills from './components/sections/Skills.jsx'
import { useTheme } from './hooks/useTheme.js'

export default function App() {
  const { dark, toggle } = useTheme()

  return (
    <>
      <Navbar dark={dark} onToggleTheme={toggle} />
      <div className="mx-auto max-w-5xl px-6">
        <main id="top">
          <Hero />
          <Projects />
          <Skills />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
