import { Bot, BarChart3, Layers, MapPin, Terminal } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { Reveal } from './Reveal'
import { focusAreas, profile } from '../data/portfolio'

const focusIcons = {
  layers: Layers,
  bot: Bot,
  chart: BarChart3,
}

const terminalRows = [
  { key: 'name', value: '"Vidya Patil"', type: 'string' },
  { key: 'role', value: '"Software Developer"', type: 'string' },
  { key: 'location', value: '"Bengaluru, Karnataka"', type: 'string' },
  { key: 'education', value: '"BCA · Rani Chennamma University"', type: 'string' },
  {
    key: 'focus',
    value: '["Full-stack web", "AI retrieval", "Data analytics"]',
    type: 'array',
  },
  { key: 'status', value: '"open to opportunities"', type: 'string' },
]

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-8%] top-1/3 h-[380px] w-[380px] rounded-full bg-violet-600/[0.07] blur-[120px]"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="About me"
            title="Building clean interfaces and grounded answers."
            description={profile.summary}
          />

          <div className="mt-8 space-y-3">
            {focusAreas.map((area, index) => {
              const Icon = focusIcons[area.icon] ?? Layers
              return (
                <Reveal key={area.title} delay={0.08 * index}>
                  <div className="group flex gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 transition-all duration-300 hover:border-cyan-400/25 hover:bg-white/[0.035]">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cyan-400/15 bg-gradient-to-br from-cyan-400/10 to-violet-500/10 text-cyan-300 transition-transform duration-300 group-hover:scale-105">
                      <Icon size={17} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-100">{area.title}</h3>
                      <p className="mt-1 text-[13px] leading-relaxed text-slate-500">
                        {area.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>

        <Reveal delay={0.15} y={32}>
          <div className="glass-strong relative overflow-hidden rounded-3xl shadow-[0_35px_90px_-40px_rgba(0,0,0,0.95)]">
            <div
              aria-hidden="true"
              className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl"
            />

            <div className="flex items-center gap-2 border-b border-white/[0.07] px-5 py-3.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
              <span className="ml-3 flex items-center gap-1.5 font-mono text-[11px] text-slate-500">
                <Terminal size={12} />
                profile.js — ~/vidya
              </span>
              <span className="ml-auto rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-emerald-300">
                online
              </span>
            </div>

            <div className="relative p-5 font-mono text-[12px] leading-relaxed sm:p-6 sm:text-[12.5px]">
              <p className="text-slate-500">
                <span className="text-cyan-400">vidya@portfolio</span>
                <span className="text-slate-600">:</span>
                <span className="text-violet-400">~</span>
                <span className="text-slate-600">$</span>{' '}
                <span className="text-slate-300">cat profile.json</span>
              </p>

              <div className="mt-3 text-slate-400">
                <span className="text-slate-600">{'{'}</span>
                <div className="space-y-1.5 pl-4 pt-1">
                  {terminalRows.map((row) => (
                    <div key={row.key} className="flex flex-wrap gap-x-1.5">
                      <span className="text-cyan-300">&quot;{row.key}&quot;</span>
                      <span className="text-slate-600">:</span>
                      <span
                        className={
                          row.type === 'array' ? 'text-violet-300' : 'text-emerald-300'
                        }
                      >
                        {row.value}
                      </span>
                      <span className="text-slate-600">,</span>
                    </div>
                  ))}
                </div>
                <span className="text-slate-600">{'}'}</span>
              </div>

              <p className="mt-4 text-slate-500">
                <span className="text-cyan-400">vidya@portfolio</span>
                <span className="text-slate-600">:</span>
                <span className="text-violet-400">~</span>
                <span className="text-slate-600">$</span>{' '}
                <span className="text-slate-300">npm run build</span>
              </p>
              <p className="mt-1.5 text-emerald-400">
                ✓ portfolio compiled successfully
                <span className="caret ml-1 text-cyan-300">▌</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.07] px-5 py-3 text-[11px] text-slate-500">
              <MapPin size={12} className="text-cyan-400/70" />
              {profile.location}
              <span className="text-slate-700">·</span>
              <span>UTC +5:30</span>
              <span className="ml-auto font-mono text-[10px] text-slate-600">
                {profile.email}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
