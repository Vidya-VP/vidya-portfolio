import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import { Reveal } from './Reveal'
import { profile } from '../data/portfolio'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const initialForm = { name: '', email: '', message: '' }

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).'
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please share a message of at least 10 characters.'
  }
  return errors
}

function fallbackCopy(text) {
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.setAttribute('readonly', '')
  textarea.style.position = 'fixed'
  textarea.style.top = '-9999px'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.select()
  textarea.setSelectionRange(0, textarea.value.length)

  let ok = false
  try {
    ok = document.execCommand('copy')
  } finally {
    document.body.removeChild(textarea)
  }

  if (!ok) throw new Error('Copy command failed')
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [copied, setCopied] = useState(false)
  const copyTimer = useRef(null)
  const formRef = useRef(null)

  useEffect(() => {
    return () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current)
    }
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => {
      if (!prev[name]) return prev
      const next = { ...prev }
      delete next[name]
      return next
    })
    if (status === 'success') setStatus('idle')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus('idle')
      const firstField = Object.keys(nextErrors)[0]
      formRef.current?.querySelector(`[name="${firstField}"]`)?.focus()
      return
    }

    const subject = encodeURIComponent(`Portfolio contact — ${form.name.trim()}`)
    const body = encodeURIComponent(
      `${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`,
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setStatus('success')
  }

  const copyEmail = async () => {
    let success = false

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email)
        success = true
      }
    } catch {
      success = false
    }

    if (!success) {
      try {
        fallbackCopy(profile.email)
        success = true
      } catch {
        success = false
      }
    }

    if (!success) {
      window.location.href = `mailto:${profile.email}`
      return
    }

    setCopied(true)
    if (copyTimer.current) window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopied(false), 2000)
  }

  const contactCards = [
    {
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
      copy: true,
      span: true,
      external: false,
      accent: 'cyan',
    },
    {
      label: 'Phone',
      value: profile.phone,
      href: `tel:+91${profile.phoneRaw}`,
      icon: Phone,
      external: false,
      accent: 'violet',
    },
    {
      label: 'Location',
      value: profile.location,
      href: null,
      icon: MapPin,
      external: false,
      accent: 'cyan',
    },
    {
      label: 'LinkedIn',
      value: 'vidya-patil',
      href: profile.linkedin,
      icon: LinkedinIcon,
      external: true,
      accent: 'violet',
    },
    {
      label: 'GitHub',
      value: 'Vidya-VP',
      href: profile.github,
      icon: GithubIcon,
      external: true,
      accent: 'cyan',
      span: true,
    },
  ]

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-violet-600/[0.08] blur-[140px]" />
        <div className="absolute bottom-0 left-[-8%] h-[320px] w-[320px] rounded-full bg-cyan-500/[0.07] blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Let's build something worth shipping."
              description="Open to entry-level software development and analytics roles. Have a project, a role, or just an idea? My inbox is always open."
            />

            <div className="mt-8 grid gap-2.5 sm:grid-cols-2">
              {contactCards.map((card) => {
                const Icon = card.icon
                const accentClasses =
                  card.accent === 'violet'
                    ? 'border-violet-400/20 bg-violet-400/[0.08] text-violet-300'
                    : 'border-cyan-400/20 bg-cyan-400/[0.08] text-cyan-300'

                const inner = (
                  <>
                    <span
                      className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl border ${accentClasses}`}
                    >
                      <Icon size={15} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-slate-600">
                        {card.label}
                      </span>
                      <span className="mt-0.5 block truncate text-[12.5px] text-slate-300">
                        {card.value}
                      </span>
                    </span>
                    {card.copy ? (
                      <button
                        type="button"
                        onClick={copyEmail}
                        className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/[0.08] bg-ink-900/40 text-slate-500 transition-colors hover:border-cyan-400/30 hover:text-cyan-300"
                        aria-label={copied ? 'Email copied' : 'Copy email address'}
                        title={copied ? 'Copied!' : 'Copy email'}
                      >
                        {copied ? (
                          <Check size={14} className="text-emerald-400" />
                        ) : (
                          <Copy size={13} />
                        )}
                      </button>
                    ) : card.href ? (
                      <ArrowUpRight
                        size={14}
                        className="shrink-0 text-slate-600 transition-colors group-hover:text-cyan-300"
                      />
                    ) : null}
                  </>
                )

                return (
                  <Reveal key={card.label} delay={0.05} className={card.span ? 'sm:col-span-2' : ''}>
                    {card.copy ? (
                      <div className="group relative flex h-full items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3.5 transition-all duration-200 hover:border-cyan-400/25 hover:bg-white/[0.04]">
                        <a
                          href={card.href}
                          className="absolute inset-0 rounded-2xl"
                          aria-label={`Send an email to ${profile.email}`}
                        />
                        {inner}
                      </div>
                    ) : card.href ? (
                      <a
                        href={card.href}
                        target={card.external ? '_blank' : undefined}
                        rel={card.external ? 'noreferrer' : undefined}
                        className="group flex h-full items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3.5 transition-all duration-200 hover:border-cyan-400/25 hover:bg-white/[0.04]"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="flex h-full items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3.5">
                        {inner}
                      </div>
                    )}
                  </Reveal>
                )
              })}
            </div>

            <Reveal delay={0.15}>
              <p className="mt-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-600">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                Based in Bengaluru · open to remote &amp; hybrid
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1} y={30}>
            <div className="glass-strong relative overflow-hidden rounded-3xl p-6 shadow-[0_40px_100px_-45px_rgba(0,0,0,0.95)] sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl"
              />

              <div className="relative flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                    Send a message
                  </h3>
                  <p className="mt-1 text-[12.5px] text-slate-500">
                    I usually reply within 24–48 hours.
                  </p>
                </div>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.07] text-cyan-300">
                  <Send size={15} />
                </span>
              </div>

              {status === 'success' ? (
                <div className="relative mt-5 flex gap-3 rounded-2xl border border-emerald-400/25 bg-emerald-400/[0.07] p-4">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-400" />
                  <div className="text-[12.5px] leading-relaxed text-emerald-100/90">
                    <p className="font-semibold text-emerald-300">Message ready to send</p>
                    <p className="mt-1 text-emerald-100/70">
                      Your email app should be opening with the message filled in. If it
                      didn&apos;t, email me directly at{' '}
                      <a
                        href={`mailto:${profile.email}`}
                        className="font-medium text-emerald-300 underline decoration-emerald-400/40 underline-offset-2"
                      >
                        {profile.email}
                      </a>
                      .
                    </p>
                  </div>
                </div>
              ) : null}

              <form ref={formRef} onSubmit={handleSubmit} noValidate className="relative mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-slate-400"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={`input-field ${errors.name ? 'input-error' : ''}`}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name ? (
                    <p id="name-error" role="alert" className="mt-1.5 text-[11px] text-red-400">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-slate-400"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`input-field ${errors.email ? 'input-error' : ''}`}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email ? (
                    <p id="email-error" role="alert" className="mt-1.5 text-[11px] text-red-400">
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-slate-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about the role, project, or idea…"
                    className={`input-field resize-none ${errors.message ? 'input-error' : ''}`}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                  />
                  {errors.message ? (
                    <p id="message-error" role="alert" className="mt-1.5 text-[11px] text-red-400">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <button type="submit" className="btn-primary group w-full">
                  Send message
                  <Send
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>

                <p className="flex items-center justify-center gap-1.5 text-center text-[10.5px] text-slate-600">
                  <Mail size={11} />
                  Opens your email client — no data is stored on this site.
                </p>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
