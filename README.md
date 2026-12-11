# Richard Effah Yeboah — Engineering & Product Portfolio

Personal portfolio website showcasing full-stack software engineering, distributed systems, AI/data, networking/DevOps, and product work.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React

## Featured Projects

- **Prince Auto — Inventory & POS Platform** (`prince-inventory-manager`): Mobile-first B2B POS with atomic PostgreSQL checkout (`record_sale_v2`), idempotent offline sync, Row-Level Security (RLS), and 53 Vitest tests.
- **QuantaFs — Distributed Raft KV Store** (`QuantaFs`): Raft-based distributed key-value store in Java with durable replication, retry-safe clients, snapshot recovery, and a Kubernetes failure demo.
- **E-Commerce Order Management Platform** (`ecommerce-order-management`): Full-stack commerce platform with server-authoritative Stripe checkout, atomic fulfillment, and native SwiftUI customer & staff apps.
- **Emergency Department Simulator** (`Emergency-Department-Simulator`): Java 21 Swing simulator with priority triage, 10 concurrent treatment rooms, live timers, and automated tests.

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```text
portfolio/
├── public/              # Static assets
├── src/
│   ├── data/
│   │   └── projects.ts  # Project metadata, metrics, and capability pillars
│   ├── App.tsx          # Main layout, category filtering, and project cards
│   ├── index.css        # Tailwind CSS v4 entry point
│   └── main.tsx         # React root mount
├── index.html
├── package.json
└── vite.config.ts
```

## Deployment

This project is configured for zero-config deployment on **Vercel**, **Netlify**, or **Cloudflare Pages**:

1. Push the repository to GitHub.
2. Import the repository in Vercel.
3. Use the default Vite build command (`npm run build`) and output directory (`dist`).
