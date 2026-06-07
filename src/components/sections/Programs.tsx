import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { programs } from "@/lib/data";

export function Programs() {
  return (
    <section id="programs" className="section-muted section-padding">
      <div className="page-container">
        <SectionHeading eyebrow="How we help" title="How We Help" />

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {programs.map((program, i) => (
            <FadeIn key={program.title} delay={i * 0.07}>
              <div className="luxury-card luxury-card-hover flex h-full flex-col rounded-xl p-6 sm:p-7">
                <h3 className="text-base font-semibold text-navy">{program.title}</h3>

                <div className="mt-5 flex-1 space-y-4">
                  <div>
                    <span className="eyebrow !text-[10px] !tracking-[0.18em]">What you get</span>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{program.youGet}</p>
                  </div>
                  <div>
                    <span className="eyebrow !text-[10px] !tracking-[0.18em]">Who it&apos;s for</span>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{program.forWho}</p>
                  </div>
                  <div>
                    <span className="eyebrow !text-[10px] !tracking-[0.18em]">Outcome</span>
                    <p className="mt-2 text-sm font-medium text-navy">{program.outcome}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
