"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/data";

const navLinks = [
  { label: "Results", href: "#results" },
  { label: "Why Us", href: "#why-us" },
  { label: "Playbook", href: "#playbook" },
  { label: "Programs", href: "#programs" },
  { label: "Stories", href: "#stories" },
  { label: "Community", href: "#community" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--border)] bg-surface/95 backdrop-blur-md">
      <nav className="page-container flex items-center justify-between py-4">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <span className="gradient-bg flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-xs font-semibold text-white">
            N
          </span>
          <span className="truncate text-sm font-semibold tracking-tight text-navy sm:text-base">
            {siteConfig.name}
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[13px] font-medium tracking-wide text-muted transition-colors hover:text-navy"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <Button href={siteConfig.communityUrl} variant="secondary" className="px-4 py-2.5 text-xs">
            Join Community
          </Button>
          <Button href={siteConfig.applyUrl} className="px-4 py-2.5 text-xs">
            Apply
          </Button>
        </div>

        <button
          type="button"
          className="relative flex h-10 w-10 items-center justify-center md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span className={`absolute block h-px w-5 bg-[var(--navy-950)] transition-all duration-200 ${open ? "rotate-45" : "-translate-y-1.5"}`} />
          <span className={`absolute block h-px w-5 bg-[var(--navy-950)] transition-all duration-200 ${open ? "opacity-0" : ""}`} />
          <span className={`absolute block h-px w-5 bg-[var(--navy-950)] transition-all duration-200 ${open ? "-rotate-45" : "translate-y-1.5"}`} />
        </button>
      </nav>

      {open && (
        <div className="border-t border-[var(--border)] bg-surface px-5 py-5 md:hidden">
          <div className="flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="border-b border-[var(--border)] px-1 py-3.5 text-sm text-navy last:border-0"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 flex flex-col gap-2">
              <Button href={siteConfig.communityUrl} variant="secondary" className="w-full">
                Join Community
              </Button>
              <Button href={siteConfig.applyUrl} className="w-full">
                Apply for Mentorship
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
