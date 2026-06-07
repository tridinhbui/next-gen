import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { playbookItems } from "@/lib/data";

export function Playbook() {
  return (
    <section id="playbook" className="bg-page section-padding">
      <div className="page-container">
        <SectionHeading
          eyebrow="The playbook"
          title="The Recruiting Playbook Schools Don't Teach You"
          subtitle="Not motivational fluff — the exact strategies, scripts, and frameworks our mentors used to land offers, packaged into a system you can follow step by step."
        />

        <div className="grid gap-3 sm:grid-cols-2">
          {playbookItems.map((item, i) => (
            <FadeIn key={item} delay={i * 0.04}>
              <div className="luxury-card luxury-card-hover flex items-start gap-4 rounded-xl p-5 sm:p-6">
                <span className="mt-0.5 text-xs font-medium tabular-nums text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-sm leading-relaxed text-navy sm:text-[15px]">{item}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
