import { FadeIn } from "./FadeIn";

type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  eyebrow?: string;
};

export function SectionHeading({
  title,
  subtitle,
  align = "center",
  className = "",
  eyebrow,
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <FadeIn className={`max-w-2xl mb-10 sm:mb-14 lg:mb-16 ${alignClass} ${className}`}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 className="text-2xl font-semibold leading-[1.2] tracking-tight text-navy sm:text-3xl lg:text-[2.75rem]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-[1.75] text-muted sm:mt-5 sm:text-lg">
          {subtitle}
        </p>
      )}
    </FadeIn>
  );
}
