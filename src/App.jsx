import Nav from './components/Nav'
import Hero from './components/Hero'
import Education from './components/Education'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Publications from './components/Publications'
import Contact from './components/Contact'
import AnimatedBackground from './components/AnimatedBackground'

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden font-sans text-text-primary">
      <AnimatedBackground />
      <div className="aurora-layer" aria-hidden="true" />
      <div className="noise-layer" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Education />
        <Experience />
        <Skills />
        <Projects />
        <Publications />
        <Contact />
      </main>
    </div>
  )
}
