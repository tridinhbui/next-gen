import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { problemCards } from "@/lib/data";

export function Problem() {
  return (
    <section className="bg-page section-padding">
      <div className="page-container">
        <SectionHeading
          eyebrow="The real problem"
          title="Getting a Job Abroad Is Not Just About Applying Online"
          subtitle="If you have ever felt like you are doing everything right and still getting rejected — you are not alone. The system was not built to explain itself. That gap is exactly why NextGen exists."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {problemCards.map((card, i) => (
            <FadeIn key={card.title} delay={i * 0.06}>
              <div className="luxury-card luxury-card-hover h-full rounded-xl p-6 sm:p-7">
                <div className="mb-4 h-px w-8 bg-[var(--navy-800)]" />
                <h3 className="text-sm font-semibold text-navy sm:text-base">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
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
