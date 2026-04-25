"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, Search } from "lucide-react";
import type { AccessRequestRow, RequestStatus } from "@/types/request";
import { REQUEST_TYPE_LABELS, STATUS_LABELS } from "@/types/request";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { SubmissionDetail } from "@/components/admin/submission-detail";

type SortKey = "created_at" | "name" | "type" | "status";
type SortDir = "asc" | "desc";

function typeLabel(type: string) {
  return (
    REQUEST_TYPE_LABELS[type as keyof typeof REQUEST_TYPE_LABELS] ?? type
  );
}

function statusBadgeVariant(
  s: RequestStatus,
): "pending" | "approved" | "completed" {
  return s;
}

export function SubmissionsBoard() {
  const [rows, setRows] = useState<AccessRequestRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<RequestStatus | "all">(
    "all",
  );
  const [sortKey, setSortKey] = useState<SortKey>("created_at");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [selected, setSelected] = useState<AccessRequestRow | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [isLg, setIsLg] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsLg(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setLoadError(null);
      try {
        const res = await fetch("/api/admin/requests");
        if (!res.ok) {
          setLoadError("Could not load submissions.");
          return;
        }
        const body = (await res.json()) as { requests: AccessRequestRow[] };
        if (!cancelled) setRows(body.requests ?? []);
      } catch {
        if (!cancelled) setLoadError("Network error.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const effectiveSelected = useMemo(() => {
    if (!selected) return null;
    return rows.find((r) => r.id === selected.id) ?? selected;
  }, [selected, rows]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = rows.filter((r) => {
      if (statusFilter !== "all" && r.status !== statusFilter) return false;
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) || r.email.toLowerCase().includes(q)
      );
    });

    list = [...list].sort((a, b) => {
      const dir = sortDir === "asc" ? 1 : -1;
      if (sortKey === "created_at") {
        return (
          (new Date(a.created_at).getTime() - new Date(b.created_at).getTime()) *
          dir
        );
      }
      if (sortKey === "name") {
        return a.name.localeCompare(b.name) * dir;
      }
      if (sortKey === "type") {
        return a.type.localeCompare(b.type) * dir;
      }
      return a.status.localeCompare(b.status) * dir;
    });

    return list;
  }, [rows, search, statusFilter, sortKey, sortDir]);

  function toggleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir(key === "created_at" ? "desc" : "asc");
    }
  }

  function onRowClick(row: AccessRequestRow) {
    setSelected(row);
    if (!isLg) setDialogOpen(true);
  }

  function onUpdated(updated: AccessRequestRow) {
    setRows((prev) => prev.map((r) => (r.id === updated.id ? updated : r)));
    setSelected((s) => (s?.id === updated.id ? updated : s));
  }

  return (
    <div className="flex min-h-[calc(100dvh-56px)] flex-col lg:min-h-screen">
      <div className="border-b border-border bg-surface px-4 py-6 md:px-8">
        <h1 className="text-[28px] font-semibold tracking-tight text-foreground md:text-[32px]">
          Submissions
        </h1>
        <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
          Review incoming requests, update status, and keep the queue moving.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name or email"
              aria-label="Search submissions"
              className={cn(
                "h-12 w-full rounded-2xl border border-border bg-surface pl-11 pr-4 text-[15px] text-foreground shadow-[0_1px_0_rgba(255,255,255,0.6)_inset] outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-muted-foreground focus:border-brand-800 focus:ring-2 focus:ring-[var(--ring)]",
              )}
            />
          </div>
          <Select
            value={statusFilter}
            onValueChange={(v) => setStatusFilter(v as RequestStatus | "all")}
          >
            <SelectTrigger className="h-12 w-full rounded-2xl sm:w-[200px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              {(Object.keys(STATUS_LABELS) as RequestStatus[]).map((s) => (
                <SelectItem key={s} value={s}>
                  {STATUS_LABELS[s]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex flex-1 min-h-0">
        <div className="min-w-0 flex-1 overflow-auto px-2 py-4 md:px-6 lg:px-8">
          {loading && (
            <p className="px-2 py-10 text-[15px] text-muted-foreground">
              Loading…
            </p>
          )}
          {loadError && (
            <p className="px-2 py-10 text-[15px] text-red-700">{loadError}</p>
          )}
          {!loading && !loadError && (
            <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
              <table className="w-full min-w-[640px] border-collapse text-left text-[14px]">
                <thead className="bg-background/80 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  <tr className="border-b border-border">
                    <th className="px-4 py-3">
                      <button
                        type="button"
                        className="inline-flex items-center gap-1 rounded-lg px-1 py-1 hover:text-foreground"
                        onClick={() => toggleSort("name")}
                      >
                        Name
                        {sortKey === "name" &&
                          (sortDir === "asc" ? (
                            <ArrowUp className="size-3" />
                          ) : (
                            <ArrowDown className="size-3" />
                          ))}
                      </button>
                    </th>
                    <th className="px-4 py-3">Email</th>
                    <th className="px-4 py-3">
                      <button
                        type="button"
                        className="inline-flex items-center gap-1 rounded-lg px-1 py-1 hover:text-foreground"
                        onClick={() => toggleSort("type")}
                      >
                        Type
                        {sortKey === "type" &&
                          (sortDir === "asc" ? (
                            <ArrowUp className="size-3" />
                          ) : (
                            <ArrowDown className="size-3" />
                          ))}
                      </button>
                    </th>
                    <th className="px-4 py-3">
                      <button
                        type="button"
                        className="inline-flex items-center gap-1 rounded-lg px-1 py-1 hover:text-foreground"
                        onClick={() => toggleSort("created_at")}
                      >
                        Date
                        {sortKey === "created_at" &&
                          (sortDir === "asc" ? (
                            <ArrowUp className="size-3" />
                          ) : (
                            <ArrowDown className="size-3" />
                          ))}
                      </button>
                    </th>
                    <th className="px-4 py-3">
                      <button
                        type="button"
                        className="inline-flex items-center gap-1 rounded-lg px-1 py-1 hover:text-foreground"
                        onClick={() => toggleSort("status")}
                      >
                        Status
                        {sortKey === "status" &&
                          (sortDir === "asc" ? (
                            <ArrowUp className="size-3" />
                          ) : (
                            <ArrowDown className="size-3" />
                          ))}
                      </button>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((row) => {
                    const active = effectiveSelected?.id === row.id;
                    return (
                      <tr
                        key={row.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => onRowClick(row)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            onRowClick(row);
                          }
                        }}
                        className={cn(
                          "cursor-pointer border-b border-border/80 transition-colors last:border-0",
                          active
                            ? "bg-brand-950/[0.04]"
                            : "hover:bg-brand-950/[0.02]",
                        )}
                      >
                        <td className="px-4 py-4 font-medium text-foreground">
                          {row.name}
                        </td>
                        <td className="max-w-[220px] truncate px-4 py-4 text-muted-foreground">
                          {row.email}
                        </td>
                        <td className="px-4 py-4 text-muted-foreground">
                          {typeLabel(row.type)}
                        </td>
                        <td className="whitespace-nowrap px-4 py-4 text-muted-foreground">
                          {new Intl.DateTimeFormat("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          }).format(new Date(row.created_at))}
                        </td>
                        <td className="px-4 py-4">
                          <Badge variant={statusBadgeVariant(row.status)}>
                            {STATUS_LABELS[row.status]}
                          </Badge>
                        </td>
                      </tr>
                    );
                  })}
                  {filtered.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-4 py-12 text-center text-[15px] text-muted-foreground"
                      >
                        No submissions match your filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {isLg && effectiveSelected && (
          <aside className="hidden w-[400px] shrink-0 border-l border-border bg-surface lg:block">
            <SubmissionDetail
              key={`${effectiveSelected.id}-${effectiveSelected.status}`}
              row={effectiveSelected}
              onUpdated={onUpdated}
            />
          </aside>
        )}
      </div>

      {!isLg && (
        <Dialog
          open={dialogOpen}
          onOpenChange={(open) => {
            setDialogOpen(open);
            if (!open) setSelected(null);
          }}
        >
          <DialogContent className="max-h-[90dvh] max-w-[520px] overflow-hidden p-0">
            <DialogTitle className="sr-only">Submission detail</DialogTitle>
            {effectiveSelected && (
              <SubmissionDetail
                key={`${effectiveSelected.id}-${effectiveSelected.status}`}
                row={effectiveSelected}
                onUpdated={onUpdated}
                onClose={() => {
                  setDialogOpen(false);
                  setSelected(null);
                }}
              />
            )}
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
