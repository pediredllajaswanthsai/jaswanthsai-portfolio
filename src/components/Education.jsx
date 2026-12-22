import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { GraduationCap, Calendar, Sparkles } from 'lucide-react'
import { educationTimeline } from '../data/portfolioData'
import { EASE_PREMIUM, VIEWPORT_CONFIG } from '../utils/motion'
import { SectionHeader } from './MotionPrimitives'

export default function Education() {
  const timelineRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 55%'],
  })

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0.15, 1])

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative border-t border-white/[0.06] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="04"
          eyebrow="Education"
          title={
            <span id="education-heading">
              Academic <span className="text-accent-gradient">journey.</span>
            </span>
          }
          description="Undergraduate engineering path focused on Computer Science, Artificial Intelligence, and Machine Learning."
        />

        <div ref={timelineRef} className="relative mt-14 max-w-3xl pl-8 sm:pl-12">
          {/* Base vertical rail */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[11px] w-px bg-white/[0.1] sm:left-[15px]"
          />

          {/* Scroll-animated gradient spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute top-3 bottom-3 left-[11px] w-px origin-top bg-gradient-to-b from-[#60a5fa] via-[#818cf8] to-[#8b5cf6] sm:left-[15px]"
          />

          <div className="space-y-8">
            {educationTimeline.map((entry, idx) => (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.1,
                  ease: EASE_PREMIUM,
                }}
                className="relative"
              >
                {/* Node dot */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-8 flex h-6 w-6 items-center justify-center rounded-full border border-[#60a5fa]/50 bg-[#05070e] shadow-[0_0_0_4px_#05070e] sm:-left-12 sm:h-8 sm:w-8"
                >
                  <GraduationCap
                    className="h-3.5 w-3.5 text-[#60a5fa] sm:h-4 sm:w-4"
                    aria-hidden="true"
                  />
                </span>

                <div className="glass-panel rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#60a5fa]/30 bg-[#2563eb]/15 px-3 py-1 font-mono text-xs text-[#93c5fd]">
                      <Calendar className="h-3 w-3" aria-hidden="true" />
                      {entry.period}
                    </span>

                    <span className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-mono text-[0.7rem] text-emerald-300">
                      {entry.status}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold text-[#f1f5f9] sm:text-2xl">
                    {entry.degree}
                  </h3>

                  <p className="mt-1.5 text-base font-medium text-[#cbd5e1]">
                    {entry.institution}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-3">
                    <div className="rounded-xl border border-white/10 bg-[#070d1d]/80 px-3.5 py-2">
                      <span className="block font-mono text-[0.65rem] tracking-wider text-[#8594ab] uppercase">
                        Current Standing
                      </span>
                      <span className="mt-0.5 block text-sm font-medium text-[#f1f5f9]">
                        {entry.detail}
                      </span>
                    </div>

                    <div className="rounded-xl border border-dashed border-white/16 bg-white/[0.02] px-3.5 py-2">
                      <span className="block font-mono text-[0.65rem] tracking-wider text-[#8594ab] uppercase">
                        CGPA (Editable)
                      </span>
                      <span className="mt-0.5 block text-sm font-medium text-[#cbd5e1]">
                        {entry.cgpa ?? 'To be updated'}
                      </span>
                    </div>
                  </div>

                  {entry.highlights?.length > 0 && (
                    <ul className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-5">
                      {entry.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#a3b1c6]"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#60a5fa]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.article>
            ))}

            {/* Expected Graduation milestone */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE_PREMIUM }}
              className="relative"
            >
              <span
                aria-hidden="true"
                className="absolute top-3 -left-8 flex h-6 w-6 items-center justify-center rounded-full border border-[#a78bfa]/40 bg-[#05070e] shadow-[0_0_0_4px_#05070e] sm:-left-12 sm:h-8 sm:w-8"
              >
                <Sparkles
                  className="h-3.5 w-3.5 text-[#a78bfa]"
                  aria-hidden="true"
                />
              </span>

              <div className="rounded-2xl border border-dashed border-white/14 bg-white/[0.02] px-5 py-4">
                <p className="font-mono text-xs tracking-wider text-[#a78bfa] uppercase">
                  2029 · Next Milestone
                </p>
                <p className="mt-1 text-sm text-[#a3b1c6]">
                  Expected completion of B.Tech in Computer Science and Engineering (AI &amp; ML).
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
