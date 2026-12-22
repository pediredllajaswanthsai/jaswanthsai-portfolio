import { motion } from 'framer-motion'
import { Compass, GraduationCap, Sparkles } from 'lucide-react'
import { aboutContent, profile } from '../data/portfolioData'
import {
  EASE_PREMIUM,
  VIEWPORT_CONFIG,
  handleSpotlightMove,
} from '../utils/motion'
import { Reveal, SectionHeader } from './MotionPrimitives'

const mindsetIcons = [Compass, GraduationCap, Sparkles]

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-t border-white/[0.06] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="01"
          eyebrow="About Me"
          title={
            <span id="about-heading">
              Focused on strong fundamentals and{' '}
              <span className="text-accent-gradient">thoughtful engineering.</span>
            </span>
          }
        />

        {/* Split layout: Authentic intro + Editorial profile panel */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 lg:col-span-7">
            {aboutContent.paragraphs.map((paragraph, idx) => (
              <Reveal key={idx} delay={0.08 * idx}>
                <p className="text-base leading-[1.8] text-[#cbd5e1] sm:text-[1.0625rem]">
                  {paragraph}
                </p>
              </Reveal>
            ))}

            <Reveal delay={0.2}>
              <div className="mt-8 rounded-2xl border border-[#60a5fa]/20 bg-gradient-to-br from-[#2563eb]/[0.09] via-[#0b1224]/70 to-[#7c3aed]/[0.08] p-6">
                <p className="font-mono text-[0.72rem] tracking-[0.16em] text-[#60a5fa] uppercase">
                  Career Direction
                </p>
                <p className="mt-2 font-display text-lg font-medium text-[#f1f5f9] sm:text-xl">
                  {profile.careerGoal}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#a3b1c6]">
                  Committed to steady academic progress, hands-on practice, and
                  contributing honestly as a fresher eager to learn from experienced teams.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.14} className="lg:col-span-5">
            <aside
              aria-label="Academic and profile summary"
              className="glass-panel rounded-2xl p-6 sm:p-7"
            >
              <div className="mb-5 flex items-center justify-between border-b border-white/[0.08] pb-4">
                <span className="font-mono text-xs tracking-[0.15em] text-[#8594ab] uppercase">
                  Profile Snapshot
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[0.68rem] text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Active Student
                </span>
              </div>

              <dl className="divide-y divide-white/[0.07]">
                {aboutContent.details.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col gap-1 py-3.5 first:pt-1 last:pb-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <dt className="text-xs font-medium tracking-wide text-[#8594ab] uppercase">
                      {item.label}
                    </dt>
                    <dd className="text-sm font-medium text-[#f1f5f9] sm:text-right">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </aside>
          </Reveal>
        </div>

        {/* Learning Mindset Pillars */}
        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {aboutContent.mindset.map((item, idx) => {
            const Icon = mindsetIcons[idx % mindsetIcons.length]
            return (
              <motion.article
                key={item.title}
                onMouseMove={handleSpotlightMove}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: EASE_PREMIUM,
                }}
                className="spotlight-card rounded-2xl p-6"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0d152a] text-[#60a5fa]">
                  <Icon className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-semibold text-[#f1f5f9]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#a3b1c6]">
                  {item.description}
                </p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
