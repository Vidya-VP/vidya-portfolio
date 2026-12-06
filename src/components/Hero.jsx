import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Download, MapPin } from 'lucide-react'
import Hero3DFallback from './Hero3DFallback'
import { profile, resumeUrl, techMarquee } from '../data/portfolio'
import { GithubIcon, LinkedinIcon } from './BrandIcons'
import { EASE } from './Reveal'
import { usePrefersReducedMotion } from '../hooks/useMediaQuery'

const Hero3D = lazy(() => import('./Hero3D'))

const badges = [
  {
    label: 'React.js',
    dot: 'bg-cyan-400 shadow-[0_0_8px_2px_rgba(34,211,238,0.5)]',
    position: 'left-0 top-[10%] lg:left-[-2%] lg:top-[16%]',
    delay: 0,
    duration: 5.2,
  },
  {
    label: 'Python',
    dot: 'bg-violet-400 shadow-[0_0_8px_2px_rgba(167,139,250,0.5)]',
    position: 'right-0 top-[16%] lg:right-[-2%] lg:top-[12%]',
    delay: 0.6,
    duration: 6,
  },
  {
    label: 'FastAPI',
    dot: 'bg-teal-300 shadow-[0_0_8px_2px_rgba(94,234,212,0.5)]',
    position: 'bottom-[24%] left-[2%] lg:bottom-[22%] lg:left-[4%]',
    delay: 1.1,
    duration: 5.6,
  },
  {
    label: 'PostgreSQL',
    dot: 'bg-indigo-400 shadow-[0_0_8px_2px_rgba(129,140,248,0.5)]',
    position: 'bottom-[18%] right-[2%] lg:bottom-[26%] lg:right-[2%]',
    delay: 0.3,
    duration: 6.4,
  },
]

function FloatingBadge({ label, dot, position, delay, duration }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.8 + delay, ease: EASE }}
      className={`pointer-events-none absolute z-20 hidden md:block ${position}`}
      aria-hidden="true"
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration, repeat: Infinity, ease: 'easeInOut', delay }}
        className="glass flex items-center gap-2 rounded-full px-3.5 py-2 text-[11px] font-medium text-slate-200 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.9)]"
      >
        <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
        {label}
      </motion.div>
    </motion.div>
  )
}

function TechMarquee() {
  const items = [...techMarquee, ...techMarquee]

  return (
    <div
      className="relative z-10 mt-6 border-y border-white/[0.06] bg-white/[0.015] py-3.5 sm:mt-10"
      aria-hidden="true"
    >
      <div className="marquee-mask overflow-hidden">
        <div className="flex w-max animate-marquee items-center">
          {items.map((tech, index) => (
            <span
              key={`${tech}-${index}`}
              className="flex items-center gap-3 pr-8 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500 sm:text-[11px]"
            >
              <span className="h-1 w-1 rounded-full bg-gradient-to-r from-cyan-400 to-violet-400" />
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  const reduceMotion = usePrefersReducedMotion()

  const handleScroll = (event, target) => {
    event.preventDefault()
    document.querySelector(target)?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pb-0 pt-28 sm:pt-32 lg:pt-20"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 right-[-12%] h-[560px] w-[560px] rounded-full bg-cyan-500/[0.09] blur-[130px]" />
        <div className="absolute bottom-[-10%] left-[-12%] h-[460px] w-[460px] rounded-full bg-violet-600/[0.1] blur-[130px]" />
        <div className="absolute left-1/2 top-1/3 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-teal-400/[0.05] blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-4 px-5 sm:px-8 lg:grid-cols-[1.04fr_0.96fr] lg:gap-0">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-[11px] font-medium tracking-wide text-slate-300">
              Available for entry-level opportunities
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: EASE }}
            className="mt-6 font-display font-bold tracking-[-0.03em]"
          >
            <span className="block text-2xl font-medium tracking-tight text-slate-400 sm:text-3xl">
              Hi, I&apos;m
            </span>
            <span className="text-gradient mt-1 block text-[2.9rem] leading-[1.02] sm:text-6xl xl:text-[4.7rem]">
              Vidya Patil
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: EASE }}
            className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2"
          >
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.26em] text-cyan-300 sm:text-[11px]">
              <span className="h-px w-6 bg-cyan-400/60" />
              {profile.role}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
              <MapPin size={13} className="text-slate-600" />
              {profile.location}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease: EASE }}
            className="mt-5 max-w-xl text-[15px] leading-relaxed text-slate-400 sm:text-base"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease: EASE }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              onClick={(event) => handleScroll(event, '#projects')}
              className="btn-primary group"
            >
              View Projects
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <a
              href="#contact"
              onClick={(event) => handleScroll(event, '#contact')}
              className="btn-ghost"
            >
              Contact Me
            </a>
            <a
              href={resumeUrl}
              download="Vidya_Patil_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-400/[0.06] px-4 py-2.5 text-xs font-medium text-violet-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/50 hover:bg-violet-400/[0.12] hover:text-white"
              title="Download Vidya's resume (PDF)"
            >
              <Download size={15} />
              Download Resume
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-white"
            >
              <GithubIcon size={15} />
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400/40 hover:bg-violet-400/10 hover:text-white"
            >
              <LinkedinIcon size={15} />
              LinkedIn
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: EASE }}
            className="mt-9 grid max-w-md grid-cols-3 gap-4 border-t border-white/[0.07] pt-5"
          >
            {[
              { value: 'BCA', label: 'Graduate' },
              { value: '3', label: 'Projects' },
              { value: '7.79', label: 'CGPA' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-xl font-semibold text-white sm:text-2xl">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-slate-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: EASE }}
          className="relative mx-auto h-[330px] w-full max-w-[560px] sm:h-[430px] lg:h-[610px] lg:max-w-none"
        >
          <div aria-hidden="true" className="absolute inset-0 grid place-items-center">
            <div className="h-[72%] w-[72%] rounded-full bg-[radial-gradient(circle,rgba(6,182,212,0.18),rgba(139,92,246,0.08)_45%,transparent_68%)] blur-2xl" />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-[10%] rounded-full border border-white/[0.05]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-[17%] rounded-full border border-dashed border-cyan-400/[0.12]"
          />

          <Suspense fallback={<Hero3DFallback animate={false} />}>
            <Hero3D />
          </Suspense>

          {badges.map((badge) => (
            <FloatingBadge key={badge.label} {...badge} />
          ))}
        </motion.div>
      </div>

      <TechMarquee />
    </section>
  )
}
