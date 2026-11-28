import Navbar from './components/Navbar'
import Home from './sections/Home'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Education from './sections/Education'
import Achievements from './sections/Achievements'
import Contact from './sections/Contact'
import useReveal from './hooks/useReveal'
import './styles/global.css'

export default function App() {
  useReveal()

  return (
    <>
      <a className="skip-link" href="#home">Skip to content</a>
      <Navbar />
      <main>
        <Home />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Achievements />
        <Contact />
      </main>
    </>
  )
}
