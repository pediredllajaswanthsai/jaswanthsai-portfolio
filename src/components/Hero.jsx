import { useEffect, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowDown, ArrowUpRight, Mail } from 'lucide-react'
import { profile } from '../data/portfolioData'
import { EASE_PREMIUM } from '../utils/motion'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

function HeroSculpture() {
  const prefersReduced = useReducedMotion()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)

  const smoothX = useSpring(pointerX, { stiffness: 70, damping: 18 })
  const smoothY = useSpring(pointerY, { stiffness: 70, damping: 18 })

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10])
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10])
  const shiftBackX = useTransform(smoothX, [-0.5, 0.5], [-12, 12])
  const shiftBackY = useTransform(smoothY, [-0.5, 0.5], [-10, 10])
  const shiftFrontX = useTransform(smoothX, [-0.5, 0.5], [16, -16])
  const shiftFrontY = useTransform(smoothY, [-0.5, 0.5], [14, -14])

  const handlePointerMove = (event) => {
    if (prefersReduced) return
    const rect = event.currentTarget.getBoundingClientRect()
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5)
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const handlePointerLeave = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.85, delay: 0.25, ease: EASE_PREMIUM }}
      className="relative mx-auto flex aspect-square w-full max-w-[310px] items-center justify-center sm:max-w-[400px] lg:max-w-[440px] [perspective:1100px]"
      aria-hidden="true"
    >
      {/* Subtle radial halo behind the sculpture */}
      <div className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.2)_0%,rgba(124,58,237,0.12)_42%,transparent_72%)] blur-2xl" />

      {/* Outer coordinate ring */}
      <motion.div
        style={prefersReduced ? undefined : { x: shiftBackX, y: shiftBackY }}
        className="pointer-events-none absolute inset-3 rounded-full border border-dashed border-white/[0.11] animate-spin-reverse-slow"
      />

      {/* Interactive 3D-inspired glass & wireframe core */}
      <motion.div
        style={prefersReduced ? undefined : { rotateX, rotateY }}
        className="relative flex h-[78%] w-[78%] items-center justify-center [transform-style:preserve-3d]"
      >
        {/* Tilted orbital ellipse 1 */}
        <div className="absolute inset-0 rounded-full border border-[#60a5fa]/30 bg-gradient-to-tr from-[#3b82f6]/[0.05] via-transparent to-[#8b5cf6]/[0.08] [transform:rotateX(68deg)_rotateY(18deg)]" />

        {/* Tilted orbital ellipse 2 */}
        <div className="absolute inset-2 rounded-full border border-[#a78bfa]/25 [transform:rotateX(72deg)_rotateY(-32deg)]" />

        {/* Main SVG geometric neural icosahedron */}
        <svg
          viewBox="0 0 360 360"
          className="h-full w-full drop-shadow-[0_24px_50px_rgba(37,99,235,0.22)] animate-spin-very-slow"
          fill="none"
        >
          <defs>
            <linearGradient id="orbStrokeA" x1="40" y1="40" x2="320" y2="320" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.9" />
              <stop offset="52%" stopColor="#818cf8" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id="orbFill" x1="90" y1="70" x2="270" y2="290" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.06" />
            </linearGradient>
            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#6366f1" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#05070e" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="180" cy="180" r="142" stroke="url(#orbStrokeA)" strokeOpacity="0.24" strokeWidth="1" />
          <circle cx="180" cy="180" r="108" fill="url(#coreGlow)" stroke="url(#orbStrokeA)" strokeOpacity="0.35" strokeWidth="1" />

          {/* Outer faceted hexagon */}
          <polygon
            points="180,52 291,116 291,244 180,308 69,244 69,116"
            fill="url(#orbFill)"
            stroke="url(#orbStrokeA)"
            strokeWidth="1.25"
          />

          {/* Inner rotated diamond/hex wireframe */}
          <polygon
            points="180,82 265,180 180,278 95,180"
            stroke="#93c5fd"
            strokeOpacity="0.42"
            strokeWidth="1"
          />
          <polygon
            points="180,104 246,142 246,218 180,256 114,218 114,142"
            stroke="#a78bfa"
            strokeOpacity="0.55"
            strokeWidth="1.1"
          />

          {/* Structural neural connections */}
          <g stroke="url(#orbStrokeA)" strokeOpacity="0.42" strokeWidth="0.9">
            <line x1="180" y1="52" x2="180" y2="104" />
            <line x1="291" y1="116" x2="246" y2="142" />
            <line x1="291" y1="244" x2="246" y2="218" />
            <line x1="180" y1="308" x2="180" y2="256" />
            <line x1="69" y1="244" x2="114" y2="218" />
            <line x1="69" y1="116" x2="114" y2="142" />
            <line x1="180" y1="52" x2="265" y2="180" />
            <line x1="265" y1="180" x2="180" y2="308" />
            <line x1="180" y1="308" x2="95" y2="180" />
            <line x1="95" y1="180" x2="180" y2="52" />
            <line x1="114" y1="142" x2="246" y2="218" />
            <line x1="246" y1="142" x2="114" y2="218" />
          </g>

          {/* Vertex nodes */}
          {[
            [180, 52],
            [291, 116],
            [291, 244],
            [180, 308],
            [69, 244],
            [69, 116],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r="3.5"
              fill={idx % 2 === 0 ? '#60a5fa' : '#a78bfa'}
            />
          ))}
        </svg>

        {/* Central glass emblem */}
        <div className="pointer-events-none absolute flex h-24 w-24 items-center justify-center rounded-2xl border border-white/20 bg-[#0b1328]/80 shadow-[0_0_40px_rgba(59,130,246,0.28),inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-xl">
          <div className="text-center">
            <span className="block font-display text-2xl font-bold tracking-tight text-accent-gradient">
              {profile.monogram}
            </span>
            <span className="mt-0.5 block font-mono text-[0.6rem] tracking-[0.18em] text-[#a3b1c6] uppercase">
              AI · ML
            </span>
          </div>
        </div>
      </motion.div>

      {/* Restrained floating context chips */}
      <motion.div
        style={prefersReduced ? undefined : { x: shiftFrontX, y: shiftFrontY }}
        className="absolute top-3 right-2 sm:top-6 sm:right-2"
      >
        <motion.div
          animate={prefersReduced ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          className="glass-panel rounded-xl px-3 py-1.5 shadow-lg sm:px-3.5 sm:py-2"
        >
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#60a5fa]" />
            <span className="font-mono text-[0.62rem] tracking-wider text-[#e2e8f0] uppercase sm:text-[0.68rem]">
              CSE · AI &amp; ML
            </span>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        style={prefersReduced ? undefined : { x: shiftBackX, y: shiftFrontY }}
        className="absolute bottom-6 left-2 sm:bottom-10 sm:left-2"
      >
        <motion.div
          animate={prefersReduced ? undefined : { y: [0, 6, 0] }}
          transition={{ duration: 7.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
          className="glass-panel rounded-xl px-3 py-1.5 shadow-lg sm:px-3.5 sm:py-2"
        >
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#a78bfa]" />
            <span className="font-mono text-[0.62rem] tracking-wider text-[#e2e8f0] uppercase sm:text-[0.68rem]">
              NSRIT · 2025–2029
            </span>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        style={prefersReduced ? undefined : { x: shiftFrontX, y: shiftBackY }}
        className="absolute right-4 bottom-2 hidden sm:block"
      >
        <motion.div
          animate={prefersReduced ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1.4 }}
          className="glass-panel rounded-xl px-3.5 py-2 shadow-lg"
        >
          <span className="font-mono text-[0.68rem] tracking-wider text-[#a3b1c6]">
            Python · Java · SQL · Web
          </span>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    if (prefersReduced) return
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.animatedRoles.length)
    }, 3200)
    return () => window.clearInterval(timer)
  }, [prefersReduced])

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[100svh] items-center overflow-x-clip pt-24 pb-16 sm:pt-28 lg:pb-20"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-10">
        {/* Left Content */}
        <div className="min-w-0 lg:col-span-7">
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_PREMIUM }}
            className="mb-7 inline-flex max-w-full items-center gap-2 rounded-full border border-[#60a5fa]/25 bg-[#0b1328]/80 px-3 py-1.5 backdrop-blur-md sm:gap-2.5 sm:px-3.5"
          >
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#60a5fa] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#60a5fa]" />
            </span>
            <span className="truncate text-[0.72rem] font-medium text-[#cbd5e1] sm:text-[0.8rem]">
              {profile.statusLabel}
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_PREMIUM }}
            className="text-4xl leading-[1.06] font-bold tracking-[-0.035em] text-[#f8fafc] sm:text-5xl lg:text-[4.15rem]"
          >
            Hi, I&apos;m{' '}
            <span className="text-accent-gradient">Jaswanth Sai.</span>
          </motion.h1>

          {/* Animated role text */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: EASE_PREMIUM }}
            className="mt-4 flex h-9 items-center sm:h-10"
            aria-live="polite"
            aria-atomic="true"
          >
            <span className="mr-3 font-mono text-sm text-[#60a5fa]" aria-hidden="true">
              &gt;_
            </span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={profile.animatedRoles[roleIndex]}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: EASE_PREMIUM }}
                className="font-display text-lg font-medium text-[#cbd5e1] sm:text-xl lg:text-2xl"
              >
                {profile.animatedRoles[roleIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          {/* Short Introduction */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: EASE_PREMIUM }}
            className="mt-6 max-w-xl text-base leading-[1.7] text-[#a3b1c6] sm:text-[1.0625rem]"
          >
            {profile.heroIntro}
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: EASE_PREMIUM }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="btn-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-[0.9375rem] font-medium"
            >
              <span>Explore My Work</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3 text-[0.9375rem] font-medium text-[#f1f5f9] transition-all hover:border-white/30 hover:bg-white/[0.07] active:scale-[0.98]"
            >
              <span>Contact Me</span>
            </a>
          </motion.div>

          {/* Social icons & subtle academic metadata */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: EASE_PREMIUM }}
            className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/[0.08] pt-6"
          >
            <div className="flex items-center gap-2.5">
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
                className="group inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#a3b1c6] transition-all hover:-translate-y-0.5 hover:border-[#60a5fa]/45 hover:bg-white/[0.07] hover:text-[#f8fafc]"
              >
                <GithubIcon className="h-[1.125rem] w-[1.125rem]" />
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
                className="group inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#a3b1c6] transition-all hover:-translate-y-0.5 hover:border-[#60a5fa]/45 hover:bg-white/[0.07] hover:text-[#f8fafc]"
              >
                <LinkedinIcon className="h-[1.125rem] w-[1.125rem]" />
              </a>
              <a
                href={`mailto:${profile.contact.email}`}
                aria-label={`Send email to ${profile.contact.email}`}
                className="group inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#a3b1c6] transition-all hover:-translate-y-0.5 hover:border-[#60a5fa]/45 hover:bg-white/[0.07] hover:text-[#f8fafc]"
              >
                <Mail className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
              </a>
            </div>

            <span className="hidden h-5 w-px bg-white/12 sm:block" aria-hidden="true" />

            <p className="font-mono text-xs tracking-wide text-[#8594ab]">
              {profile.educationSummary} · {profile.collegeShort}
            </p>
          </motion.div>
        </div>

        {/* Right Interactive Visual */}
        <div className="min-w-0 lg:col-span-5">
          <HeroSculpture />
        </div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        aria-label="Scroll to About section"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[#8594ab] transition-colors hover:text-[#f1f5f9] sm:flex"
      >
        <span className="font-mono text-[0.65rem] tracking-[0.2em] uppercase">
          Scroll
        </span>
        <motion.span
          animate={prefersReduced ? undefined : { y: [0, 4, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </motion.span>
      </motion.a>
    </section>
  )
}
