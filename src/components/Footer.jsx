import { ArrowUp, Mail } from 'lucide-react'
import { navLinks, profile } from '../data/portfolioData'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#04060c]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-14 lg:px-10">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          {/* Brand */}
          <div className="max-w-md">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-[#f1f5f9]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#0b1224] font-display text-sm font-bold text-accent-gradient">
                {profile.monogram}
              </span>
              <span className="font-display text-base font-semibold tracking-[-0.02em]">
                {profile.fullName}
              </span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-[#a3b1c6]">
              {profile.tagline}
            </p>
          </div>

          {/* Nav links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-sm text-[#a3b1c6] transition-colors hover:text-[#f8fafc]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social links & back to top */}
          <div className="flex items-center gap-2.5">
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#a3b1c6] transition-colors hover:border-[#60a5fa]/40 hover:text-[#f8fafc]"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#a3b1c6] transition-colors hover:border-[#60a5fa]/40 hover:text-[#f8fafc]"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profile.contact.email}`}
              aria-label={`Email ${profile.contact.email}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#a3b1c6] transition-colors hover:border-[#60a5fa]/40 hover:text-[#f8fafc]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-[#cbd5e1] transition-colors hover:border-[#60a5fa]/50 hover:text-white"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-[#8594ab] sm:flex-row sm:items-center">
          <p>&copy; {CURRENT_YEAR} {profile.fullName}. All rights reserved.</p>
          <p className="font-mono text-[0.7rem]">
            {profile.collegeShort} · B.Tech CSE (AI &amp; ML) · {profile.duration}
          </p>
        </div>
      </div>
    </footer>
  )
}
