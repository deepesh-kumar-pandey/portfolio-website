"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

export function Navbar({ githubUrl }: { githubUrl: string }) {
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <nav
        aria-label="Primary navigation"
        className="container-shell flex h-20 items-center justify-between gap-4"
      >
        <Link
          href="#home"
          className="font-mono text-sm font-semibold tracking-tight transition-colors hover:text-accent"
        >
          deepesh<span className="text-accent">@systems</span>
          <span className="text-accent">:~$</span>
          <span className="ml-1 animate-pulse text-accent" aria-hidden="true">
            _
          </span>
        </Link>

        <div className="hidden items-center gap-7 text-sm md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`relative py-1 transition-colors duration-200 ${
                  isActive ? "text-foreground" : "text-muted hover:text-accent"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-px bg-accent"
                  />
                )}
              </Link>
            );
          })}

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition-colors duration-200 hover:text-accent"
          >
            GitHub ↗
          </a>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="#contact"
            className="hidden border border-border px-4 py-2 text-sm transition-colors duration-200 hover:border-accent hover:text-accent sm:inline-flex"
          >
            Contact
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex items-center justify-center border border-border p-2 text-muted transition-colors duration-200 hover:border-accent hover:text-foreground md:hidden"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="border-t border-border bg-surface md:hidden"
        >
          <div className="container-shell flex flex-col py-4">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? "location" : undefined}
                  className={`border-b border-border/60 py-3 font-mono text-sm transition-colors duration-200 ${
                    isActive ? "text-accent" : "text-muted hover:text-foreground"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="py-3 font-mono text-sm text-muted transition-colors duration-200 hover:text-accent"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
