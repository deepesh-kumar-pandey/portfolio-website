
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Download,
  GitBranch,
  Mail,
} from "lucide-react";

import { Navbar } from "@/components/Navbar";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { ScrollReveal } from "@/components/ScrollReveal";

import {
  WebhookArchitectureDiagram,
  DurableLogCacheArchitectureDiagram,
  AutomationEngineArchitectureDiagram,
  AgentHarnessArchitectureDiagram,
  DeepGuardArchitectureDiagram,
  TaskSchedulerArchitectureDiagram,
} from "@/components/ArchitectureDiagrams";

import {
  ADDITIONAL_PROJECTS,
  FEATURED_PROJECTS,
  HERO_INTERESTS,
  HERO_STATS,
  PROFILE,
  SKILL_GROUPS,
} from "@/data/portfolio";

import type { ProjectItem } from "@/data/portfolio";

type ProjectCardVariant = "featured" | "additional";

function createProjectSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getArchitectureDiagram(title: string) {
  switch (createProjectSlug(title)) {
    case "webhook-engine":
      return <WebhookArchitectureDiagram />;

    case "durable-log-cache-engine":
      return <DurableLogCacheArchitectureDiagram />;

    case "automation-engine":
      return <AutomationEngineArchitectureDiagram />;

    case "agent-harness":
      return <AgentHarnessArchitectureDiagram />;

    case "deepguard":
      return <DeepGuardArchitectureDiagram />;

    case "task-scheduler":
      return <TaskSchedulerArchitectureDiagram />;

    default:
      return null;
  }
}

