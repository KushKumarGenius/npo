"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/70">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        aria-hidden
      >
        <div className="absolute -left-24 top-0 h-[420px] w-[420px] rounded-full bg-brand-800/[0.07] blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-[380px] w-[380px] rounded-full bg-brand-600/[0.08] blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-16 md:px-8 md:pb-28 md:pt-24">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 text-[13px] font-medium uppercase tracking-[0.22em] text-muted-foreground"
        >
          Tech Access Initiative
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl text-balance text-[40px] font-semibold leading-[1.08] tracking-tight text-foreground md:text-[56px] md:leading-[1.05]"
        >
          Technology should meet you where you are—not the other way around.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-2xl text-pretty text-[17px] leading-relaxed text-muted-foreground md:text-[18px]"
        >
          We help neighbors, students, and families get reliable access to
          devices, software, and guidance—without friction, judgment, or
          needless paperwork.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link href="/request">Request help</Link>
          </Button>
          <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
            <Link href="/about">Learn more</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
