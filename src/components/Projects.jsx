import { motion } from 'framer-motion'
import { ExternalLink, FileCode2, ImagePlus } from 'lucide-react'
import { projects } from '../data/portfolioData'
import {
  EASE_PREMIUM,
  VIEWPORT_CONFIG,
  handleSpotlightMove,
} from '../utils/motion'
import { Reveal, SectionHeader } from './MotionPrimitives'
import { GithubIcon } from './SocialIcons'

export function ProjectCard({ project, index }) {
  const {
    slotLabel,
    isPlaceholder,
    title,
    description,
    techStack = [],
    image,
    imageAlt,
    githubUrl,
    liveUrl,
  } = project

  const hasGithub = Boolean(githubUrl)
  const hasLive = Boolean(liveUrl)

  return (
    <motion.article
      onMouseMove={handleSpotlightMove}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{
        duration: 0.58,
        delay: index * 0.08,
        ease: EASE_PREMIUM,
      }}
      whileHover={{ y: -5 }}
      className={`spotlight-card group flex h-full flex-col rounded-2xl p-4 sm:p-5 ${
        isPlaceholder ? 'border-dashed border-white/16' : ''
      }`}
    >
      {/* Visual / Screenshot slot */}
      <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-xl border border-white/[0.08] bg-[#060b17]">
        {image ? (
          <img
            src={image}
            alt={imageAlt || `${title} screenshot`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="bg-architectural-grid relative flex h-full w-full flex-col items-center justify-center p-5 text-center">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(59,130,246,0.12),transparent_68%)]" />
            <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-dashed border-white/20 bg-[#0b1328]/80 text-[#8594ab] transition-colors group-hover:border-[#60a5fa]/40 group-hover:text-[#60a5fa]">
              <ImagePlus className="h-5 w-5" aria-hidden="true" />
            </div>
            <span className="relative mt-3 font-mono text-[0.7rem] tracking-[0.12em] text-[#a3b1c6] uppercase">
              Screenshot Placeholder
            </span>
            <span className="relative mt-1 text-[0.75rem] text-[#8594ab]">
              Add project image in portfolioData.js
            </span>
          </div>
        )}

        <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#05070e]/85 px-2.5 py-1 font-mono text-[0.66rem] tracking-[0.1em] text-[#cbd5e1] uppercase backdrop-blur-md">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isPlaceholder ? 'bg-[#8594ab]' : 'bg-[#60a5fa]'
            }`}
          />
          {isPlaceholder ? `${slotLabel} · Editable` : slotLabel || 'Project'}
        </div>
      </div>

      {/* Text content */}
      <div className="flex flex-1 flex-col px-1">
        <h3 className="font-display text-lg font-semibold leading-snug text-[#f1f5f9]">
          {title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#a3b1c6]">
          {description}
        </p>

        {/* Tech stack */}
        <ul className="mt-5 flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <li
              key={tech}
              className={`rounded-md px-2.5 py-1 font-mono text-[0.72rem] ${
                isPlaceholder
                  ? 'border border-dashed border-white/15 bg-white/[0.02] text-[#a3b1c6]'
                  : 'border border-[#60a5fa]/25 bg-[#2563eb]/10 text-[#93c5fd]'
              }`}
            >
              {tech}
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="mt-6 flex items-center gap-3 border-t border-white/[0.08] pt-4">
          {hasGithub ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#e2e8f0] transition-colors hover:text-[#60a5fa]"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs text-[#8594ab]">
              <GithubIcon className="h-3.5 w-3.5" />
              <span>GitHub pending</span>
            </span>
          )}

          <span className="h-3.5 w-px bg-white/12" aria-hidden="true" />

          {hasLive ? (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#60a5fa] transition-colors hover:text-[#93c5fd]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs text-[#8594ab]">
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Demo pending</span>
            </span>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative border-t border-white/[0.06] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="03"
          eyebrow="Projects"
          title={
            <span id="projects-heading">
              Project showcase —{' '}
              <span className="text-accent-gradient">ready for real builds.</span>
            </span>
          }
          description="No fabricated demos or mock screenshots. These reusable cards are intentionally left as editable placeholders so verified projects can be added cleanly as they are completed."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>

        <Reveal delay={0.18} className="mt-8">
          <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#0a1020]/60 px-5 py-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3 sm:items-center">
              <FileCode2
                className="mt-0.5 h-4 w-4 shrink-0 text-[#60a5fa] sm:mt-0"
                aria-hidden="true"
              />
              <p className="text-sm text-[#a3b1c6]">
                Each card supports title, description, tech stack, image, GitHub URL,
                and live demo link — editable in{' '}
                <code className="rounded bg-white/[0.07] px-1.5 py-0.5 font-mono text-[0.78rem] text-[#e2e8f0]">
                  src/data/portfolioData.js
                </code>
                .
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
