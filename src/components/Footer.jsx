import { ArrowUp } from 'lucide-react'
import { navLinks, profile } from '../data/portfolio'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/[0.07]">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 font-display text-[11px] font-bold text-ink-950">
                VP
              </span>
              <span className="font-display text-sm font-semibold text-slate-100">
                Vidya Patil
              </span>
            </a>
            <p className="mt-3 max-w-sm text-[12px] leading-relaxed text-slate-500">
              Software Developer · building full-stack web applications, AI retrieval
              workflows, and data analytics solutions.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="text-[12px] text-slate-500 transition-colors hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="icon-btn h-9 w-9"
              aria-label="GitHub profile"
            >
              <GithubIcon size={15} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="icon-btn h-9 w-9"
              aria-label="LinkedIn profile"
            >
              <LinkedinIcon size={15} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="icon-btn h-9 w-9"
              aria-label="Send an email"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
            <a
              href="#home"
              className="icon-btn h-9 w-9"
              aria-label="Back to top"
              title="Back to top"
            >
              <ArrowUp size={15} />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/[0.06] pt-5 text-[10.5px] text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Vidya Patil. All rights reserved.</p>
          <p className="font-mono">
            Built with React · Three.js · Tailwind CSS · Framer Motion
          </p>
        </div>
      </div>
    </footer>
  )
}
