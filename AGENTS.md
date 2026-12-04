# AGENTS.md — Developer Portfolio Guidelines

## 1. Project Overview

This repository is the personal developer portfolio for **Deepesh Kumar Pandey**, an aspiring **Backend and Systems Software Engineer**.

The portfolio communicates genuine interest and hands-on engineering work in:

- Backend development
- Systems programming
- Go and C++
- Database systems and persistence
- Concurrency and multithreading
- Distributed systems concepts
- Reliability and fault tolerance
- Performance optimization
- Infrastructure and automation

The site presents Deepesh as an engineer focused on understanding how software systems work internally and building reliable, efficient software. Do **not** frame the portfolio as an AI/ML-focused portfolio.

---

## 2. Personal and Professional Information

Use the following details as the authoritative source for identity and public links:

- **Full Name:** Deepesh Kumar Pandey
- **Email:** `deepesh040505@gmail.com` (`mailto:deepesh040505@gmail.com`)
- **GitHub Profile:** https://github.com/deepesh-kumar-pandey
- **LinkedIn Profile:** https://www.linkedin.com/in/deepesh-kumar-pandey-013233288/
- **HackerRank Profile:** https://www.hackerrank.com/profile/deepesh040505
- **Role Target Reference:** https://www.linkedin.com/jobs/view/4495266686/

### Identity Rules

- Use **Deepesh Kumar Pandey** consistently throughout the portfolio.
- Use GitHub repositories as the source of truth for project details.
- Use the LinkedIn job posting only as a reference for the engineering role and skill profile—never present it as employment experience or a personal achievement.
- Never invent work experience, certifications, achievements, users, or statistics.
- Keep external profile links easy to find, functional, and pointing to their exact destinations.

---

## 3. Project Selection and GitHub Repository Links

Display **exactly six projects**: **four featured projects** and **two additional projects**. Every project card must include a working direct link to its exact GitHub repository URL below.

### Featured Projects

#### 1. Webhook Engine *(Primary Flagship)*
- **Repository:** https://github.com/deepesh-kumar-pandey/webhook-engine
- **Stack & Engineering Areas:** Go, SQLite, SQLite WAL, HTTP (`net/http`), Concurrent Workers, Idempotency, Lease-based Job Processing, Exponential Backoff & Jitter, Dead-Letter Queue, Crash Recovery
- **Positioning:** A reliable asynchronous webhook and background-job delivery engine focused on durability, fault tolerance, and predictable job processing. Receives the strongest visual presentation, highlighting database design (WAL mode, unique-constraint idempotency, separate read/write pools), lease recovery, SSRF protection, and repository benchmarks.

#### 2. Durable Log Cache Engine
- **Repository:** https://github.com/deepesh-kumar-pandey/durable-log-cache-engine
- **Stack & Engineering Areas:** Go, Write-Ahead Logging (WAL), Persistent Storage, LRU Caching, Worker Pools, Token-Bucket Rate Limiting, Concurrency, Docker, Performance Benchmarking
- **Positioning:** A persistent log ingestion and caching engine focused on crash recovery, storage durability (`fsync`-backed binary WAL frames), O(1) bounded LRU caching, self-healing worker pools, and benchmarked throughput.

#### 3. Automation Engine
- **Repository:** https://github.com/deepesh-kumar-pandey/Automation-Engine
- **Stack & Engineering Areas:** C++, CMake, vcpkg, OpenSSL, React, TypeScript, Docker, Asynchronous Task Execution, Extensible Workers, Security and Auditing
- **Positioning:** An extensible automation orchestration system demonstrating C++ asynchronous execution (`std::async`/`std::future`), polymorphic `Task` workers, JSON-driven workflows, HMAC-SHA256 service signing, AES-256-GCM encrypted audit logging, and a React/TypeScript dashboard.

#### 4. Agent Harness *(Under Active Development)*
- **Repository:** https://github.com/deepesh-kumar-pandey/Agent-harness
- **Stack & Engineering Areas:** Go, Ollama, Model Context Protocol (MCP), SQLite, Agent Orchestration, Tool Registration, Persistent Sessions, Policy-based Tool Execution
- **Positioning:** A provider-neutral agent runtime and CLI focused on orchestration, dynamic tool registration, MCP server integration, deterministic tool-action evaluation (Jev policy layer), and persistent sessions. Present this as an agent infrastructure and systems engineering project and clearly indicate that it is under active development.

