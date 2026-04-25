"use client";

import { useEffect, useMemo, useState } from "react";
import type { AccessRequestRow } from "@/types/request";
import { REQUEST_TYPE_LABELS, type RequestType } from "@/types/request";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function AnalyticsView() {
  const [rows, setRows] = useState<AccessRequestRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/admin/requests");
        if (!res.ok) {
          setError("Could not load analytics.");
          return;
        }
        const body = (await res.json()) as { requests: AccessRequestRow[] };
        if (!cancelled) setRows(body.requests ?? []);
      } catch {
        if (!cancelled) setError("Network error.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const byType = useMemo(() => {
    const map = new Map<string, number>();
    for (const r of rows) {
      map.set(r.type, (map.get(r.type) ?? 0) + 1);
    }
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [rows]);

  return (
    <div className="space-y-8 px-4 py-8 md:px-8">
      <div>
        <h1 className="text-[28px] font-semibold tracking-tight text-foreground md:text-[32px]">
          Analytics
        </h1>
        <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
          A lightweight snapshot of volume and request mix.
        </p>
      </div>

      {loading && (
        <p className="text-[15px] text-muted-foreground">Loading…</p>
      )}
      {error && <p className="text-[15px] text-red-700">{error}</p>}

      {!loading && !error && (
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Total requests</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-[48px] font-semibold tracking-tight text-brand-900">
                {rows.length.toLocaleString()}
              </p>
              <p className="mt-2 text-[14px] text-muted-foreground">
                All time in this workspace.
              </p>
            </CardContent>
          </Card>
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Requests by type</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {byType.length === 0 && (
                <p className="text-[14px] text-muted-foreground">
                  No data yet—submissions will appear here.
                </p>
              )}
              {byType.map(([type, count]) => {
                const label =
                  REQUEST_TYPE_LABELS[type as RequestType] ?? type;
                const pct = rows.length ? Math.round((count / rows.length) * 100) : 0;
                return (
                  <div key={type}>
                    <div className="flex items-center justify-between text-[14px]">
                      <span className="font-medium text-foreground">{label}</span>
                      <span className="tabular-nums text-muted-foreground">
                        {count}{" "}
                        <span className="text-[12px]">({pct}%)</span>
                      </span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-brand-950/[0.06]">
                      <div
                        className="h-full rounded-full bg-brand-800/80 transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
