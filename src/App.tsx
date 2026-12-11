import { useState } from 'react'
import { ArrowUpRight, GitBranch, Mail } from 'lucide-react'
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
    <div className="min-h-screen bg-[#fafafa] text-[#111111] selection:bg-[#111111] selection:text-white">
      {/* Minimal Top Nav */}
      <header className="sticky top-0 z-50 border-b border-zinc-200 bg-[#fafafa]/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#" className="font-mono text-sm font-semibold tracking-tight text-zinc-900">
            richardyeboah.dev
          </a>
          <nav className="flex items-center gap-6 text-sm text-zinc-600">
            <a href="#projects" className="transition hover:text-zinc-950">
              Work
            </a>
            <a href="#capabilities" className="transition hover:text-zinc-950">
              Capabilities
            </a>
            <a
              href="https://github.com/richardeyeboah"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-zinc-900 transition hover:text-zinc-600"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6">
        {/* Hero */}
        <section className="py-20 md:py-28">
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            Software Engineering · Distributed Systems · AI &amp; Data · Product
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-6xl">
            Richard Effah Yeboah
          </h1>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-600">
            I build fault-tolerant backends, offline-first applications, and data-driven products
            end to end—from Raft consensus and Kubernetes infrastructure to full-stack TypeScript
            and mobile POS systems.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-800"
            >
              Selected Work
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/richardeyeboah"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 transition hover:border-zinc-400 hover:bg-zinc-50"
            >
              <GitBranch className="h-4 w-4" />
              github.com/richardeyeboah
            </a>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="border-t border-zinc-200 py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
                Selected Work
              </h2>
              <p className="mt-1 text-sm text-zinc-600">
                Production-grade systems with atomic transactions, consensus protocols, and automated tests.
              </p>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                    selectedCategory === category
                      ? 'bg-zinc-950 text-white'
                      : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-950'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 divide-y divide-zinc-200 border-y border-zinc-200">
            {filteredProjects.map((project) => (
              <ProjectRow key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* Capabilities */}
        <section id="capabilities" className="py-16">
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
            Capabilities
          </h2>
          <p className="mt-1 text-sm text-zinc-600">
            End-to-end execution across systems, infrastructure, data, and product.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {SKILL_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-xl border border-zinc-200 bg-white p-6"
              >
                <h3 className="text-sm font-semibold text-zinc-950">{pillar.title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {pillar.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-zinc-200 py-12">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-medium text-zinc-950">Richard Effah Yeboah</p>
              <p className="text-sm text-zinc-500">
                Open to Summer 2027 SWE, Systems, AI/Data &amp; Technical PM roles.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/richardeyeboah"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 transition hover:bg-zinc-50"
              >
                <GitBranch className="h-4 w-4" />
                GitHub
              </a>
              <a
                href="mailto:richardeyeboah@gmail.com"
                className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-800"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}

function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="py-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 font-mono text-xs text-zinc-500">
            <span>{project.year}</span>
            <span>·</span>
            <span>{project.category}</span>
          </div>

          <h3 className="mt-2 text-xl font-semibold text-zinc-950">{project.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600">{project.tagline}</p>

          <ul className="mt-4 space-y-1.5 text-sm text-zinc-700">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-2.5">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[11px] text-zinc-600"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-start gap-3 md:items-end">
          <div className="flex flex-wrap gap-1.5 md:justify-end">
            {project.metrics.map((metric) => (
              <span
                key={metric}
                className="rounded-md bg-zinc-100 px-2.5 py-1 font-mono text-xs font-medium text-zinc-800"
              >
                {metric}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-4 text-sm">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 transition hover:decoration-zinc-900"
            >
              Source
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 transition hover:decoration-zinc-900"
              >
                Live
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

export default App