function ProjectCard({
  project,
  variant,
}: {
  project: ProjectItem;
  variant: ProjectCardVariant;
}) {
  const isAdditional = variant === "additional";

  const highlights = isAdditional
    ? project.highlights.slice(0, 3)
    : project.highlights;

  const architectureDiagram = getArchitectureDiagram(project.title);

  return (
    <article
      className={`group flex h-full min-w-0 flex-col justify-between border border-border bg-surface p-6 transition-[border-color,background-color,transform] duration-200 hover:-translate-y-1 hover:border-accent/70 hover:bg-surface-hover ${
        isAdditional ? "sm:p-6" : "sm:p-7"
      }`}
    >
      <div className="min-w-0">
        {/* CARD HEADER */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs text-subtle">
              {project.category}
            </span>

            {project.status && (
              <span className="border border-accent-secondary/40 bg-accent-secondary/10 px-2 py-1 font-mono text-[10px] text-accent-secondary">
                {project.status}
              </span>
            )}
          </div>

          <span className="font-mono text-[10px] uppercase tracking-widest text-subtle">
            {isAdditional ? "Additional Project" : "Featured Project"}
          </span>
        </div>

        {/* TITLE AND DESCRIPTION */}
        <h3 className="mt-5 text-xl font-semibold tracking-tight text-foreground transition-colors duration-200 group-hover:text-accent sm:text-2xl">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-7 text-muted">
          {project.description}
        </p>

        {/* ARCHITECTURE PREVIEW */}
        {architectureDiagram && (
          <div className="mt-6 min-w-0 overflow-hidden border border-border bg-background p-3 sm:p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="font-mono text-[10px] uppercase tracking-widest text-subtle">
                System Architecture
              </p>

              <span className="font-mono text-[10px] text-accent">
                OVERVIEW
              </span>
            </div>

            <div className="min-w-0 overflow-hidden">
              {architectureDiagram}
            </div>
          </div>
        )}

        {/* ENGINEERING HIGHLIGHTS */}
        <div className="mt-6 border-t border-border pt-5">
          <p className="mb-4 font-mono text-[10px] uppercase tracking-widest text-subtle">
            Engineering Highlights
          </p>

          <ul
            className={`grid gap-3 text-sm leading-6 text-muted ${
              isAdditional ? "gap-y-2.5" : "sm:grid-cols-2"
            }`}
          >
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent"
                  aria-hidden="true"
                />
                <span className="min-w-0">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* BENCHMARK METRICS */}
        {project.benchmarks && project.benchmarks.length > 0 && (
          <div className="mt-6 border-t border-border pt-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-mono text-[10px] uppercase tracking-widest text-accent">
                Measured Benchmarks
              </p>

              {project.benchmarkNote && (
                <p className="font-mono text-[10px] leading-5 text-subtle">
                  {project.benchmarkNote}
                </p>
              )}
            </div>

            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              {project.benchmarks.map((metric) => (
                <div
                  key={metric.label}
                  className="min-w-0 border border-border bg-background p-3.5 transition-colors duration-200 group-hover:border-border/80"
                >
                  <dt className="break-words font-mono text-[10px] uppercase tracking-wider text-muted">
                    {metric.label}
                  </dt>

                  <dd className="mt-2 break-words font-mono text-base font-semibold text-foreground sm:text-lg">
                    {metric.value}
                  </dd>

                  {metric.detail && (
                    <dd className="mt-1 text-xs leading-5 text-subtle">
                      {metric.detail}
                    </dd>
                  )}
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>

      {/* TECHNOLOGIES AND LINKS */}
      <div className="mt-7 min-w-0 border-t border-border pt-5">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-subtle">
          Technology Stack
        </p>

        <ul
          aria-label={`${project.title} technologies`}
          className="flex flex-wrap gap-2"
        >
          {project.techStack.map((tech) => (
            <li
              key={tech}
              className="border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-muted transition-colors duration-200 group-hover:border-border/80"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            href={`/projects/${createProjectSlug(project.title)}`}
            className="inline-flex items-center gap-2 border border-border px-3.5 py-2.5 font-mono text-xs text-accent transition-all duration-200 hover:border-accent hover:bg-accent hover:text-background"
          >
            Explore Case Study
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>

          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} repository on GitHub`}
            className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors duration-200 hover:text-accent"
          >
            <GitBranch size={14} aria-hidden="true" />
            Source Code
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar githubUrl={PROFILE.github} />

      <main>
        {/* HERO */}
        <section
          id="home"
          aria-label="Introduction"
          className="hero-shell container-shell flex flex-col justify-center py-20 sm:py-28"
        >
          {/* BACKGROUND DECORATION */}
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-glow" aria-hidden="true" />

          <div className="hero-content">
            {/* ENGINEERING IDENTITY */}
            <div className="animate-fade-up mb-8 flex flex-wrap items-center gap-3">
              <span className="hero-eyebrow">
                Backend &amp; Systems Engineering
              </span>

              <span className="hidden h-1 w-1 rounded-full bg-border sm:block" />

              <span className="font-mono text-xs text-success">
                GO / C++ / SQL
              </span>
            </div>

            {/* MAIN HEADING */}
            <div className="max-w-5xl">
              <h1 className="hero-title animate-fade-up animate-delay-1">
                {PROFILE.fullName}.
                <br />
                Building reliable
                <br />
                software <span className="hero-highlight">systems.</span>
              </h1>

              <p className="hero-description animate-fade-up animate-delay-2 mt-8">
                Hi, I&apos;m {PROFILE.fullName} — an aspiring Backend and
                Systems Software Engineer interested in building reliable,
                efficient, and performance-oriented software.
              </p>
            </div>

            {/* ENGINEERING INTERESTS */}
            <ul
              aria-label="Engineering interests"
              className="animate-fade-up animate-delay-2 mt-8 flex flex-wrap gap-2.5"
            >
              {HERO_INTERESTS.map((interest) => (
                <li
                  key={interest}
                  className="border border-border bg-surface/80 px-3.5 py-2 font-mono text-xs text-muted transition-colors duration-200 hover:border-accent/50 hover:text-foreground"
                >
                  {interest}
                </li>
              ))}
            </ul>

            {/* PRIMARY ACTIONS */}
            <div className="animate-fade-up animate-delay-3 mt-10 flex flex-wrap items-center gap-3">
              <Link
                href="#projects"
                className="inline-flex items-center gap-3 bg-accent px-6 py-4 text-sm font-semibold text-background transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-secondary"
              >
                Explore projects
                <ArrowUpRight size={17} aria-hidden="true" />
              </Link>

              {/* PREVIEW RESUME */}
              <a
                href="/Deepesh_resume_final.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-border bg-surface/60 px-5 py-4 text-sm text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              >
                <ArrowUpRight size={17} aria-hidden="true" />
                Preview Resume
              </a>

              {/* DOWNLOAD RESUME */}
              <a
                href="/Deepesh_resume_final.pdf"
                download
                className="inline-flex items-center gap-2.5 border border-border bg-surface/60 px-5 py-4 text-sm text-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              >
                <Download size={17} aria-hidden="true" />
                Download Resume
              </a>
            </div>

            {/* SECONDARY PROFILE LINKS */}
            <div className="animate-fade-up animate-delay-3 mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors duration-200 hover:text-accent"
              >
                <GitBranch size={15} aria-hidden="true" />
                GitHub
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors duration-200 hover:text-accent"
              >
                <BriefcaseBusiness size={15} aria-hidden="true" />
                LinkedIn
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>

              <a
                href={PROFILE.hackerrank}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors duration-200 hover:text-accent"
              >
                <Code2 size={15} aria-hidden="true" />
                HackerRank
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* PORTFOLIO STATISTICS */}
          <div className="animate-fade-up animate-delay-3 mt-20 grid grid-cols-1 gap-3 sm:mt-24 sm:grid-cols-3">
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="hero-stat-card">
                <span className="hero-stat-value block">
                  {stat.value}
                </span>

                <span className="hero-stat-label block font-mono uppercase tracking-widest">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* SCROLL CUE */}
          <div className="mt-10">
            <Link href="#projects" className="hero-scroll-cue">
              <ArrowDown size={14} aria-hidden="true" />
              <span>Scroll to explore</span>
            </Link>
          </div>
        </section>

        {/* PROJECTS */}
        <section
          id="projects"
          aria-labelledby="projects-heading"
          className="section-shell border-t border-border"
        >
          <div className="container-shell">
            <ScrollReveal>
              <div>
                <span className="section-label">01 / SELECTED WORK</span>

                <h2
                  id="projects-heading"
                  className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl"
                >
                  Systems I&apos;ve built.
                </h2>

                <p className="mt-5 max-w-2xl leading-7 text-muted">
                  Engineering projects focused on backend infrastructure,
                  durable storage, concurrency, and practical software design.
                </p>
              </div>
            </ScrollReveal>

            {/* FOUR FEATURED PROJECTS */}
            <div className="mt-12">
              <ScrollReveal>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-mono text-xs uppercase tracking-widest text-muted">
                    Featured Engineering Projects
                  </h3>

                  <span className="font-mono text-xs text-subtle">
                    {String(FEATURED_PROJECTS.length).padStart(2, "0")} PROJECTS
                  </span>
                </div>
              </ScrollReveal>

              <div className="grid items-stretch gap-6 lg:grid-cols-2">
                {FEATURED_PROJECTS.map((project) => (
                  <ScrollReveal key={project.title}>
                    <ProjectCard project={project} variant="featured" />
                  </ScrollReveal>
                ))}
              </div>
            </div>

            {/* TWO ADDITIONAL PROJECTS */}
            <div className="mt-14">
              <ScrollReveal>
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-widest text-muted">
                      Additional Systems Projects
                    </h3>

                    <p className="mt-2 text-sm text-subtle">
                      More work in systems programming and concurrent software.
                    </p>
                  </div>

                  <span className="font-mono text-xs text-subtle">
                    {String(ADDITIONAL_PROJECTS.length).padStart(2, "0")} PROJECTS
                  </span>
                </div>
              </ScrollReveal>

              <div className="mt-6 grid items-stretch gap-5 lg:grid-cols-2">
                {ADDITIONAL_PROJECTS.map((project) => (
                  <ScrollReveal key={project.title}>
                    <ProjectCard project={project} variant="additional" />
                  </ScrollReveal>
                ))}
              </div>
            </div>

            {/* ALL REPOSITORIES LINK */}
            <ScrollReveal>
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border border-border bg-surface px-6 py-5">
                <p className="text-sm text-muted">
                  Explore more experiments, coursework, and repositories on GitHub.
                </p>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs text-accent transition-colors duration-200 hover:text-accent-secondary"
                >
                  github.com/deepesh-kumar-pandey
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="section-shell border-t border-border"
        >
          <div className="container-shell">
            <ScrollReveal>
              <div>
                <span className="section-label">02 / ABOUT</span>

                <h2
                  id="about-heading"
                  className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl"
                >
                  Interested in what happens beneath the surface.
                </h2>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="mt-8 grid gap-8 lg:grid-cols-3">
                <p className="max-w-2xl leading-8 text-muted lg:col-span-2">
                  I&apos;m a Computer Science undergraduate at Parul University
                  focused on backend development, systems programming, and
                  understanding how software behaves internally. Across Go and
                  C++, I enjoy working with concurrency, databases, write-ahead
                  logs, and fault-tolerant execution paths—aiming to build
                  systems that handle failures predictably and make efficient
                  use of compute and storage.
                </p>

                <ul className="space-y-3 border-l border-border pl-6 font-mono text-xs text-muted">
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
                    Backend services &amp; HTTP APIs
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
                    Operating systems &amp; concurrency
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
                    Databases &amp; persistent storage
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
                    Reliability &amp; crash recovery
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
                    Benchmarking &amp; optimization
                  </li>
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* SKILLS */}
        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="section-shell border-t border-border"
        >
          <div className="container-shell">
            <ScrollReveal>
              <div>
                <span className="section-label">03 / TOOLKIT</span>

                <h2
                  id="skills-heading"
                  className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl"
                >
                  Technologies I work with.
                </h2>
              </div>
            </ScrollReveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {SKILL_GROUPS.map((group) => (
                <ScrollReveal key={group.title}>
                  <div className="h-full border border-border bg-surface p-6 transition-colors duration-200 hover:border-border/80">
                    <h3 className="mb-6 font-mono text-sm text-accent">
                      {group.title}
                    </h3>

                    <ul className="space-y-4">
                      {group.skills.map((item) => (
                        <li
                          key={item}
                          className="border-b border-border pb-3 text-sm text-muted last:border-b-0 last:pb-0"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="section-shell border-t border-border"
        >
          <div className="container-shell">
            <ScrollReveal>
              <div>
                <span className="section-label">04 / CONTACT</span>

                <h2
                  id="contact-heading"
                  className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl"
                >
                  Let&apos;s Connect
                </h2>

                <p className="mt-5 max-w-2xl leading-7 text-muted">
                  I&apos;m always open to connecting with developers, discussing
                  interesting engineering problems, and exploring software
                  development opportunities. Feel free to reach out.
                </p>
              </div>
            </ScrollReveal>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {/* EMAIL */}
              <ScrollReveal>
                <div className="group flex h-full flex-col justify-between border border-border bg-surface p-6 transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-surface-hover">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs uppercase tracking-wider text-accent">
                        Email
                      </span>

                      <Mail
                        size={18}
                        aria-hidden="true"
                        className="text-muted transition-colors duration-200 group-hover:text-accent"
                      />
                    </div>

                    <p className="mt-5 break-all font-mono text-sm font-medium text-foreground">
                      {PROFILE.email}
                    </p>

                    <p className="mt-3 text-sm leading-6 text-muted">
                      Send an email directly via your default mail client.
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={PROFILE.emailHref}
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors duration-200 hover:text-accent"
                    >
                      Write a message
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>

                    <CopyEmailButton email={PROFILE.email} />
                  </div>
                </div>
              </ScrollReveal>

              {/* LINKEDIN */}
              <ScrollReveal>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Deepesh Kumar Pandey's LinkedIn profile (opens in a new tab)"
                  className="group flex h-full flex-col justify-between border border-border bg-surface p-6 transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-surface-hover"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs uppercase tracking-wider text-accent">
                        LinkedIn
                      </span>

                      <BriefcaseBusiness
                        size={18}
                        aria-hidden="true"
                        className="text-muted transition-colors duration-200 group-hover:text-accent"
                      />
                    </div>

                    <p className="mt-5 font-mono text-sm font-medium text-foreground">
                      LinkedIn Profile
                    </p>

                    <p className="mt-3 text-sm leading-6 text-muted">
                      Connect professionally or reach out regarding backend and
                      systems engineering roles.
                    </p>
                  </div>

                  <span className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors duration-200 group-hover:text-accent">
                    Open LinkedIn
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </a>
              </ScrollReveal>

              {/* GITHUB */}
              <ScrollReveal>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Deepesh Kumar Pandey's GitHub profile (opens in a new tab)"
                  className="group flex h-full flex-col justify-between border border-border bg-surface p-6 transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-surface-hover"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs uppercase tracking-wider text-accent">
                        GitHub
                      </span>

                      <GitBranch
                        size={18}
                        aria-hidden="true"
                        className="text-muted transition-colors duration-200 group-hover:text-accent"
                      />
                    </div>

                    <p className="mt-5 font-mono text-sm font-medium text-foreground">
                      GitHub Profile
                    </p>

                    <p className="mt-3 text-sm leading-6 text-muted">
                      Want to explore more of my work? Visit my GitHub profile
                      to discover additional projects and repositories.
                    </p>
                  </div>

                  <span className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors duration-200 group-hover:text-accent">
                    Explore repositories
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </a>
              </ScrollReveal>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-border py-10">
        <div className="container-shell flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-sm">
              deepesh<span className="text-accent">@systems</span>
            </p>

            <p className="mt-2 text-xs text-subtle">
              Building reliable systems, one layer at a time.
            </p>
          </div>

          <div className="flex items-center gap-5 text-muted">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="transition-colors duration-200 hover:text-accent"
            >
              <GitBranch size={19} aria-hidden="true" />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="transition-colors duration-200 hover:text-accent"
            >
              <BriefcaseBusiness size={19} aria-hidden="true" />
            </a>

            <a
              href={PROFILE.hackerrank}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="HackerRank Profile"
              className="transition-colors duration-200 hover:text-accent"
            >
              <Code2 size={19} aria-hidden="true" />
            </a>

            <a
              href={PROFILE.emailHref}
              aria-label={`Email ${PROFILE.email}`}
              className="transition-colors duration-200 hover:text-accent"
            >
              <Mail size={19} aria-hidden="true" />
            </a>
          </div>

          <p className="font-mono text-xs text-subtle">
            © 2026 {PROFILE.fullName}
          </p>
        </div>
      </footer>
    </div>
  );
}
