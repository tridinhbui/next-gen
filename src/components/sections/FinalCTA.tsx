import { FadeIn } from "@/components/ui/FadeIn";
import { siteConfig } from "@/lib/data";

export function FinalCTA() {
  return (
    <section id="apply" className="section-muted section-padding">
      <div className="page-container">
        <FadeIn>
          <div className="gradient-bg rounded-xl px-6 py-12 text-center sm:rounded-2xl sm:px-12 sm:py-16 lg:py-20">
            <p className="eyebrow !text-white/50">Start your journey</p>
            <h2 className="mx-auto mt-4 max-w-lg text-2xl font-semibold leading-[1.2] tracking-tight text-white sm:text-3xl lg:text-4xl">
              Your Next Offer Starts with the Right Strategy
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-white/70 sm:text-base">
              Stop guessing. Build a clear recruiting system with NextGen Mentorship.
            </p>
            <div className="mt-8 flex w-full flex-col items-stretch justify-center gap-3 sm:mt-10 sm:flex-row sm:items-center sm:justify-center sm:gap-4">
              <a
                href={siteConfig.applyUrl}
                className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-medium tracking-wide text-[var(--navy-900)] transition-all hover:bg-white/95 sm:px-8"
              >
                Apply for Mentorship
              </a>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-white/25 px-6 py-3 text-sm font-medium tracking-wide text-white transition-all hover:bg-white/10 sm:px-8"
              >
                Follow {siteConfig.instagram}
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
