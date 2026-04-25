"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

function CountUp({ end, suffix = "" }: { end: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const duration = 1400;
    const ease = (t: number) => 1 - Math.pow(1 - t, 3);

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setValue(Math.round(end * ease(p)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, end]);

  return (
    <span ref={ref}>
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

const stats = [
  { label: "Requests guided", end: 1280, suffix: "+" },
  { label: "Avg. first response", end: 36, suffix: "h" },
  { label: "Communities served", end: 42, suffix: "" },
] as const;

export function ImpactStats() {
  return (
    <section className="border-b border-border/70 bg-surface">
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-8 md:py-28">
        <div className="max-w-2xl">
          <p className="text-[13px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Impact
          </p>
          <h2 className="mt-4 text-balance text-[32px] font-semibold leading-tight tracking-tight text-foreground md:text-[36px]">
            Numbers only matter when they represent people.
          </h2>
        </div>
        <div className="mt-14 grid gap-8 sm:grid-cols-3 md:mt-16">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border border-border bg-background p-8 text-center shadow-card md:p-10"
            >
              <p className="text-[40px] font-semibold tracking-tight text-brand-900 md:text-[48px]">
                <CountUp end={s.end} suffix={s.suffix} />
              </p>
              <p className="mt-3 text-[14px] leading-snug text-muted-foreground">
                {s.label}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center text-[13px] text-muted-foreground">
          Illustrative figures for demonstration purposes.
        </p>
      </div>
    </section>
  );
}
