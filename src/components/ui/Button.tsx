import Link from "next/link";
import { type ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  external?: boolean;
  className?: string;
};

const variants = {
  primary:
    "gradient-bg text-white shadow-[0_4px_24px_rgba(6,21,40,0.18)] hover:shadow-[0_8px_32px_rgba(6,21,40,0.22)] hover:brightness-110",
  secondary:
    "border border-[var(--border-strong)] bg-surface text-[var(--navy-900)] hover:bg-[var(--surface-muted)]",
  ghost: "text-[var(--navy-700)] hover:text-[var(--navy-950)] hover:bg-[var(--surface-muted)]",
};

export function Button({
  href,
  children,
  variant = "primary",
  external,
  className = "",
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 ${variants[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
