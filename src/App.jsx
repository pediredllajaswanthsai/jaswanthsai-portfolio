import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Interests from './components/Interests'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#05070e] text-[#f1f5f9]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        {/* Subtle restrained ambient lighting & grid backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="bg-architectural-grid absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_78%_55%_at_50%_0%,#000_25%,transparent_88%)]" />
          <div className="animate-ambient-drift absolute -top-44 left-[-12%] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.16)_0%,transparent_70%)] blur-3xl" />
          <div className="animate-ambient-drift-delayed absolute top-[12%] right-[-10%] h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.13)_0%,transparent_70%)] blur-3xl" />
          <div className="absolute right-[18%] bottom-[-14rem] h-[28rem] w-[42rem] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.08)_0%,transparent_70%)] blur-3xl" />
        </div>

        <Navbar />

        <main id="main-content">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Certifications />
          <Interests />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}
