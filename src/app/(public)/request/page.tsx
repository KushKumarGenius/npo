import { RequestForm } from "@/components/request-form";

export const metadata = {
  title: "Request help | Tech Access",
  description:
    "Submit a confidential request for devices, software, training, or support.",
};

export default function RequestPage() {
  return (
    <div className="border-b border-border/70">
      <div className="mx-auto max-w-2xl px-6 py-16 md:px-8 md:py-24">
        <p className="text-[13px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Request
        </p>
        <h1 className="mt-4 text-balance text-[40px] font-semibold leading-tight tracking-tight text-foreground md:text-[48px]">
          Tell us what would help.
        </h1>
        <p className="mt-5 text-pretty text-[17px] leading-relaxed text-muted-foreground md:text-[18px]">
          This form goes directly to our team. There is no wrong way to ask—we
          will read carefully and respond with clear next steps.
        </p>
        <div className="mt-12">
          <RequestForm />
        </div>
      </div>
    </div>
  );
}
