import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/80 bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-14 md:flex-row md:items-end md:justify-between md:px-8">
        <div className="max-w-md space-y-3">
          <p className="text-[15px] font-semibold tracking-tight text-foreground">
            Tech Access
          </p>
          <p className="text-[15px] leading-relaxed text-muted-foreground">
            Connecting people with the tools they need—quietly, respectfully,
            and with care.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-3 text-[14px] text-muted-foreground">
          <Link
            href="/request"
            className="transition-colors hover:text-foreground"
          >
            Request help
          </Link>
          <Link
            href="/about"
            className="transition-colors hover:text-foreground"
          >
            About
          </Link>
          <Link
            href="/admin/login"
            className="transition-colors hover:text-foreground"
          >
            Team sign in
          </Link>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-[13px] text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
          <span>© {new Date().getFullYear()} Tech Access Initiative</span>
          <span className="text-border">·</span>
          <span>Built for communities, not for noise.</span>
        </div>
      </div>
    </footer>
  );
}
