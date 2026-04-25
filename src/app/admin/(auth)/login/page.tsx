import { Suspense } from "react";
import { AdminLoginForm } from "@/components/admin/admin-login-form";

export const metadata = {
  title: "Team sign in",
};

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-[100dvh] flex-col bg-background">
      <div className="flex flex-1 flex-col justify-center px-6 py-16">
        <div className="mx-auto w-full max-w-[400px]">
          <p className="text-[13px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Tech Access
          </p>
          <h1 className="mt-3 text-[32px] font-semibold tracking-tight text-foreground">
            Team sign in
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            This area is for staff managing incoming requests.
          </p>
          <div className="mt-10">
            <Suspense
              fallback={
                <p className="text-[14px] text-muted-foreground">Loading…</p>
              }
            >
              <AdminLoginForm />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
