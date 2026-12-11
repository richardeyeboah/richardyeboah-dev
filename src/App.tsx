import { useState } from 'react'
import {
  ArrowUpRight,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Mail,
  Network,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { PROJECTS, SKILL_PILLARS, type Project } from './data/projects'

const CATEGORIES = [
  'All',
  'SWE & Full-Stack',
  'Distributed Systems & DevOps',
  'Systems & Simulation',
] as const

export function App() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All')

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory)

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#050507] text-zinc-100 selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Ambient background glow + subtle grid */}
      <div className="pointer-events-none fixed inset-0 bg-grid" />
      <div className="pointer-events-none fixed -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[140px]" />
      <div className="pointer-events-none fixed top-1/3 right-0 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[140px]" />

      {/* Top Nav */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050507]/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a
            href="#"
            className="flex items-center gap-2.5 font-mono text-sm font-semibold tracking-tight text-zinc-100"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
              <Terminal className="h-3.5 w-3.5" />
            </span>
            <span>richardyeboah.dev</span>
          </a>
          <nav className="flex items-center gap-6 text-sm text-zinc-400">
            <a href="#projects" className="transition hover:text-zinc-100">
              Projects
            </a>
            <a href="#capabilities" className="transition hover:text-zinc-100">
              Capabilities
            </a>
            <a
              href="https://github.com/richardeyeboah"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-zinc-100 transition hover:border-emerald-400/40 hover:bg-emerald-500/10"
            >
              <GitBranch className="h-3.5 w-3.5 text-emerald-400" />
              GitHub
            </a>
          </nav>
        </div>
      </header>

      <main className="relative mx-auto max-w-6xl px-6">
        {/* Hero */}
        <section className="py-24 md:py-32">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.12)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to Summer 2027 SWE, Systems, AI/Data &amp; Technical PM Roles
          </div>

          <h1 className="mt-7 max-w-4xl text-5xl font-extrabold tracking-tight sm:text-7xl">
            <span className="bg-gradient-to-br from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
              Richard Effah Yeboah
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-400 sm:text-xl">
            Builder across{' '}
            <span className="font-medium text-zinc-100">Software Engineering</span>,{' '}
            <span className="font-medium text-zinc-100">Distributed Systems</span>,{' '}
            <span className="font-medium text-zinc-100">AI / Data / ML</span>,{' '}
            <span className="font-medium text-zinc-100">Networking &amp; DevOps</span>, and{' '}
            <span className="font-medium text-zinc-100">Product</span>. I ship fault-tolerant
            backends, offline-first apps, and data-driven products end to end.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-6 py-3 text-sm font-semibold text-zinc-950 shadow-[0_0_30px_rgba(16,185,129,0.25)] transition hover:brightness-110"
            >
              View Shipped Work
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="https://github.com/richardeyeboah"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-medium text-zinc-100 backdrop-blur-sm transition hover:border-white/25 hover:bg-white/10"
            >
              <GitBranch className="h-4 w-4 text-emerald-400" />
              github.com/richardeyeboah
            </a>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="border-t border-white/10 py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                <Sparkles className="h-3.5 w-3.5" />
                Selected Work
              </div>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Featured Engineering &amp; Product Work
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                Real systems built with atomic transactions, consensus protocols, Kubernetes, and automated test suites.
              </p>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                    selectedCategory === category
                      ? 'bg-white text-zinc-950 shadow-sm'
                      : 'border border-white/10 bg-white/5 text-zinc-400 hover:border-white/20 hover:text-zinc-100'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* Capabilities */}
        <section id="capabilities" className="border-t border-white/10 py-20">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-400">
            <Layers className="h-3.5 w-3.5" />
            Stack &amp; Depth
          </div>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Technical &amp; Product Capabilities
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Full-spectrum execution from low-level systems and infrastructure to user-facing product design.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {SKILL_PILLARS.map((pillar, idx) => {
              const icons = [Code2, Cpu, Network, Layers]
              const Icon = icons[idx % icons.length]
              return (
                <div
                  key={pillar.title}
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition hover:border-emerald-500/30 hover:bg-white/[0.05]"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 transition group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-semibold text-zinc-100">{pillar.title}</h3>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {pillar.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-white/10 bg-black/40 px-3 py-1 text-xs text-zinc-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Footer / Contact */}
        <footer className="border-t border-white/10 py-14">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-gradient-to-r from-white/[0.04] to-transparent p-8 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xl font-bold text-white">Let&apos;s build something real.</h3>
              <p className="mt-1 text-sm text-zinc-400">
                Available for Summer 2027 internships and full-stack / systems / AI collaborations.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://github.com/richardeyeboah"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/10"
              >
                <GitBranch className="h-4 w-4 text-emerald-400" />
                GitHub
              </a>
              <a
                href="mailto:richardeyeboah@gmail.com"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
              >
                <Mail className="h-4 w-4" />
                Get in Touch
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-500/35 hover:bg-white/[0.05] hover:shadow-[0_12px_40px_-15px_rgba(16,185,129,0.2)]">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
            <Database className="h-3.5 w-3.5" />
            {project.category}
          </span>
          <span className="font-mono text-xs text-zinc-500">{project.year}</span>
        </div>

        <h3 className="mt-3 text-xl font-bold text-white transition group-hover:text-emerald-300">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">{project.tagline}</p>

        {/* Metrics */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.metrics.map((metric) => (
            <span
              key={metric}
              className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs text-emerald-300"
            >
              {metric}
            </span>
          ))}
        </div>

        {/* Highlights */}
        <ul className="mt-5 space-y-2.5 text-sm text-zinc-300">
          {project.highlights.map((item) => (
            <li key={item} className="flex gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400/70" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 border-t border-white/10 pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/5 bg-black/50 px-2.5 py-0.5 font-mono text-[11px] text-zinc-400"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-4 text-sm">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-zinc-200 transition hover:text-emerald-400"
          >
            <GitBranch className="h-4 w-4" />
            Source Code
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-emerald-400 transition hover:text-emerald-300"
            >
              Live App
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default App