### Additional Projects

Appear in a smaller, compact secondary section visually consistent with Featured Projects:

#### 5. DeepGuard
- **Display Name:** **DeepGuard** (must display as `DeepGuard`, while the repo name is `Health-Monitoring-Service`)
- **Repository:** https://github.com/deepesh-kumar-pandey/Health-Monitoring-Service
- **Stack & Engineering Areas:** C++17, CMake, Docker, Multithreading, System Monitoring
- **Positioning:** A cross-platform C++ system-monitoring service demonstrating CPU load / RAM / disk monitoring, MySQL/PostgreSQL health checks, mutex-protected XOR-encrypted alert logging, and native OS notifications.

#### 6. Task Scheduler
- **Repository:** https://github.com/deepesh-kumar-pandey/Task-Scheduler
- **Stack & Engineering Areas:** C++, Task Scheduling, Concurrency, Thread Pools, Priority Queues, Condition Variables, Synchronization
- **Positioning:** A multi-threaded C++ scheduling system built with `std::priority_queue`, thread pools, `std::mutex`, `std::condition_variable`, and `std::chrono`. Only describe implemented capabilities.

### Project Selection Rules

- Display exactly these six projects (4 featured, 2 additional).
- Do not include `Gatekeeper` / `API-project` or unrelated repositories.
- Never substitute the GitHub profile URL for individual repository links, and never invent repository URLs.
- Inspect the actual repositories before editing descriptions; distinguish completed features from work in progress (`Agent Harness`).
- Do not fabricate performance numbers, benchmark results, or capabilities.
- Provide a separate link to the GitHub profile (`https://github.com/deepesh-kumar-pandey`) so visitors can explore all repositories.

---

## 4. Design Direction

Maintain a **modern, minimal, professional, technical, premium, developer-oriented** visual identity.

- **Use:** Dark backgrounds, clear typography, subtle borders, consistent spacing, clean project cards, technical details presented concisely, orange accents, and restrained visual effects.
- **Avoid:** Excessive gradients, too many colors, overly rounded components, decorative illustrations, excessive animations, cluttered layouts, and generic marketing language.

---

## 5. Existing Design System and Typography

Preserve the CSS design tokens in `app/globals.css`:

```css
:root {
  --background: #0E1116;
  --surface: #161B22;
  --surface-hover: #1C222C;
  --border: #262C36;

  --foreground: #F3F4F6;
  --muted: #9CA3AF;
  --subtle: #6B7280;

  --accent: #F97316;
  --accent-secondary: #F59E0B;
  --success: #10B981;
}
```

- Preserve Tailwind `@theme inline` mappings (`--color-background`, `--color-foreground`, `--color-surface`, `--color-surface-hover`, `--color-border`, `--color-muted`, `--color-subtle`, `--color-accent`, `--color-accent-secondary`, `--color-success`, `--font-sans`, `--font-mono`).
- **Typography:** `Geist` (`--font-geist-sans`) for primary text and `Geist_Mono` (`--font-geist-mono`) for technical labels, code, and metadata. Preserve the `next/font/google` configuration in `app/layout.tsx` and ensure `body` uses `var(--font-geist-sans)`.
- **Reusable layout classes:** Consistently reuse `.container-shell`, `.section-shell`, and `.section-label`.
- Do not introduce a new color palette, extra font dependencies, or replace existing design tokens without explicit approval.

---

## 6. Website Structure

### A. Navigation
- Minimal, responsive header navigation with links to **Home**, **About**, **Skills**, **Projects**, and **Contact** (plus GitHub/profile access).
- Smooth anchor navigation and subtle hover/active indicators.

### B. Hero Section
- Communicate identity immediately: **Backend Engineering | Systems Programming | Go | C++**
- Include full name (**Deepesh Kumar Pandey**), headline, and the professional introduction:
  > "Hi, I'm Deepesh Kumar Pandey — an aspiring Backend and Systems Software Engineer interested in building reliable, efficient, and performance-oriented software."
- Highlight core interests: Backend Engineering, Systems Programming, Go and C++, Databases and Infrastructure, Concurrency, Reliability and Performance.
- Include links to **GitHub**, **LinkedIn**, **HackerRank**, and a primary **Projects** call-to-action.
- Avoid exaggerated claims (e.g., "senior", "expert", "years of experience").

### C. About Section
- Concisely describe interest in building backend services, understanding operating systems and concurrency, working with databases and persistent storage, building reliable systems, and exploring performance and optimization.

