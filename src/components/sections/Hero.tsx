"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { credibilityBadges, siteConfig } from "@/lib/data";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-page pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pt-44 lg:pb-32">
      <div className="hero-glow pointer-events-none absolute inset-0" />

      <div className="page-container relative">
        <FadeIn>
          <p className="eyebrow mb-6 sm:mb-8">Career mentorship for international students</p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h1 className="max-w-3xl text-[1.875rem] font-semibold leading-[1.12] tracking-tight text-navy min-[400px]:text-4xl sm:text-5xl lg:text-[3.25rem]">
            Land Your Dream Job in the{" "}
            <span className="gradient-text">US, Canada, and Australia</span>
          </h1>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p className="mt-6 max-w-xl text-base leading-[1.8] text-muted sm:mt-8 sm:text-lg">
            NextGen Mentorship gives international students the secret recruiting
            strategies, insider frameworks, and structured mentorship from people
            who have already landed offers.
          </p>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
            <Button href={siteConfig.applyUrl} className="w-full sm:w-auto">
              Apply for Mentorship
            </Button>
            <Button href="#stories" variant="secondary" className="w-full sm:w-auto">
              See Success Stories
            </Button>
          </div>
          <Link
            href="#why-us"
            className="mt-4 inline-block text-sm font-medium text-accent transition-colors hover:text-navy"
          >
            Why we&apos;re different →
          </Link>
        </FadeIn>

        <FadeIn delay={0.4}>
          <div className="mt-14 flex flex-wrap gap-x-6 gap-y-2 sm:mt-16">
            {credibilityBadges.map((badge) => (
              <span key={badge} className="text-xs font-medium tracking-wide text-muted sm:text-sm">
                {badge}
              </span>
            ))}
          </div>
        </FadeIn>

        <motion.div
          className="mt-14 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--border)] sm:mt-20 sm:rounded-2xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {[
            { value: "150+", label: "Offers landed" },
            { value: "4 yrs", label: "Mentorship" },
            { value: "3", label: "Markets" },
          ].map((item) => (
            <div key={item.label} className="bg-surface px-3 py-5 text-center sm:px-6 sm:py-8">
              <div className="text-xl font-semibold tracking-tight text-navy sm:text-3xl">
                {item.value}
              </div>
              <div className="mt-1 text-[10px] font-medium uppercase tracking-widest text-muted sm:mt-2 sm:text-xs">
                {item.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
