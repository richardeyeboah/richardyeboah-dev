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
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Top Nav */}
      <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="flex items-center gap-2 font-mono text-sm font-semibold tracking-tight text-zinc-100">
            <Terminal className="h-4 w-4 text-emerald-400" />
            <span>richard.yeboah</span>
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
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-800"
            >
              <GitBranch className="h-3.5 w-3.5" />
              GitHub
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6">
        {/* Hero */}
        <section className="py-20 md:py-28">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Open to Summer 2027 SWE, Systems, AI/Data &amp; Technical PM Roles
          </div>

          <h1 className="mt-6 max-w-4xl text-4xl font-bold tracking-tight text-zinc-50 sm:text-6xl">
            Richard Effah Yeboah
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-400 sm:text-xl">
            Builder across <span className="text-zinc-200">Software Engineering</span>,{' '}
            <span className="text-zinc-200">Distributed Systems</span>,{' '}
            <span className="text-zinc-200">AI / Data / ML</span>,{' '}
            <span className="text-zinc-200">Networking &amp; DevOps</span>, and{' '}
            <span className="text-zinc-200">Product</span>. I ship fault-tolerant backends,
            offline-first apps, and data-driven products end to end.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400"
            >
              View Shipped Work
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/richardeyeboah"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-800"
            >
              <GitBranch className="h-4 w-4" />
              github.com/richardeyeboah
            </a>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="border-t border-zinc-800/80 py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
                Featured Engineering &amp; Product Work
              </h2>
              <p className="mt-1 text-sm text-zinc-400">
                Real systems built with atomic transactions, consensus protocols, Kubernetes, and automated test suites.
              </p>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    selectedCategory === category
                      ? 'bg-zinc-100 text-zinc-950'
                      : 'border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'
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
        <section id="capabilities" className="border-t border-zinc-800/80 py-16">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
            Technical &amp; Product Capabilities
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            Full-spectrum execution from low-level systems and infrastructure to user-facing product design.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {SKILL_PILLARS.map((pillar, idx) => {
              const icons = [Code2, Cpu, Network, Layers]
              const Icon = icons[idx % icons.length]
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-zinc-800/90 bg-zinc-900/40 p-6"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-emerald-400">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="font-semibold text-zinc-100">{pillar.title}</h3>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {pillar.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-zinc-800 bg-zinc-950/70 px-2.5 py-1 text-xs text-zinc-300"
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
        <footer className="border-t border-zinc-800/80 py-12">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-semibold text-zinc-100">Let&apos;s build something real.</h3>
              <p className="mt-1 text-sm text-zinc-400">
                Available for Summer 2027 internships and full-stack / systems / AI collaborations.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/richardeyeboah"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-200 transition hover:border-zinc-700 hover:bg-zinc-800"
              >
                <GitBranch className="h-4 w-4" />
                GitHub
              </a>
              <a
                href="mailto:richardeyeboah@gmail.com"
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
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
    <article className="flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-zinc-900/40 p-6 transition hover:border-zinc-700">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
            <Database className="h-3.5 w-3.5" />
            {project.category}
          </span>
          <span className="font-mono text-xs text-zinc-500">{project.year}</span>
        </div>

        <h3 className="mt-3 text-xl font-bold text-zinc-50">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">{project.tagline}</p>

        {/* Metrics */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.metrics.map((metric) => (
            <span
              key={metric}
              className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs text-emerald-300"
            >
              {metric}
            </span>
          ))}
        </div>

        {/* Highlights */}
        <ul className="mt-5 space-y-2 text-sm text-zinc-300">
          {project.highlights.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-600" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 border-t border-zinc-800/80 pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-400"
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
