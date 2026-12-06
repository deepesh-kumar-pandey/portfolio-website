# Deepesh Kumar Pandey — Developer Portfolio

**A portfolio focused on Backend Engineering, Systems Programming, and Performance-Oriented Software Development.**

A personal engineering portfolio built with Next.js, React, and TypeScript. It showcases selected software projects, technical skills, engineering decisions, architecture diagrams, and performance measurements through detailed project case studies.

**Repository:** [portfolio-website](https://github.com/deepesh-kumar-pandey/portfolio-website)

**Live website:** [portfolio-website-sage-three-58.vercel.app](https://portfolio-website-sage-three-58.vercel.app/)

---

## Overview

This portfolio is designed to go beyond a conventional project listing.

It presents the engineering work behind each project, including:

- System architecture and component interactions.
- Technical decisions and implementation approaches.
- Concurrency, persistence, and reliability considerations.
- Performance measurements where benchmarks are available.
- Engineering trade-offs and failure-handling strategies.

The goal is to make the technical depth of each project easier to explore and understand.

## Features

### Project Showcase

- Dedicated project pages with detailed case studies.
- Technology stacks and implementation highlights.
- Direct links to source repositories.
- Featured and additional project sections.

### Interactive Architecture Diagrams

- Custom SVG-based architecture diagrams.
- Interactive nodes with contextual explanations.
- Visual representation of system components and their relationships.
- Implementation status indicators for planned and completed components.

### Performance Visualizations

- Custom benchmark charts.
- Comparative performance measurements.
- Throughput, latency, and memory-allocation visualizations.
- Benchmark data presented only where measurements are available.

### User Experience

- Responsive layouts across desktop, tablet, and mobile.
- Dark interface with a minimal technical aesthetic.
- Scroll-triggered reveal animations.
- Accessible interactive components and keyboard navigation.
- Reduced-motion support.
- Resume preview and download.
- Direct contact and social links.

### SEO and Metadata

- Page-specific metadata.
- Open Graph image generation.
- Sitemap and robots configuration.
- Social sharing metadata.

---

## Featured Projects

| Project                                                                                      | Description                                                                                                      | Technologies           |
| -------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------- |
| [Webhook Engine](https://github.com/deepesh-kumar-pandey/webhook-engine)                     | Crash-safe webhook delivery engine with idempotency, lease-based workers, retries, and dead-letter handling.     | Go, SQLite             |
| [Durable Log Cache Engine](https://github.com/deepesh-kumar-pandey/durable-log-cache-engine) | Persistent write-ahead logging, bounded LRU caching, and concurrent worker management.                           | Go                     |
| [Automation Engine](https://github.com/deepesh-kumar-pandey/Automation-Engine)               | Workflow automation system with concurrent task execution, secure audit logging, and a web dashboard.            | C++, React, TypeScript |
| [Agent Harness](https://github.com/deepesh-kumar-pandey/Agent-harness)                       | Provider-neutral agent runtime with dynamic tool registration, MCP integration, and policy-based tool execution. | Go, MCP                |

### Additional Projects

- [DeepGuard](https://github.com/deepesh-kumar-pandey/Health-Monitoring-Service) — System monitoring and alerting utility.
- [Task Scheduler](https://github.com/deepesh-kumar-pandey/Task-Scheduler) — Multithreaded task scheduler using priority queues and worker pools.

---

## Technology Stack

| Category   | Technologies                                |
| ---------- | ------------------------------------------- |
| Framework  | Next.js 16                                  |
| UI Library | React 19                                    |
| Language   | TypeScript                                  |
| Styling    | Tailwind CSS 4                              |
| Animation  | Framer Motion                               |
| Icons      | Lucide React                                |
| Rendering  | Next.js App Router, React Server Components |
| Deployment | Vercel                                      |

---

## Project Structure

```text
portfolio-website/
├── app/
│   ├── projects/
│   │   └── [slug]/
│   │       └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── robots.ts
│   ├── sitemap.ts
│   └── opengraph-image.tsx
│
├── components/
│   ├── ArchitectureDiagrams.tsx
│   ├── BenchmarkCharts.tsx
│   ├── CopyEmailButton.tsx
│   ├── Navbar.tsx
│   └── ScrollReveal.tsx
│
├── data/
│   └── portfolio.ts
│
├── public/
│   └── Deepesh_resume_final.pdf
│
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/deepesh-kumar-pandey/portfolio-website.git
cd portfolio-website
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Visit:

```text
http://localhost:3000
```

### Production Build

Build the application:

```bash
npm run build
```

Run the production server:

```bash
npm run start
```

---

## Development Notes

- Project content and metadata are centralized in `data/portfolio.ts`.
- Individual project pages are generated using dynamic routes.
- Architecture diagrams are implemented as reusable interactive components.
- Benchmark visualizations use project-specific measurement data.
- The application uses the Next.js App Router.
- Client-side interactivity is isolated to components that require it.

---

## Deployment

The application is designed for deployment on [Vercel](https://vercel.com/).

1. Import the GitHub repository into Vercel.
2. Configure the project using the Next.js framework preset.
3. Deploy the application.
4. Configure a custom domain if required.

---

## Connect

**Deepesh Kumar Pandey**

- GitHub: [deepesh-kumar-pandey](https://github.com/deepesh-kumar-pandey)
- LinkedIn: [Connect on LinkedIn](https://www.linkedin.com/in/deepesh-kumar-pandey-013233288/)
- Email: [deepesh040505@gmail.com](mailto\:deepesh040505@gmail.com)

---

\<p align="center">   Built with Next.js, TypeScript, and a focus on practical software engineering. \</p>

\<p align="center">   © 2026 Deepesh Kumar Pandey \</p>
