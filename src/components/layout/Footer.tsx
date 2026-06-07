import Link from "next/link";
import { siteConfig } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-surface">
      <div className="page-container section-padding !py-12 sm:!py-14">
        <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:justify-between sm:text-left">
          <div className="flex items-center gap-3">
            <span className="gradient-bg flex h-8 w-8 items-center justify-center rounded-md text-xs font-semibold text-white">
              N
            </span>
            <span className="text-sm font-semibold tracking-tight text-navy">
              {siteConfig.name}
            </span>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Secret strategies to land internships and full-time offers in the US,
            Canada, and Australia.
          </p>
          <Link
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-accent transition-colors hover:text-navy"
          >
            {siteConfig.instagram}
          </Link>
        </div>
        <div className="divider-line mt-10" />
        <p className="mt-6 text-center text-xs text-muted">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
