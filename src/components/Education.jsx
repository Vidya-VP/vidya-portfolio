import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  School,
  Sparkles,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import { Reveal, RevealStagger, EASE } from './Reveal'
import { education } from '../data/portfolio'

const icons = {
  cap: GraduationCap,
  book: BookOpen,
  school: School,
}

const focusTags = [
  'Software development',
  'Web technologies',
  'Databases',
  'Data analytics',
  'AI & retrieval',
]

const revealItemLocal = {
  hidden: { opacity: 0, x: -18, y: 12 },
  show: { opacity: 1, x: 0, y: 0, transition: { duration: 0.6, ease: EASE } },
}

export default function Education() {
  return (
    <section id="education" className="relative overflow-hidden py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] bottom-1/4 h-[400px] w-[400px] rounded-full bg-cyan-500/[0.06] blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Education"
          title="The foundation behind the builds."
          description="A computer applications degree, a science background, and a habit of learning by building."
          align="center"
          className="max-w-xl"
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.45fr_0.85fr] lg:gap-12">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-[19px] top-2 w-px bg-gradient-to-b from-cyan-400/70 via-violet-400/40 to-transparent"
            />

            <RevealStagger className="space-y-4" stagger={0.12}>
              {education.map((item) => {
                const Icon = icons[item.icon] ?? GraduationCap
                return (
                  <motion.div key={item.degree} variants={revealItemLocal} className="relative pl-14">
                    <div className="absolute left-0 top-5 grid h-10 w-10 place-items-center rounded-full border border-cyan-400/25 bg-ink-900 text-cyan-300 shadow-[0_0_22px_-4px_rgba(6,182,212,0.55)]">
                      <Icon size={16} />
                    </div>

                    <div className="glass group rounded-2xl p-5 transition-colors duration-300 hover:border-white/[0.14] sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-cyan-300">
                          {item.period}
                        </span>
                        <span className="rounded-full border border-emerald-400/15 bg-emerald-400/[0.05] px-2.5 py-1 text-[10px] font-semibold text-emerald-300">
                          {item.score}
                        </span>
                      </div>

                      <h3 className="mt-3.5 font-display text-lg font-semibold leading-snug tracking-tight text-white">
                        {item.degree}
                      </h3>
                      <p className="mt-1 text-[13px] text-slate-400">{item.institution}</p>
                      <p className="mt-2 text-[12px] leading-relaxed text-slate-500">
                        {item.note}
                      </p>

                      <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.progress}%` }}
                          viewport={{ once: true, margin: '-60px' }}
                          transition={{ duration: 1.1, delay: 0.2, ease: EASE }}
                          className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-400"
                        />
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </RevealStagger>
          </div>

          <Reveal delay={0.2} y={30}>
            <aside className="glass-strong h-full rounded-3xl p-6 lg:sticky lg:top-28">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-sm font-semibold tracking-wide text-white">
                  Academic snapshot
                </h3>
                <span className="grid h-8 w-8 place-items-center rounded-xl border border-violet-400/20 bg-violet-400/[0.08] text-violet-300">
                  <Sparkles size={14} />
                </span>
              </div>

              <div className="mt-6 space-y-4">
                {[
                  { label: 'BCA · CGPA', value: '7.79 / 10', pct: 77.9 },
                  { label: 'Higher secondary', value: '70.83%', pct: 70.83 },
                  { label: 'Secondary school', value: '65.44%', pct: 65.44 },
                ].map((row) => (
                  <div key={row.label}>
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="uppercase tracking-[0.12em] text-slate-500">{row.label}</span>
                      <span className="font-mono text-slate-300">{row.value}</span>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${row.pct}%` }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{ duration: 1, delay: 0.15, ease: EASE }}
                        className="h-full rounded-full bg-gradient-to-r from-cyan-400/90 to-violet-400/90"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7 border-t border-white/[0.07] pt-5">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-slate-600">
                  Focus areas
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {focusTags.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href="#contact"
                className="group mt-6 flex items-center justify-between rounded-xl border border-cyan-400/15 bg-cyan-400/[0.05] px-4 py-3 text-xs font-medium text-cyan-200 transition-colors hover:border-cyan-400/35 hover:bg-cyan-400/[0.09]"
              >
                Open to entry-level roles
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
