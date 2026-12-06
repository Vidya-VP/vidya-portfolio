import { ArrowUpRight, BarChart3, Bot, Users } from 'lucide-react'
import SectionHeading from './SectionHeading'
import TiltCard from './TiltCard'
import { Reveal, RevealStagger, revealItem } from './Reveal'
import { projects, profile } from '../data/portfolio'
import { GithubIcon } from './BrandIcons'
import { motion } from 'framer-motion'

const icons = {
  bot: Bot,
  chart: BarChart3,
  users: Users,
}

const accents = {
  cyan: {
    icon: 'border-cyan-400/20 bg-cyan-400/[0.08] text-cyan-300',
    glow: 'bg-cyan-500/[0.12]',
    rule: 'from-cyan-400/80',
    category: 'text-cyan-300/80',
  },
  violet: {
    icon: 'border-violet-400/20 bg-violet-400/[0.08] text-violet-300',
    glow: 'bg-violet-500/[0.12]',
    rule: 'from-violet-400/80',
    category: 'text-violet-300/80',
  },
}

function ProjectCard({ project, index }) {
  const Icon = icons[project.icon] ?? Bot
  const accent = accents[project.accent] ?? accents.cyan

  return (
    <motion.div variants={revealItem} className="h-full">
      <TiltCard
        max={6}
        className="glass flex h-full flex-col overflow-hidden rounded-3xl p-6 transition-colors duration-300 hover:border-white/[0.14] sm:p-7"
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full ${accent.glow} blur-3xl`}
        />
        <div
          aria-hidden="true"
          className={`absolute inset-x-8 top-0 h-px bg-gradient-to-r ${accent.rule} via-transparent to-transparent`}
        />

        <div className="relative flex items-center justify-between">
          <div
            className={`grid h-11 w-11 place-items-center rounded-2xl border ${accent.icon}`}
          >
            <Icon size={19} />
          </div>
          <span className="font-mono text-[11px] tracking-[0.2em] text-slate-600">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <p
          className={`relative mt-6 font-mono text-[9.5px] uppercase tracking-[0.2em] ${accent.category}`}
        >
          {project.category}
        </p>
        <h3 className="relative mt-2 font-display text-[19px] font-semibold leading-snug tracking-tight text-white">
          {project.title}
        </h3>

        <ul className="relative mt-4 flex-1 space-y-2.5">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2.5 text-[13px] leading-relaxed text-slate-400">
              <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-cyan-400/70" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <div className="relative mt-6 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <span key={tech} className="chip">
              {tech}
            </span>
          ))}
        </div>

        <div className="relative mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-600">
            {project.tech.length} technologies
          </span>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="group/link inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-400 transition-colors hover:text-cyan-300"
            aria-label={`View ${project.title} on GitHub`}
          >
            View on GitHub
            <ArrowUpRight
              size={14}
              className="transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
            />
          </a>
        </div>
      </TiltCard>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-12%] top-1/4 h-[460px] w-[460px] rounded-full bg-violet-600/[0.08] blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Projects"
            title="Selected work, built end to end."
            description="From AI-assisted support workflows to analytics dashboards and CRUD applications — here are the builds I keep coming back to."
          />
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="group hidden shrink-0 items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-4 py-2.5 text-xs font-medium text-slate-400 transition-all duration-200 hover:border-cyan-400/35 hover:bg-cyan-400/[0.06] hover:text-cyan-200 md:inline-flex"
          >
            <GithubIcon size={15} />
            All repositories
            <ArrowUpRight
              size={14}
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>

        <RevealStagger
          className="mt-12 grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3"
          stagger={0.1}
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </RevealStagger>

        <Reveal delay={0.1} className="mt-10">
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
            <p className="text-[13px] text-slate-500">
              More experiments, coursework, and data notebooks live on GitHub.
            </p>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
            >
              <GithubIcon size={14} />
              github.com/Vidya-VP
              <ArrowUpRight size={13} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
