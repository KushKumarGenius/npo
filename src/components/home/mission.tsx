import { Separator } from "@/components/ui/separator";

export function Mission() {
  return (
    <section className="border-b border-border/70 bg-surface">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:gap-16 md:px-8 md:py-28">
        <div className="space-y-6">
          <p className="text-[13px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Mission
          </p>
          <h2 className="text-balance text-[32px] font-semibold leading-tight tracking-tight text-foreground md:text-[36px]">
            Access is a small word with a big footprint.
          </h2>
          <p className="text-pretty text-[17px] leading-relaxed text-muted-foreground md:text-[18px]">
            A working laptop, a stable internet setup, the right app
            permissions—these things decide who can learn, work, and stay
            connected. We remove the guesswork with a calm, human process built
            on respect for your time and dignity.
          </p>
        </div>
        <div className="relative rounded-2xl border border-border bg-background p-8 shadow-card md:p-10">
          <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-brand-800/25 to-transparent" />
          <blockquote className="text-[18px] font-medium leading-relaxed text-foreground md:text-[20px]">
            “We don’t measure success in headlines. We measure it in the quiet
            relief of someone who finally has what they need.”
          </blockquote>
          <Separator className="my-8 bg-border/80" />
          <p className="text-[14px] leading-relaxed text-muted-foreground">
            Every request is read by a real person. Every step is designed to
            feel steady, clear, and kind—because asking for help should never
            feel like a performance.
          </p>
        </div>
      </div>
    </section>
  );
}
