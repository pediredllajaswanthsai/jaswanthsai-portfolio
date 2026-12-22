import { motion } from 'framer-motion'
import { Award, ExternalLink } from 'lucide-react'
import { certifications } from '../data/portfolioData'
import { EASE_PREMIUM, VIEWPORT_CONFIG } from '../utils/motion'
import { SectionHeader } from './MotionPrimitives'

export default function Certifications() {
  const hasCertifications = certifications.length > 0

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative border-t border-white/[0.06] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="05"
          eyebrow="Certifications"
          title={
            <span id="certifications-heading">
              Credentials &amp; <span className="text-accent-gradient">achievements.</span>
            </span>
          }
        />

        {hasCertifications ? (
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((cert, idx) => (
              <motion.article
                key={cert.id || cert.title}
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
                <Award className="h-5 w-5 text-[#60a5fa]" aria-hidden="true" />
                <h3 className="mt-4 font-display text-base font-semibold text-[#f1f5f9]">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm text-[#a3b1c6]">{cert.issuer}</p>
                {cert.date && (
                  <p className="mt-2 font-mono text-xs text-[#8594ab]">{cert.date}</p>
                )}
                {cert.url && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#60a5fa] hover:text-[#93c5fd]"
                  >
                    <span>Verify credential</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </motion.article>
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.58, delay: 0.08, ease: EASE_PREMIUM }}
            className="mt-12 rounded-2xl border border-dashed border-white/15 bg-gradient-to-br from-[#0b1020]/70 to-[#080d1a]/50 px-6 py-12 text-center sm:px-10 sm:py-14"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/12 bg-[#0d152a] text-[#a78bfa]">
              <Award className="h-5 w-5" aria-hidden="true" />
            </div>

            <h3 className="mt-5 font-display text-lg font-semibold text-[#f1f5f9] sm:text-xl">
              No verified certificates listed yet
            </h3>

            <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-[#a3b1c6] sm:text-[0.95rem]">
              Certifications and achievements will be added as I progress.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  )
}
