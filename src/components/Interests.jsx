import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  BrainCircuit,
  Code,
  Database,
  Layers,
  Layout,
  Terminal,
} from 'lucide-react'
import { careerInterests } from '../data/portfolioData'
import {
  EASE_PREMIUM,
  VIEWPORT_CONFIG,
  handleSpotlightMove,
} from '../utils/motion'
import { SectionHeader } from './MotionPrimitives'

const iconMap = {
  Terminal,
  BrainCircuit,
  Layers,
  Code,
  Database,
  Layout,
}

export default function Interests() {
  return (
    <section
      id="interests"
      aria-labelledby="interests-heading"
      className="relative border-t border-white/[0.06] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="06"
          eyebrow="Career Interests"
          title={
            <span id="interests-heading">
              Areas I am eager to{' '}
              <span className="text-accent-gradient">build and grow in.</span>
            </span>
          }
          description="Focused domains guiding my coursework, self-study, and long-term engineering goals."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {careerInterests.map((interest, idx) => {
            const Icon = iconMap[interest.icon] || Terminal
            return (
              <motion.article
                key={interest.id}
                onMouseMove={handleSpotlightMove}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.55,
                  delay: (idx % 3) * 0.08,
                  ease: EASE_PREMIUM,
                }}
                whileHover={{ y: -4 }}
                className="spotlight-card group flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7"
              >
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.14em] text-[#8594ab] transition-colors group-hover:text-[#60a5fa]">
                      {interest.index}
                    </span>

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0d152a] text-[#93c5fd] transition-all duration-300 group-hover:border-[#60a5fa]/40 group-hover:bg-[#2563eb]/15">
                      <Icon className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="font-display text-lg font-semibold leading-snug text-[#f1f5f9]">
                    {interest.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#a3b1c6]">
                    {interest.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4 text-xs text-[#8594ab] transition-colors group-hover:text-[#cbd5e1]">
                  <span>Focus Area</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#60a5fa]"
                    aria-hidden="true"
                  />
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
