
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  GitBranch,
  Lightbulb,
  ShieldCheck,
  Scale,
  Target,
} from "lucide-react";

import {
  ADDITIONAL_PROJECTS,
  FEATURED_PROJECTS,
} from "@/data/portfolio";

import { BenchmarkCharts } from "@/components/BenchmarkCharts";

import {
  AgentHarnessArchitectureDiagram,
  AutomationEngineArchitectureDiagram,
  DeepGuardArchitectureDiagram,
  DurableLogCacheArchitectureDiagram,
  TaskSchedulerArchitectureDiagram,
  WebhookArchitectureDiagram,
} from "@/components/ArchitectureDiagrams";

const ALL_PROJECTS = [
  ...FEATURED_PROJECTS,
  ...ADDITIONAL_PROJECTS,
];

function createSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getProject(slug: string) {
  return ALL_PROJECTS.find(
    (project) => createSlug(project.title) === slug,
  );
}

function getArchitectureDiagram(slug: string) {
  switch (slug) {
    case "webhook-engine":
      return WebhookArchitectureDiagram;

    case "durable-log-cache-engine":
      return DurableLogCacheArchitectureDiagram;

    case "automation-engine":
      return AutomationEngineArchitectureDiagram;

    case "agent-harness":
      return AgentHarnessArchitectureDiagram;

    case "deepguard":
      return DeepGuardArchitectureDiagram;

    case "task-scheduler":
      return TaskSchedulerArchitectureDiagram;

    default:
      return null;
  }
}

