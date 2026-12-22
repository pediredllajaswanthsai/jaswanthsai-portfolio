import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Info,
  Mail,
  Phone,
  Send,
} from 'lucide-react'
import { profile } from '../data/portfolioData'
import { EASE_PREMIUM, handleSpotlightMove } from '../utils/motion'
import { Reveal, SectionHeader } from './MotionPrimitives'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

const FORM_ENDPOINT = import.meta.env.VITE_CONTACT_FORM_ENDPOINT?.trim() || ''

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

function validateForm(values) {
  const errors = {}
  if (!values.name.trim()) {
    errors.name = 'Please enter your name.'
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject.'
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please write a short message (at least 10 characters).'
  }
  return errors
}

function buildMailtoUrl(values) {
  const subject = encodeURIComponent(values.subject.trim())
  const body = encodeURIComponent(
    `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
  )
  return `mailto:${profile.contact.email}?subject=${subject}&body=${body}`
}

export default function Contact() {
  const [formData, setFormData] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [copiedField, setCopiedField] = useState('')
  const [status, setStatus] = useState(null) // { type: 'mailto' | 'success' | 'error', message: string, mailtoHref?: string }
  const [submitting, setSubmitting] = useState(false)

  const handleCopy = async (value, field) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value)
        setCopiedField(field)
        window.setTimeout(() => {
          setCopiedField((curr) => (curr === field ? '' : curr))
        }, 2000)
      }
    } catch {
      // Clipboard API may be blocked in restricted contexts; fail quietly.
    }
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const validationErrors = validateForm(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatus(null)
      const firstInvalidKey = ['name', 'email', 'subject', 'message'].find(
        (key) => validationErrors[key]
      )
      if (firstInvalidKey) {
        document.getElementById(`contact-${firstInvalidKey}`)?.focus()
      }
      return
    }

    setErrors({})

    // Genuine API submission when an endpoint is configured via env var.
    if (FORM_ENDPOINT) {
      setSubmitting(true)
      setStatus(null)
      try {
        const response = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: formData.name.trim(),
            email: formData.email.trim(),
            subject: formData.subject.trim(),
            message: formData.message.trim(),
          }),
        })

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        setStatus({
          type: 'success',
          message:
            'Your message has been submitted successfully. Thank you for reaching out.',
        })
        setFormData(initialForm)
      } catch {
        const fallbackHref = buildMailtoUrl(formData)
        setStatus({
          type: 'error',
          message:
            'Could not submit the form directly right now. You can send your message using your email client instead.',
          mailtoHref: fallbackHref,
        })
      } finally {
        setSubmitting(false)
      }
      return
    }

    // Honest mailto fallback when no backend/form service is configured.
    const mailtoHref = buildMailtoUrl(formData)
    const anchor = document.createElement('a')
    anchor.href = mailtoHref
    anchor.style.display = 'none'
    document.body.appendChild(anchor)
    anchor.click()
    document.body.removeChild(anchor)

    setStatus({
      type: 'mailto',
      message:
        'No backend mail service is configured on this site, so your default email app was prompted with a pre-filled draft. Please send the email from your mail app—if it did not open, use the direct link below or copy the address.',
      mailtoHref,
    })
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative border-t border-white/[0.06] py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="07"
          eyebrow="Contact"
          title={
            <span id="contact-heading">
              Let&apos;s start a{' '}
              <span className="text-accent-gradient">conversation.</span>
            </span>
          }
          description="Open to learning opportunities, student collaborations, internships, and technical conversations."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Direct contact details */}
          <Reveal delay={0.08} className="space-y-4 lg:col-span-5">
            {/* Email Card */}
            <div className="glass-panel rounded-2xl p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#3b82f6]/25 bg-[#3b82f6]/10 text-[#60a5fa]">
                    <Mail className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[0.7rem] tracking-[0.14em] text-[#8594ab] uppercase">
                      Email
                    </p>
                    <a
                      href={`mailto:${profile.contact.email}`}
                      className="mt-1 block break-all text-sm font-medium text-[#f1f5f9] transition-colors hover:text-[#60a5fa] sm:text-[0.9375rem]"
                    >
                      {profile.contact.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(profile.contact.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#a3b1c6] transition-colors hover:border-white/25 hover:text-[#f8fafc]"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              {copiedField === 'email' && (
                <p className="mt-2 font-mono text-[0.7rem] text-emerald-300" role="status">
                  Email copied to clipboard
                </p>
              )}
            </div>

            {/* Phone Card */}
            <div className="glass-panel rounded-2xl p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#8b5cf6]/25 bg-[#8b5cf6]/10 text-[#a78bfa]">
                    <Phone className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[0.7rem] tracking-[0.14em] text-[#8594ab] uppercase">
                      Phone
                    </p>
                    <a
                      href={`tel:${profile.contact.phoneHref}`}
                      className="mt-1 block text-sm font-medium text-[#f1f5f9] tabular-nums transition-colors hover:text-[#a78bfa] sm:text-[0.9375rem]"
                    >
                      {profile.contact.phone}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(profile.contact.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#a3b1c6] transition-colors hover:border-white/25 hover:text-[#f8fafc]"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              {copiedField === 'phone' && (
                <p className="mt-2 font-mono text-[0.7rem] text-emerald-300" role="status">
                  Phone number copied to clipboard
                </p>
              )}
            </div>

            {/* Social Profile Links */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onMouseMove={handleSpotlightMove}
                className="spotlight-card group flex items-center justify-between rounded-2xl p-4"
              >
                <div className="flex items-center gap-3">
                  <LinkedinIcon className="h-5 w-5 text-[#60a5fa]" />
                  <div>
                    <p className="text-sm font-semibold text-[#f1f5f9]">LinkedIn</p>
                    <p className="text-xs text-[#8594ab]">View profile</p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-[#8594ab] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#60a5fa]"
                  aria-hidden="true"
                />
              </a>

              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                onMouseMove={handleSpotlightMove}
                className="spotlight-card group flex items-center justify-between rounded-2xl p-4"
              >
                <div className="flex items-center gap-3">
                  <GithubIcon className="h-5 w-5 text-[#a78bfa]" />
                  <div>
                    <p className="text-sm font-semibold text-[#f1f5f9]">GitHub</p>
                    <p className="text-xs text-[#8594ab]">Code profile</p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-[#8594ab] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#a78bfa]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal delay={0.14} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-2xl p-6 sm:p-8"
              aria-label="Send a message"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
                <h3 className="font-display text-lg font-semibold text-[#f1f5f9]">
                  Send a Message
                </h3>
                <span className="font-mono text-[0.7rem] text-[#8594ab]">
                  {FORM_ENDPOINT ? 'Direct submission enabled' : 'Opens email draft (mailto)'}
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-medium tracking-wide text-[#cbd5e1] uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className={`w-full rounded-xl border bg-[#060b17]/90 px-4 py-3 text-sm text-[#f1f5f9] placeholder:text-[#64748b] transition-colors focus:border-[#60a5fa] focus:outline-none ${
                      errors.name ? 'border-rose-400/60' : 'border-white/12 hover:border-white/22'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 text-xs text-rose-300"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-medium tracking-wide text-[#cbd5e1] uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className={`w-full rounded-xl border bg-[#060b17]/90 px-4 py-3 text-sm text-[#f1f5f9] placeholder:text-[#64748b] transition-colors focus:border-[#60a5fa] focus:outline-none ${
                      errors.email ? 'border-rose-400/60' : 'border-white/12 hover:border-white/22'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 text-xs text-rose-300"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-medium tracking-wide text-[#cbd5e1] uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="What would you like to discuss?"
                  className={`w-full rounded-xl border bg-[#060b17]/90 px-4 py-3 text-sm text-[#f1f5f9] placeholder:text-[#64748b] transition-colors focus:border-[#60a5fa] focus:outline-none ${
                    errors.subject ? 'border-rose-400/60' : 'border-white/12 hover:border-white/22'
                  }`}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="mt-1.5 text-xs text-rose-300"
                  >
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-medium tracking-wide text-[#cbd5e1] uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Write your message here..."
                  className={`w-full resize-y rounded-xl border bg-[#060b17]/90 px-4 py-3 text-sm leading-relaxed text-[#f1f5f9] placeholder:text-[#64748b] transition-colors focus:border-[#60a5fa] focus:outline-none ${
                    errors.message ? 'border-rose-400/60' : 'border-white/12 hover:border-white/22'
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 text-xs text-rose-300"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {status && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: EASE_PREMIUM }}
                  role="status"
                  className={`mt-5 flex items-start gap-3 rounded-xl border p-4 text-sm leading-relaxed ${
                    status.type === 'success'
                      ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200'
                      : status.type === 'error'
                        ? 'border-rose-400/30 bg-rose-500/10 text-rose-200'
                        : 'border-[#60a5fa]/30 bg-[#2563eb]/10 text-[#dbeafe]'
                  }`}
                >
                  {status.type === 'success' ? (
                    <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : status.type === 'error' ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <div>
                    <p>{status.message}</p>
                    {status.mailtoHref && (
                      <a
                        href={status.mailtoHref}
                        className="mt-2 inline-flex items-center gap-1 font-medium text-[#93c5fd] underline decoration-[#93c5fd]/40 underline-offset-4 hover:text-white"
                      >
                        Open email draft manually
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </motion.div>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {submitting
                      ? 'Sending...'
                      : FORM_ENDPOINT
                        ? 'Send Message'
                        : 'Compose Email'}
                  </span>
                </button>

                <p className="text-xs text-[#8594ab]">
                  Or email directly at{' '}
                  <a
                    href={`mailto:${profile.contact.email}`}
                    className="text-[#cbd5e1] underline decoration-white/25 underline-offset-2 hover:text-[#60a5fa]"
                  >
                    {profile.contact.email}
                  </a>
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
