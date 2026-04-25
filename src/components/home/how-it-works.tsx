import { CalendarDays, MessageCircle, Sparkles } from "lucide-react";

const steps = [
  {
    title: "Tell us what you need",
    body: "Share a few details in a simple form—no accounts, no maze of menus.",
    icon: MessageCircle,
  },
  {
    title: "We review with care",
    body: "Our team reads every submission and follows up with clear next steps.",
    icon: CalendarDays,
  },
  {
    title: "Support that sticks",
    body: "From devices to training, we aim for solutions that last beyond a single moment.",
    icon: Sparkles,
  },
] as const;

export function HowItWorks() {
  return (
    <section className="border-b border-border/70">
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-8 md:py-28">
        <div className="max-w-2xl">
          <p className="text-[13px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
            How it works
          </p>
          <h2 className="mt-4 text-balance text-[32px] font-semibold leading-tight tracking-tight text-foreground md:text-[36px]">
            A simple path from request to resolution.
          </h2>
        </div>
        <div className="mt-14 grid gap-8 md:mt-16 md:grid-cols-3 md:gap-8">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className="group rounded-2xl border border-border bg-surface p-8 shadow-card transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-soft"
            >
              <div className="mb-6 inline-flex size-11 items-center justify-center rounded-xl border border-border bg-background text-brand-800 transition-transform duration-200 group-hover:scale-[1.02]">
                <step.icon className="size-5" strokeWidth={1.5} />
              </div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Step {i + 1}
              </p>
              <h3 className="mt-2 text-[20px] font-semibold tracking-tight text-foreground">
                {step.title}
              </h3>
              <p className="mt-3 text-[16px] leading-relaxed text-muted-foreground">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
