"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useInView } from "react-intersection-observer";

interface StatItem {
  label: string;
  value: number;
  suffix?: string;
}

const stats: StatItem[] = [
  { label: "Projects Completed", value: 10, suffix: "+" },
  { label: "Hackathons & Competitions", value: 5, suffix: "+" },
  { label: "Technologies Mastered", value: 20, suffix: "+" },
];

const COUNT_STEPS = 30;
const COUNT_STEP_MS = 30;

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true });

  useEffect(() => {
    if (!inView || prefersReducedMotion) return;

    let step = 0;
    const timer = setInterval(() => {
      step += 1;
      if (step >= COUNT_STEPS) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.round((value * step) / COUNT_STEPS));
      }
    }, COUNT_STEP_MS);

    return () => clearInterval(timer);
  }, [inView, value, prefersReducedMotion]);

  const shownValue = prefersReducedMotion ? value : displayValue;

  return (
    <p ref={ref} className="font-display text-4xl font-bold tabular-nums text-foreground md:text-5xl">
      <span aria-hidden="true">
        {shownValue}
        {suffix}
      </span>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
    </p>
  );
}

export default function StatsCounter() {
  return (
    <section aria-label="Highlights" className="border-y border-border bg-surface">
      <ul className="mx-auto grid max-w-6xl divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
        {stats.map((stat) => (
          <li key={stat.label} className="flex flex-col gap-1 px-4 py-8 md:px-8">
            <AnimatedCounter value={stat.value} suffix={stat.suffix} />
            <span className="text-sm font-medium text-muted-foreground">{stat.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
