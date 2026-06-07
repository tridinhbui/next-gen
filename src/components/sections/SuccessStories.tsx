import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { successStories } from "@/lib/data";

export function SuccessStories() {
  return (
    <section id="stories" className="bg-page section-padding">
      <div className="page-container">
        <SectionHeading
          eyebrow="Success stories"
          title="Real Outcomes. Real Transformations."
          subtitle="These are not lucky breaks. Each story follows the same pattern: a student stuck in the application black hole, a recruiting system built with NextGen, and an offer at the end."
        />

        <div className="grid gap-4 sm:gap-5 lg:grid-cols-2">
          {successStories.map((story, i) => (
            <FadeIn key={story.title} delay={i * 0.08}>
              <article className="luxury-card luxury-card-hover h-full rounded-xl p-6 sm:p-7">
                <h3 className="text-sm font-semibold leading-snug text-accent sm:text-base">
                  {story.title}
                </h3>

                <div className="mt-5 space-y-4">
                  {[
                    { label: "Background", text: story.background },
                    { label: "Challenge", text: story.challenge },
                    { label: "What NextGen helped with", text: story.helped },
                  ].map((field) => (
                    <div key={field.label}>
                      <span className="eyebrow !text-[10px] !tracking-[0.18em] text-muted">
                        {field.label}
                      </span>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{field.text}</p>
                    </div>
                  ))}
                  <div className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface-muted)] p-4">
                    <span className="eyebrow !text-[10px] !tracking-[0.18em]">Final offer</span>
                    <p className="mt-2 text-sm font-medium text-navy">{story.outcome}</p>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
