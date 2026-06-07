import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/lib/data";

const communityPerks = [
  "Recruiting resources & templates",
  "Peer support network",
  "Live workshops & sessions",
  "Job-search accountability",
  "Real examples from offer winners",
];

export function Community() {
  return (
    <section id="community" className="bg-page section-padding">
      <div className="page-container">
        <div className="luxury-card rounded-xl p-6 sm:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Community"
                title="You Don't Need to Figure This Out Alone"
                subtitle="Members get access to recruiting resources, peer support, workshops, templates, job-search accountability, and real examples from people who have already landed offers."
                align="left"
                className="mb-8 sm:mb-10"
              />
              <FadeIn>
                <Button href={siteConfig.communityUrl} className="w-full sm:w-auto">
                  Join NextGen Community
                </Button>
              </FadeIn>
            </div>

            <div className="space-y-2">
              {communityPerks.map((perk, i) => (
                <FadeIn key={perk} delay={i * 0.05}>
                  <div className="flex items-center gap-4 border-b border-[var(--border)] py-4 last:border-0">
                    <span className="text-xs font-medium tabular-nums text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm text-navy">{perk}</span>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