export function generateStaticParams() {
  return ALL_PROJECTS.map((project) => ({
    slug: createSlug(project.title),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} | Deepesh Kumar Pandey`,
    description: project.description,
    openGraph: {
      title: `${project.title} | Deepesh Kumar Pandey`,
      description: project.description,
      type: "article",
    },
  };
}

function ProjectPageFallback() {
  return (
    <main className="min-h-screen">
      <header className="border-b border-border">
        <div className="container-shell flex items-center justify-between gap-4 py-5">
          <span className="font-mono text-xs text-muted">
            Loading project...
          </span>

          <Link
            href="/"
            className="font-mono text-sm text-foreground"
          >
            deepesh<span className="text-accent">@systems</span>
          </Link>
        </div>
      </header>

      <section className="container-shell animate-pulse py-20 sm:py-28">
        <div className="h-3 w-32 bg-surface" />
        <div className="mt-7 h-12 max-w-lg bg-surface sm:h-16" />
        <div className="mt-7 h-4 max-w-2xl bg-surface" />
        <div className="mt-3 h-4 max-w-xl bg-surface" />
        <div className="mt-10 h-12 w-40 bg-surface" />
      </section>
    </main>
  );
}

async function ProjectPageContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const ArchitectureDiagram = getArchitectureDiagram(slug);
  const caseStudy = project.caseStudy;

  const hasBenchmarks = Boolean(
    project.benchmarks?.length ||
      project.benchmarkCharts?.length,
  );

  return (
    <main className="min-h-screen">
      {/* HEADER */}
      <header className="border-b border-border">
        <div className="container-shell flex items-center justify-between gap-4 py-5">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Back to projects
          </Link>

          <Link
            href="/"
            className="font-mono text-sm text-foreground transition-colors hover:text-accent"
          >
            deepesh<span className="text-accent">@systems</span>
          </Link>
        </div>
      </header>

      <article>
        {/* PROJECT INTRODUCTION */}
        <section className="container-shell py-20 sm:py-28">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-wider text-accent">
              {project.category}
            </span>

            {project.status && (
              <span className="border border-accent-secondary/40 bg-accent-secondary/10 px-2.5 py-1 font-mono text-[11px] text-accent-secondary">
                {project.status}
              </span>
            )}
          </div>

          <h1 className="mt-6 max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl">
            {project.title}
            <span className="text-accent">.</span>
          </h1>

          <p className="mt-7 max-w-3xl text-lg leading-8 text-muted">
            {project.description}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-accent px-5 py-3.5 text-sm font-semibold text-background transition-colors hover:bg-accent-secondary"
            >
              <GitBranch size={16} aria-hidden="true" />
              View source code
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>

            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 border border-border px-5 py-3.5 text-sm text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              All projects
            </Link>
          </div>
        </section>

        {/* TECHNOLOGY STACK */}
        <section className="border-y border-border bg-surface">
          <div className="container-shell py-8">
            <h2 className="font-mono text-xs uppercase tracking-widest text-muted">
              Technology Stack
            </h2>

            <ul className="mt-5 flex flex-wrap gap-2.5">
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="border border-border bg-background px-3 py-2 font-mono text-xs text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ARCHITECTURE */}
        {ArchitectureDiagram && (
          <section
            className="container-shell py-16 sm:py-20"
            aria-labelledby="architecture-heading"
          >
            <span className="section-label">
              SYSTEM DESIGN
            </span>

            <h2
              id="architecture-heading"
              className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              Architecture overview.
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-muted">
              A high-level view of how the main components interact
              throughout the processing pipeline.
            </p>

            <div className="mt-8">
              <ArchitectureDiagram />
            </div>
          </section>
        )}

        {/* PROBLEM OVERVIEW */}
        {caseStudy && (
          <section className="border-t border-border bg-surface">
            <div className="container-shell py-16 sm:py-20">
              <div className="flex items-center gap-3">
                <Target
                  size={19}
                  className="text-accent"
                  aria-hidden="true"
                />

                <span className="section-label">
                  THE PROBLEM
                </span>
              </div>

              <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                What does it solve?
              </h2>

              <p className="mt-6 max-w-3xl text-base leading-8 text-muted">
                {caseStudy.problem}
              </p>
            </div>
          </section>
        )}

        {/* ENGINEERING HIGHLIGHTS */}
        <section className="border-t border-border">
          <div className="container-shell py-16 sm:py-20">
            <span className="section-label">
              IMPLEMENTATION
            </span>

            <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
              Engineering highlights.
            </h2>

            <ul className="mt-9 grid gap-4 md:grid-cols-2">
              {project.highlights.map((highlight, index) => (
                <li
                  key={highlight}
                  className="flex gap-4 border border-border bg-surface p-5"
                >
                  <span className="font-mono text-sm text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <p className="text-sm leading-7 text-muted">
                    {highlight}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* DESIGN DECISIONS */}
        {caseStudy && (
          <section className="border-t border-border bg-surface">
            <div className="container-shell py-16 sm:py-20">
              <div className="flex items-center gap-3">
                <Lightbulb
                  size={19}
                  className="text-accent"
                  aria-hidden="true"
                />

                <span className="section-label">
                  ARCHITECTURAL DECISIONS
                </span>
              </div>

              <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                Design decisions.
              </h2>

              <p className="mt-4 max-w-2xl leading-7 text-muted">
                Key engineering choices that shape the architecture
                and implementation of this project.
              </p>

              <div className="mt-9 grid gap-4 md:grid-cols-2">
                {caseStudy.designDecisions.map((decision, index) => (
                  <article
                    key={decision.title}
                    className="border border-border bg-background p-6"
                  >
                    <span className="font-mono text-xs text-accent">
                      DECISION {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3 className="mt-4 text-base font-semibold text-foreground">
                      {decision.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-muted">
                      {decision.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAILURE HANDLING */}
        {caseStudy && (
          <section className="border-t border-border">
            <div className="container-shell py-16 sm:py-20">
              <div className="flex items-center gap-3">
                <ShieldCheck
                  size={19}
                  className="text-accent"
                  aria-hidden="true"
                />

                <span className="section-label">
                  RELIABILITY
                </span>
              </div>

              <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                Failure handling.
              </h2>

              <p className="mt-4 max-w-2xl leading-7 text-muted">
                How the system responds to failures, unexpected
                conditions, and operational edge cases.
              </p>

              <div className="mt-9 grid gap-4 md:grid-cols-2">
                {caseStudy.failureHandling.map((failure, index) => (
                  <article
                    key={failure.title}
                    className="border border-border bg-surface p-6"
                  >
                    <span className="font-mono text-xs text-accent">
                      SCENARIO {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3 className="mt-4 text-base font-semibold text-foreground">
                      {failure.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-muted">
                      {failure.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ENGINEERING TRADE-OFFS */}
        {caseStudy && (
          <section className="border-t border-border bg-surface">
            <div className="container-shell py-16 sm:py-20">
              <div className="flex items-center gap-3">
                <Scale
                  size={19}
                  className="text-accent"
                  aria-hidden="true"
                />

                <span className="section-label">
                  ENGINEERING ANALYSIS
                </span>
              </div>

              <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                Trade-offs and limitations.
              </h2>

              <p className="mt-4 max-w-2xl leading-7 text-muted">
                Engineering decisions involve compromises. These
                are the important trade-offs and limitations
                considered in this implementation.
              </p>

              <div className="mt-9 space-y-4">
                {caseStudy.tradeoffs.map((tradeoff, index) => (
                  <article
                    key={tradeoff.title}
                    className="grid gap-3 border border-border bg-background p-6 sm:grid-cols-[220px_1fr] sm:gap-8"
                  >
                    <div>
                      <span className="font-mono text-xs text-accent">
                        TRADE-OFF {String(index + 1).padStart(2, "0")}
                      </span>

                      <h3 className="mt-3 text-base font-semibold text-foreground">
                        {tradeoff.title}
                      </h3>
                    </div>

                    <p className="text-sm leading-7 text-muted">
                      {tradeoff.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* BENCHMARKS */}
        {hasBenchmarks && (
          <section className="border-t border-border">
            <div className="container-shell py-16 sm:py-20">
              <span className="section-label">
                PERFORMANCE
              </span>

              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  Measured benchmarks.
                </h2>

                {project.benchmarkNote && (
                  <p className="font-mono text-[11px] leading-5 text-subtle">
                    {project.benchmarkNote}
                  </p>
                )}
              </div>

              {/* BENCHMARK METRIC CARDS */}
              {project.benchmarks &&
                project.benchmarks.length > 0 && (
                  <dl className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {project.benchmarks.map((metric) => (
                      <div
                        key={metric.label}
                        className="border border-border bg-surface p-5"
                      >
                        <dt className="font-mono text-xs uppercase tracking-wider text-muted">
                          {metric.label}
                        </dt>

                        <dd className="mt-3 font-mono text-2xl font-semibold text-foreground">
                          {metric.value}
                        </dd>

                        {metric.detail && (
                          <dd className="mt-2 text-xs leading-5 text-subtle">
                            {metric.detail}
                          </dd>
                        )}
                      </div>
                    ))}
                  </dl>
                )}

              {/* BENCHMARK CHARTS */}
              <BenchmarkCharts
                charts={project.benchmarkCharts}
              />
            </div>
          </section>
        )}

        {/* REPOSITORY */}
        <section className="border-t border-border">
          <div className="container-shell py-16 sm:py-20">
            <div className="flex flex-col justify-between gap-6 border border-border bg-surface p-7 sm:flex-row sm:items-center sm:p-9">
              <div>
                <span className="section-label">
                  SOURCE CODE
                </span>

                <h2 className="mt-3 text-xl font-semibold">
                  Explore the implementation.
                </h2>

                <p className="mt-2 text-sm leading-6 text-muted">
                  Review the source code, documentation, and project
                  history on GitHub.
                </p>
              </div>

              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 border border-accent px-5 py-3.5 font-mono text-xs text-accent transition-colors hover:bg-accent hover:text-background"
              >
                Open GitHub Repository
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8">
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-accent"
              >
                <ArrowLeft size={14} aria-hidden="true" />
                Return to all projects
              </Link>
            </div>
          </div>
        </section>
      </article>

      {/* FOOTER */}
      <footer className="border-t border-border py-7">
        <div className="container-shell flex flex-col justify-between gap-3 sm:flex-row">
          <p className="font-mono text-xs text-subtle">
            © 2026 Deepesh Kumar Pandey
          </p>

          <Link
            href="/"
            className="font-mono text-xs text-muted transition-colors hover:text-accent"
          >
            Portfolio Home
          </Link>
        </div>
      </footer>
    </main>
  );
}

export default function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<ProjectPageFallback />}>
      <ProjectPageContent params={params} />
    </Suspense>
  );
}
