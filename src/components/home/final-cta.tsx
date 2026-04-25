import Link from "next/link";
import { Button } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="bg-brand-900 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-6 py-20 md:flex-row md:items-center md:justify-between md:px-8 md:py-24">
        <div className="max-w-xl space-y-4">
          <h2 className="text-balance text-[32px] font-semibold leading-tight tracking-tight md:text-[36px]">
            Ready when you are.
          </h2>
          <p className="text-[17px] leading-relaxed text-white/75 md:text-[18px]">
            If something is standing between you and the technology you need,
            we would be honored to help. It starts with one calm, confidential
            request.
          </p>
        </div>
        <Button
          asChild
          size="lg"
          variant="secondary"
          className="w-full border-0 bg-white text-brand-950 hover:bg-white/90 sm:w-auto"
        >
          <Link href="/request">Begin a request</Link>
        </Button>
      </div>
    </section>
  );
}
