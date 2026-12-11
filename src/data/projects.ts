export interface Project {
  id: string
  title: string
  tagline: string
  category: 'SWE & Full-Stack' | 'Distributed Systems & DevOps' | 'Systems & Simulation'
  year: string
  githubUrl: string
  liveUrl?: string
  highlights: string[]
  stack: string[]
  metrics: string[]
}

export const PROJECTS: Project[] = [
  {
    id: 'prince-auto',
    title: 'Prince Auto — Inventory & POS Platform',
    tagline:
      'Mobile-first B2B point-of-sale and inventory system for an auto-parts shop, built with atomic PostgreSQL transactions and offline sync.',
    category: 'SWE & Full-Stack',
    year: '2026',
    githubUrl: 'https://github.com/richardeyeboah/prince-inventory-manager',
    liveUrl: 'https://prince-inventory-manager.vercel.app',
    highlights: [
      'Replaced manual paper tracking for parts, labor, Mobile Money, and pay-later customer credit with a single atomic PostgreSQL checkout (record_sale_v2).',
      'Engineered an idempotent localStorage offline sales queue with client-generated operation IDs for unreliable shop connectivity.',
      'Enforced owner/worker data isolation via PostgreSQL Row-Level Security (RLS), audited voids, and 3 Supabase Edge Functions.',
    ],
    stack: ['React 19', 'TypeScript', 'PostgreSQL', 'Supabase', 'Vite', 'Capacitor'],
    metrics: ['13 DB Tables', '16 RPC Functions', '53 Vitest Tests'],
  },
  {
    id: 'quantafs',
    title: 'QuantaFs — Distributed Raft KV Store',
    tagline:
      'Raft-based distributed key-value store in Java featuring durable replication, retry-safe clients, snapshot recovery, and Kubernetes failure demos.',
    category: 'Distributed Systems & DevOps',
    year: '2026',
    githubUrl: 'https://github.com/richardeyeboah/QuantaFs',
    highlights: [
      'Implemented Raft consensus for leader election, log replication, and fault-tolerant state machine safety across cluster nodes.',
      'Built retry-safe client semantics and log compaction via snapshot recovery to bound storage growth and speed up node restarts.',
      'Containerized and validated under real pod-kill and network-partition scenarios in a working Kubernetes failure demo.',
    ],
    stack: ['Java', 'Raft Consensus', 'Kubernetes', 'Docker', 'Distributed Systems'],
    metrics: ['Durable Replication', 'Snapshot Recovery', 'K8s Failure Demo'],
  },
  {
    id: 'ecommerce-oms',
    title: 'E-Commerce Order Management Platform',
    tagline:
      'Full-stack commerce platform with server-authoritative Stripe checkout, atomic fulfillment, and native SwiftUI customer & staff apps.',
    category: 'SWE & Full-Stack',
    year: '2026',
    githubUrl: 'https://github.com/richardeyeboah/ecommerce-order-management',
    highlights: [
      'Designed server-authoritative checkout with Stripe integration and atomic inventory/fulfillment state transitions in PostgreSQL.',
      'Built unified web (Next.js/TypeScript) and native iOS (SwiftUI) interfaces for both customer ordering and staff fulfillment workflows.',
    ],
    stack: ['Next.js', 'TypeScript', 'React', 'PostgreSQL', 'Stripe', 'SwiftUI'],
    metrics: ['Server-Authoritative Checkout', 'Atomic Fulfillment', 'Web + iOS'],
  },
  {
    id: 'ed-simulator',
    title: 'Emergency Department Simulator',
    tagline:
      'Java 21 Swing emergency department simulator with priority triage, ten treatment rooms, live timers, and automated tests.',
    category: 'Systems & Simulation',
    year: '2026',
    githubUrl: 'https://github.com/richardeyeboah/Emergency-Department-Simulator',
    highlights: [
      'Modeled real-time hospital triage queues and 10 concurrent treatment rooms with priority scheduling and live countdown timers.',
      'Verified simulation invariants and edge cases with an automated test suite.',
    ],
    stack: ['Java 21', 'Swing', 'Concurrency', 'Automated Testing'],
    metrics: ['10 Concurrent Rooms', 'Priority Triage', 'Automated Tests'],
  },
]

export const SKILL_PILLARS = [
  {
    title: 'Software & Full-Stack Engineering',
    items: ['TypeScript', 'React / Next.js', 'Java 21', 'Python', 'SwiftUI', 'PostgreSQL', 'REST & RPC APIs'],
  },
  {
    title: 'AI, ML & Data',
    items: ['Python Data Pipelines', 'LLM Workflows', 'SQL Analytics', 'Predictive Modeling', 'Experimentation & Metrics'],
  },
  {
    title: 'Distributed Systems, Networking & DevOps',
    items: ['Raft Consensus', 'Kubernetes', 'Docker', 'CI/CD', 'Row-Level Security (RLS)', 'Offline-First Sync'],
  },
  {
    title: 'Product & Systems Design',
    items: ['0→1 Product Scoping', 'Atomic Data Modeling', 'Trade-off Analysis', 'Automated Testing (Vitest / JUnit)'],
  },
]
