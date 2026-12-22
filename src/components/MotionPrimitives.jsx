import { motion } from 'framer-motion'
import { EASE_PREMIUM, VIEWPORT_CONFIG } from '../utils/motion'

export function Reveal({ children, delay = 0, y = 20, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: 0.62, delay, ease: EASE_PREMIUM }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeader({ index, eyebrow, title, description, className = '' }) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 0.5, ease: EASE_PREMIUM }}
        className="mb-4 flex items-center gap-3"
      >
        <span className="font-mono text-xs tracking-[0.16em] text-[#60a5fa] uppercase">
          {index}
        </span>
        <span className="h-px w-8 bg-white/15" aria-hidden="true" />
        <span className="font-mono text-xs tracking-[0.16em] text-[#8594ab] uppercase">
          {eyebrow}
        </span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 0.6, delay: 0.06, ease: EASE_PREMIUM }}
        className="text-3xl font-semibold tracking-[-0.03em] text-[#f1f5f9] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]"
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.6, delay: 0.12, ease: EASE_PREMIUM }}
          className="mt-4 text-base leading-relaxed text-[#a3b1c6] sm:text-[1.0625rem]"
        >
          {description}
        </motion.p>
      )}
    </div>
  )
}
