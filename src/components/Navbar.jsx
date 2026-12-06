import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Download, Menu, X } from 'lucide-react'
import { navLinks, profile, resumeUrl } from '../data/portfolio'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const reduceMotion = usePrefersReducedMotion()
  const pendingHref = useRef(null)

  const scrollToHash = (href) => {
    const target = document.querySelector(href)
    if (!target) return
    const top = window.scrollY + target.getBoundingClientRect().top - 88
    window.scrollTo({
      top: Math.max(top, 0),
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  const handleNavClick = (event, href) => {
    event.preventDefault()
    window.history.replaceState(null, '', href)

    if (open) {
      // The menu's height animation makes Framer Motion suspend and restore
      // scroll position, so wait until the exit animation finishes.
      pendingHref.current = href
      setOpen(false)
      return
    }

    scrollToHash(href)
  }

  const handleMenuExitComplete = () => {
    const href = pendingHref.current
    pendingHref.current = null
    if (href) scrollToHash(href)
  }

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24)

      let current = 'home'
      for (const link of navLinks) {
        const el = document.getElementById(link.id)
        if (el && el.getBoundingClientRect().top <= 150) current = link.id
      }
      setActive(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <motion.header
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-2.5' : 'py-4 sm:py-6'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <nav
          aria-label="Primary"
          className={`flex items-center justify-between rounded-2xl px-3 transition-all duration-300 sm:px-4 ${
            scrolled
              ? 'glass py-2 shadow-[0_18px_50px_-25px_rgba(0,0,0,0.9)]'
              : 'border border-transparent py-1.5'
          }`}
        >
          <a
            href="#home"
            onClick={(event) => handleNavClick(event, '#home')}
            className="group flex items-center gap-2.5"
            aria-label="Vidya Patil — home"
          >
            <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-cyan-400 via-cyan-500 to-violet-500 font-display text-[13px] font-bold text-ink-950 shadow-[0_0_22px_-4px_rgba(6,182,212,0.8)]">
              VP
              <span className="absolute inset-0 bg-white/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </span>
            <span className="font-display text-[15px] font-semibold tracking-tight text-slate-100">
              vidya<span className="text-cyan-400">.</span>dev
            </span>
          </a>

          <div className="hidden items-center gap-0.5 rounded-full border border-white/[0.06] bg-white/[0.02] p-1 md:flex">
            {navLinks.map((link) => {
              const isActive = active === link.id
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(event) => handleNavClick(event, link.href)}
                  className={`nav-link relative z-10 ${isActive ? 'text-white' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 -z-10 rounded-full border border-cyan-400/20 bg-white/[0.06]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  {link.label}
                </a>
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={resumeUrl}
              download="Vidya_Patil_Resume.pdf"
              className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-slate-100 transition-all duration-200 hover:border-cyan-400/40 hover:bg-cyan-400/10 lg:inline-flex"
              title="Download Vidya's resume (PDF)"
            >
              Resume
              <Download size={14} className="text-cyan-300" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="icon-btn h-10 w-10 md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        <AnimatePresence initial={false} onExitComplete={handleMenuExitComplete}>
          {open ? (
            <motion.div
              id="mobile-menu"
              key="mobile-menu"
              initial={{ opacity: 0, height: 0, y: -8 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden md:hidden"
            >
              <div className="glass-strong mt-2 rounded-2xl p-3">
                <div className="grid gap-1">
                  {navLinks.map((link, index) => (
                    <a
                      key={link.id}
                      href={link.href}
                      onClick={(event) => handleNavClick(event, link.href)}
                      className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-colors ${
                        active === link.id
                          ? 'bg-white/[0.06] text-white'
                          : 'text-slate-400 hover:bg-white/[0.03] hover:text-slate-100'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-[10px] text-cyan-400/70">
                          0{index + 1}
                        </span>
                        {link.label}
                      </span>
                      <ArrowUpRight size={14} className="text-slate-600" />
                    </a>
                  ))}
                </div>

                <a
                  href={resumeUrl}
                  download="Vidya_Patil_Resume.pdf"
                  onClick={() => setOpen(false)}
                  className="mt-2 flex items-center justify-between rounded-xl border border-cyan-400/15 bg-cyan-400/[0.05] px-3 py-2.5 text-sm font-medium text-cyan-200 transition-colors hover:border-cyan-400/35 hover:bg-cyan-400/[0.09]"
                >
                  <span className="flex items-center gap-3">
                    <Download size={15} />
                    Download Resume
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-cyan-400/60">
                    PDF
                  </span>
                </a>

                <div className="mt-3 flex items-center justify-between border-t border-white/[0.07] px-1 pt-3">
                  <div className="flex items-center gap-2">
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noreferrer"
                      className="icon-btn h-9 w-9"
                      aria-label="GitHub profile"
                    >
                      <GithubIcon size={16} />
                    </a>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="icon-btn h-9 w-9"
                      aria-label="LinkedIn profile"
                    >
                      <LinkedinIcon size={16} />
                    </a>
                  </div>
                  <a
                    href={`mailto:${profile.email}`}
                    onClick={() => setOpen(false)}
                    className="btn-primary px-4 py-2 text-xs"
                  >
                    Contact me
                  </a>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}
