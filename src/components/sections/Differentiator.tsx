import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  contrastPairs,
  differentiatorPillars,
  differentiatorStory,
  journeySteps,
} from "@/lib/data";

export function Differentiator() {
  return (
    <section id="why-us" className="section-muted section-padding">
      <div className="page-container">
        <SectionHeading
          eyebrow={differentiatorStory.eyebrow}
          title={differentiatorStory.title}
          subtitle={`${differentiatorStory.intro} ${differentiatorStory.turningPoint}`}
        />

        <FadeIn delay={0.1}>
          <blockquote className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
            <p className="text-lg font-medium leading-[1.7] text-navy sm:text-xl">
              &ldquo;{differentiatorStory.belief}&rdquo;
            </p>
          </blockquote>
        </FadeIn>

        <div className="mb-12 space-y-3 sm:mb-16">
          {contrastPairs.map((pair, i) => (
            <FadeIn key={pair.generic} delay={i * 0.06}>
              <div className="luxury-card overflow-hidden rounded-xl">
                <div className="grid sm:grid-cols-2">
                  <div className="border-b border-[var(--border)] bg-[var(--surface-muted)] p-5 sm:border-b-0 sm:border-r sm:p-6">
                    <span className="eyebrow !text-[10px] !tracking-[0.2em] text-muted">
                      Most students get
                    </span>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{pair.generic}</p>
                  </div>
                  <div className="bg-surface p-5 sm:p-6">
                    <span className="eyebrow !text-[10px] !tracking-[0.2em]">NextGen gives you</span>
                    <p className="mt-3 text-sm font-medium leading-relaxed text-navy">
                      {pair.nextgen}
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="mb-12 grid gap-4 sm:mb-16 sm:grid-cols-2 sm:gap-5">
          {differentiatorPillars.map((pillar, i) => (
            <FadeIn key={pillar.title} delay={i * 0.08}>
              <article className="luxury-card luxury-card-hover flex h-full flex-col rounded-xl p-6 sm:p-7">
                <h3 className="text-base font-semibold text-navy sm:text-lg">{pillar.title}</h3>
                <p className="mt-4 flex-1 text-sm leading-[1.75] text-muted sm:text-[15px]">
                  {pillar.story}
                </p>
                <p className="mt-5 border-t border-[var(--border)] pt-5 text-sm font-medium text-accent">
                  {pillar.highlight}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <div className="luxury-card rounded-xl p-6 sm:p-10">
            <h3 className="text-center text-lg font-semibold text-navy sm:text-xl">
              The journey we take you through
            </h3>
            <div className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-6">
              {journeySteps.map((step, i) => (
                <div key={step.phase} className="text-center sm:text-left">
                  <span className="text-xs font-medium tabular-nums text-muted">
                    0{i + 1}
                  </span>
                  <h4 className="mt-2 font-semibold text-navy">{step.phase}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
