import { motion } from 'framer-motion'
import {
  Code2,
  Database,
  MonitorSmartphone,
  Server,
  Sparkles,
  Wrench,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import { revealItem, RevealStagger } from './Reveal'
import { skills } from '../data/portfolio'

const icons = {
  code: Code2,
  layout: MonitorSmartphone,
  server: Server,
  database: Database,
  sparkles: Sparkles,
  wrench: Wrench,
}

const accents = {
  cyan: {
    icon: 'border-cyan-400/20 bg-cyan-400/[0.08] text-cyan-300',
    glow: 'bg-cyan-500/[0.09]',
    rule: 'from-cyan-400/70',
    count: 'text-cyan-300/70',
  },
  violet: {
    icon: 'border-violet-400/20 bg-violet-400/[0.08] text-violet-300',
    glow: 'bg-violet-500/[0.09]',
    rule: 'from-violet-400/70',
    count: 'text-violet-300/70',
  },
}

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-24 h-[420px] w-[420px] rounded-full bg-cyan-500/[0.07] blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Skills"
            title="A toolkit built around shipping."
            description="Languages, frameworks, databases, and AI tooling I use to turn ideas into working, reliable products."
          />
          <div className="hidden shrink-0 items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.02] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_2px_rgba(34,211,238,0.5)]" />
            6 domains
          </div>
        </div>

        <RevealStagger className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-3" stagger={0.07}>
          {skills.map((skill) => {
            const Icon = icons[skill.icon] ?? Code2
            const accent = accents[skill.accent] ?? accents.cyan

            return (
              <motion.article
                key={skill.title}
                variants={revealItem}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.02] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.12] hover:bg-white/[0.035] hover:shadow-[0_30px_70px_-40px_rgba(6,182,212,0.45)]"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full ${accent.glow} blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                />
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-6 top-0 h-px bg-gradient-to-r ${accent.rule} to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                />

                <div className="relative flex items-start justify-between gap-4">
                  <div
                    className={`grid h-11 w-11 place-items-center rounded-2xl border ${accent.icon} transition-transform duration-300 group-hover:scale-105`}
                  >
                    <Icon size={19} />
                  </div>
                  <span className={`font-mono text-[10px] tracking-[0.2em] ${accent.count}`}>
                    {String(skill.items.length).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="relative mt-5 font-display text-lg font-semibold tracking-tight text-white">
                  {skill.title}
                </h3>
                <p className="relative mt-1 text-[12px] text-slate-500">{skill.blurb}</p>

                <div className="relative mt-5 flex flex-1 flex-wrap content-start gap-2">
                  {skill.items.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.article>
            )
          })}
        </RevealStagger>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-8 text-center font-mono text-[10px] uppercase tracking-[0.22em] text-slate-600"
        >
          Always learning · always building
        </motion.p>
      </div>
    </section>
  )
}
