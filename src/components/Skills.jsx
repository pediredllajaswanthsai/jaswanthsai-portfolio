import { motion } from 'framer-motion'
import {
  Code2,
  Database,
  FileSpreadsheet,
  FolderKanban,
  Globe,
  Monitor,
} from 'lucide-react'
import { skillCategories } from '../data/portfolioData'
import {
  EASE_PREMIUM,
  VIEWPORT_CONFIG,
  handleSpotlightMove,
} from '../utils/motion'
import { SectionHeader } from './MotionPrimitives'

const iconMap = {
  FolderKanban,
  FileSpreadsheet,
  Code2,
  Database,
  Globe,
  Monitor,
}

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative border-t border-white/[0.06] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            index="02"
            eyebrow="Technical Skills"
            title={
              <span id="skills-heading">
                Foundational toolkit across{' '}
                <span className="text-accent-gradient">code, data &amp; web.</span>
              </span>
            }
            description="An honest overview of the tools and foundational technologies I am learning and practicing through my B.Tech coursework."
          />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.5, delay: 0.14, ease: EASE_PREMIUM }}
            className="shrink-0 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[0.72rem] text-[#a3b1c6]"
          >
            No inflated metrics · Student foundations
          </motion.p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.icon] || Code2
            const isViolet = category.accent === 'violet'
            return (
              <motion.article
                key={category.id}
                onMouseMove={handleSpotlightMove}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.55,
                  delay: (idx % 3) * 0.08,
                  ease: EASE_PREMIUM,
                }}
                whileHover={{ y: -3 }}
                className="spotlight-card group flex h-full flex-col rounded-2xl p-6 sm:p-7"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-colors ${
                      isViolet
                        ? 'border-[#8b5cf6]/25 bg-[#8b5cf6]/10 text-[#a78bfa] group-hover:border-[#8b5cf6]/45'
                        : 'border-[#3b82f6]/25 bg-[#3b82f6]/10 text-[#60a5fa] group-hover:border-[#3b82f6]/45'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <span className="font-mono text-[0.7rem] text-[#8594ab]">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="font-display text-lg font-semibold text-[#f1f5f9]">
                  {category.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#a3b1c6]">
                  {category.note}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2 pt-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-white/10 bg-[#070d1d]/80 px-3 py-1.5 text-[0.8125rem] font-medium text-[#e2e8f0] transition-colors group-hover:border-white/18"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
