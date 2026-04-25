"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutGrid, LogOut, Rows3 } from "lucide-react";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";

const nav = [
  { href: "/admin/submissions", label: "Submissions", icon: Rows3 },
  { href: "/admin/analytics", label: "Analytics", icon: LayoutGrid },
] as const;

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="flex min-h-[100dvh] bg-background">
      <aside className="hidden w-[248px] shrink-0 border-r border-border bg-surface lg:flex lg:flex-col">
        <div className="flex h-16 items-center px-6">
          <Link
            href="/admin/submissions"
            className="text-[14px] font-semibold tracking-tight text-foreground"
          >
            Tech Access
          </Link>
        </div>
        <nav className="flex flex-1 flex-col gap-1 px-3 pt-2">
          {nav.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] font-medium text-muted-foreground transition-colors hover:bg-brand-950/[0.04] hover:text-foreground",
                  active && "bg-brand-950/[0.06] text-foreground",
                )}
              >
                <item.icon className="size-4 opacity-80" strokeWidth={1.75} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-border p-3">
          <Button
            type="button"
            variant="ghost"
            className="w-full justify-start gap-3 rounded-xl text-muted-foreground hover:text-foreground"
            onClick={() => void signOut()}
          >
            <LogOut className="size-4" strokeWidth={1.75} />
            Sign out
          </Button>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 items-center justify-between border-b border-border bg-surface/90 px-4 backdrop-blur lg:hidden">
          <span className="text-[14px] font-semibold">Admin</span>
          <Button type="button" variant="ghost" size="sm" onClick={() => void signOut()}>
            Sign out
          </Button>
        </header>
        <div className="flex gap-1 border-b border-border bg-surface px-2 py-2 lg:hidden">
          {nav.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex-1 rounded-xl py-2 text-center text-[13px] font-medium text-muted-foreground",
                  active && "bg-brand-950/[0.06] text-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
}
