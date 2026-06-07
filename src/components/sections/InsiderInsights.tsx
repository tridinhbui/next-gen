import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { insightCategories } from "@/lib/data";

export function InsiderInsights() {
  return (
    <section className="section-muted section-padding">
      <div className="page-container">
        <SectionHeading
          eyebrow="Insider knowledge"
          title="Deeper Tips. Real Recruiting Insights."
          subtitle="Insider knowledge you won't find in career centers or generic job-search blogs."
        />

        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {insightCategories.map((category, i) => (
            <FadeIn key={category.title} delay={i * 0.04}>
              <div className="luxury-card luxury-card-hover h-full rounded-xl p-5 sm:p-6">
                <div className="mb-4 h-px w-6 bg-[var(--navy-700)]" />
                <h3 className="text-sm font-semibold text-navy">{category.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {category.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
