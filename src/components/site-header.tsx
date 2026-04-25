"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/request", label: "Request" },
  { href: "/about", label: "About" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:h-[72px] md:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2 text-[15px] font-semibold tracking-tight text-foreground"
        >
          <span className="inline-flex size-8 items-center justify-center rounded-xl bg-brand-900 text-[13px] font-bold text-white shadow-sm transition-transform duration-200 group-hover:scale-[1.02]">
            TA
          </span>
          <span className="hidden sm:inline">Tech Access</span>
        </Link>
        <nav className="flex items-center gap-1 md:gap-2" aria-label="Primary">
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-xl px-3 py-2 text-[14px] font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground md:px-4",
                  active && "text-foreground",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-xl bg-brand-950/[0.06]"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 34,
                    }}
                  />
                )}
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