### D. Technical Skills
Organize into four clear categories grounded in the actual repositories:

- **Programming Languages:** Go, C++, SQL, Bash
- **Backend and Systems:** HTTP, REST APIs, Concurrency, Multithreading, Database systems, Persistent storage
- **Build Systems and Dependency Management:** CMake, vcpkg
- **Tools and Infrastructure:** Git, Docker, Linux

Rules:
- Explicitly include **vcpkg** alongside **CMake** in the visible Skills section (not hidden inside a project card).
- Do not add proficiency percentages, skill bars, or unsupported buzzwords.

### E. Featured Projects
- Prominently present **Webhook Engine** (strongest visual emphasis), **Durable Log Cache Engine**, **Automation Engine**, and **Agent Harness**.
- Include project name, concise engineering description, tech stack, key engineering highlights, status where relevant, and direct GitHub repository link.

### F. Additional Projects
- Compact secondary grid for **DeepGuard** (`Health-Monitoring-Service`) and **Task Scheduler**, visually consistent with Featured Projects, each with a direct repository link.

### G. Contact Section (`#contact`)
Place before the footer with heading **"Let's Connect"** and description:
> "I'm always open to connecting with developers, discussing interesting engineering problems, and exploring software development opportunities. Feel free to reach out."

Include all three contact options:
- **Email:** `deepesh040505@gmail.com` (`mailto:deepesh040505@gmail.com`)
- **LinkedIn:** `https://www.linkedin.com/in/deepesh-kumar-pandey-013233288/` (`target="_blank" rel="noopener noreferrer"`)
- **GitHub:** `https://github.com/deepesh-kumar-pandey` (`target="_blank" rel="noopener noreferrer"`) with supporting text: *"Want to explore more of my work? Visit my GitHub profile to discover additional projects and repositories."*

### H. Footer
- Minimal footer with profile links (GitHub, LinkedIn, HackerRank, Email) and copyright notice (`© 2026 Deepesh Kumar Pandey`).

---

## 7. Animation and Motion Guidelines

- Use subtle, purposeful motion: gentle fade-in/upward reveals, smooth hover border/color transitions (`150–300ms`), and section reveals (`400–700ms`) with smooth easing.
- Prefer CSS transitions and keyframes for simple animations; use `framer-motion` only where genuinely needed.
- Respect `prefers-reduced-motion`, avoid layout shifts, and ensure all content remains visible/accessible without animations.
- Avoid excessive parallax, constantly moving backgrounds, bouncing effects, or long blocking sequences.

---

## 8. Responsive Design & Accessibility

- Must work cleanly across desktop, laptop, tablet, and mobile with zero horizontal overflow, responsive navigation, stacking grids, and naturally scaled typography.
- Follow accessibility best practices: semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), proper heading hierarchy (`h1` -> `h2` -> `h3`), visible `:focus-visible` outlines, descriptive `aria-label` attributes on icon/external links, sufficient contrast, and reduced-motion support. Do not rely solely on color to convey meaning.

---

## 9. Next.js Development Rules

- Installed stack: **Next.js 16.5.0**, **React 19.3.1**, **Tailwind CSS 4.3.3** (`@tailwindcss/turbopack`).
- Before modifying Next.js-specific APIs or configuration, inspect `node_modules/next/dist/docs/`.
- Prefer **Server Components** by default; use `'use client'` only when browser APIs or client interactivity require it.
- Reuse existing components, CSS classes, and already-installed packages (`lucide-react`, `framer-motion`); avoid unnecessary dependencies.
- Respect any Next.js agent instruction blocks added by `next dev` and any `experimental.agentUpgrade` reminders.
- Do not modify unrelated files or perform unnecessary refactors.

---

## 10. Development Workflow & Content Accuracy

1. Inspect the project structure, `package.json`, `app/globals.css`, and installed Next.js docs before editing.
2. Inspect the actual GitHub repositories before writing or updating project claims.
3. Make only targeted, requested changes while preserving established design decisions.
4. Run `npm run lint` and `npm run build`, and verify responsiveness, links, accessibility, and reduced-motion behavior.
5. Never invent experience, benchmarks, or features; if anything is unclear or conflicts with the codebase, ask before proceeding.

---

## 11. Overall Goal

Communicate one clear message:

> **"I am an aspiring software engineer focused on building reliable backend systems, infrastructure, and performance-oriented software."**

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
