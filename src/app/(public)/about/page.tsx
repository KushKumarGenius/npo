export default function AboutPage() {
  return (
    <div className="border-b border-border/70 bg-surface">
      <div className="mx-auto max-w-3xl px-6 py-20 md:px-8 md:py-28">
        <p className="text-[13px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
          About
        </p>
        <h1 className="mt-4 text-balance text-[40px] font-semibold leading-tight tracking-tight text-foreground md:text-[48px]">
          Why this exists
        </h1>
        <div className="mt-12 space-y-10 text-[17px] leading-relaxed text-muted-foreground md:text-[18px]">
          <p>
            Tech Access started around kitchen tables and classroom doors—places
            where someone quietly mentioned they did not have a charger, a
            laptop that booted, or time to figure out a new portal. Those
            moments add up. They become missed assignments, stalled job
            applications, and unnecessary shame.
          </p>
          <p className="text-foreground">
            We believe dignity is part of infrastructure. So we built a process
            that is calm, predictable, and grounded in listening first.
          </p>
          <h2 className="mt-16 text-[28px] font-semibold tracking-tight text-foreground md:text-[32px]">
            Who it helps
          </h2>
          <p>
            Students balancing homework and part-time work. Parents trying to
            keep up with school portals. Seniors reconnecting with family
            online. Small community groups doing more with less. If technology
            is a gate, we want to hand you the key—not lecture you about the
            lock.
          </p>
          <h2 className="mt-16 text-[28px] font-semibold tracking-tight text-foreground md:text-[32px]">
            Where we are headed
          </h2>
          <p>
            A future where access is not a lottery—where the right tools arrive
            with guidance, patience, and follow-through. We are not trying to be
            the loudest organization in the room. We are trying to be the one
            you can trust when you raise your hand.
          </p>
        </div>
      </div>
    </div>
  );
}
