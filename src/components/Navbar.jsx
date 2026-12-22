import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { navLinks, profile } from '../data/portfolioData'
import { EASE_PREMIUM } from '../utils/motion'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)
      if (window.scrollY < 160) {
        setActiveSection('home')
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sectionIds = ['home', ...navLinks.map((link) => link.id)]
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-32% 0px -48% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
      }
    }
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKeyDown)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen])

  const handleNavClick = () => {
    setMobileOpen(false)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/[0.08] bg-[#05070e]/80 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        {/* Subtle reading progress bar */}
        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="h-[2px] w-full origin-left bg-gradient-to-r from-[#3b82f6] via-[#6366f1] to-[#8b5cf6]"
        />

        <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Brand Monogram */}
          <a
            href="#home"
            aria-label={`${profile.fullName} — Back to top`}
            className="group flex items-center gap-2.5 text-[#f1f5f9] transition-opacity hover:opacity-90"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#0b1224] font-display text-sm font-bold tracking-tight text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-colors group-hover:border-[#60a5fa]/50">
              <span className="text-accent-gradient">{profile.monogram}</span>
            </span>
            <span className="font-display text-[0.95rem] font-semibold tracking-[-0.02em] text-[#f1f5f9]">
              {profile.shortName}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:block">
            <ul className="flex items-center gap-1 rounded-full border border-white/[0.08] bg-[#0b1020]/60 p-1 backdrop-blur-md">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`relative block rounded-full px-3.5 py-1.5 text-[0.84rem] font-medium transition-colors ${
                        isActive
                          ? 'text-[#f8fafc]'
                          : 'text-[#a3b1c6] hover:text-[#f1f5f9]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{
                            type: 'spring',
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-0 z-0 rounded-full border border-[#60a5fa]/30 bg-gradient-to-r from-[#2563eb]/25 to-[#7c3aed]/25"
                        />
                      )}
                      <span className="relative z-10">{link.label}</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Right CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[0.84rem] font-medium text-[#f1f5f9] transition-all hover:border-[#60a5fa]/45 hover:bg-white/[0.08] sm:inline-flex"
            >
              <span>Let&apos;s Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#60a5fa]" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-[#0b1020]/80 text-[#f1f5f9] transition-colors hover:border-white/25 md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm md:hidden"
            />
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ duration: 0.32, ease: EASE_PREMIUM }}
              className="fixed inset-y-0 right-0 z-50 flex w-[min(82vw,20rem)] flex-col justify-between border-l border-white/10 bg-[#070c18]/98 p-6 shadow-2xl backdrop-blur-xl md:hidden"
            >
              <div>
                <div className="mb-8 flex items-center justify-between border-b border-white/[0.08] pb-5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#0e162b] font-display text-xs font-bold text-accent-gradient">
                      {profile.monogram}
                    </span>
                    <span className="font-display text-sm font-semibold text-[#f1f5f9]">
                      Menu
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-[#a3b1c6] hover:border-white/25 hover:text-white"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <ul className="space-y-1.5">
                  {navLinks.map((link, idx) => {
                    const isActive = activeSection === link.id
                    return (
                      <motion.li
                        key={link.id}
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: 0.05 + idx * 0.04,
                          duration: 0.28,
                          ease: EASE_PREMIUM,
                        }}
                      >
                        <a
                          href={`#${link.id}`}
                          onClick={handleNavClick}
                          aria-current={isActive ? 'true' : undefined}
                          className={`flex items-center justify-between rounded-xl px-4 py-3 text-[0.95rem] font-medium transition-colors ${
                            isActive
                              ? 'border border-[#60a5fa]/30 bg-[#2563eb]/15 text-[#f8fafc]'
                              : 'border border-transparent text-[#a3b1c6] hover:bg-white/[0.04] hover:text-[#f1f5f9]'
                          }`}
                        >
                          <span>{link.label}</span>
                          <span className="font-mono text-[0.7rem] text-[#8594ab]">
                            0{idx + 1}
                          </span>
                        </a>
                      </motion.li>
                    )
                  })}
                </ul>
              </div>

              <div className="border-t border-white/[0.08] pt-5">
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="btn-primary flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium"
                >
                  Email Jaswanth
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <p className="mt-3 text-center font-mono text-[0.7rem] text-[#8594ab]">
                  {profile.collegeShort} · {profile.duration}
                </p>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
