import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { outcomeCards } from "@/lib/data";

export function Outcomes() {
  return (
    <section id="results" className="section-muted section-padding">
      <div className="page-container">
        <SectionHeading eyebrow="Proven results" title="Results That Matter" />

        <div className="grid gap-px overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 sm:rounded-2xl lg:grid-cols-4">
          {outcomeCards.map((card, i) => (
            <FadeIn key={card.label} delay={i * 0.08}>
              <div className="luxury-card luxury-card-hover h-full bg-surface p-6 sm:p-8">
                <div className="text-2xl font-semibold tracking-tight text-navy sm:text-3xl">
                  {card.stat}
                </div>
                <h3 className="mt-3 text-sm font-semibold text-navy">{card.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {card.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
