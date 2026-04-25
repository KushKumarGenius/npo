"use client";

import { useState } from "react";
import {
  REQUEST_TYPE_LABELS,
  STATUS_LABELS,
  type AccessRequestRow,
  type RequestStatus,
} from "@/types/request";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

function statusVariant(
  status: RequestStatus,
): "pending" | "approved" | "completed" {
  return status;
}

function formatDateTime(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

type SubmissionDetailProps = {
  row: AccessRequestRow;
  onUpdated: (row: AccessRequestRow) => void;
  onClose?: () => void;
};

export function SubmissionDetail({
  row,
  onUpdated,
  onClose,
}: SubmissionDetailProps) {
  const [status, setStatus] = useState<RequestStatus>(row.status);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const typeLabel =
    REQUEST_TYPE_LABELS[row.type as keyof typeof REQUEST_TYPE_LABELS] ??
    row.type;

  async function save() {
    if (status === row.status) return;
    setSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/requests/${row.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setError(
          typeof body?.error === "string" ? body.error : "Could not update.",
        );
        return;
      }
      const body = (await res.json()) as { request: AccessRequestRow };
      onUpdated(body.request);
    } catch {
      setError("Network error.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-5">
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Submission
          </p>
          <h2 className="mt-1 text-[22px] font-semibold tracking-tight text-foreground">
            {row.name}
          </h2>
        </div>
        {onClose && (
          <Button type="button" variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
        )}
      </div>
      <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={statusVariant(row.status)}>{STATUS_LABELS[row.status]}</Badge>
          <span className="text-[13px] text-muted-foreground">
            {formatDateTime(row.created_at)}
          </span>
        </div>
        <div className="grid gap-4 text-[15px]">
          <div>
            <p className="text-[12px] font-medium uppercase tracking-wide text-muted-foreground">
              Email
            </p>
            <p className="mt-1 break-all text-foreground">{row.email}</p>
          </div>
          <div>
            <p className="text-[12px] font-medium uppercase tracking-wide text-muted-foreground">
              Phone
            </p>
            <p className="mt-1 text-foreground">{row.phone || "—"}</p>
          </div>
          <div>
            <p className="text-[12px] font-medium uppercase tracking-wide text-muted-foreground">
              Type
            </p>
            <p className="mt-1 text-foreground">{typeLabel}</p>
          </div>
        </div>
        <Separator />
        <div>
          <p className="text-[12px] font-medium uppercase tracking-wide text-muted-foreground">
            Description
          </p>
          <p className="mt-2 whitespace-pre-wrap text-[15px] leading-relaxed text-foreground">
            {row.description}
          </p>
        </div>
        <Separator />
        <div className="space-y-3">
          <p className="text-[12px] font-medium uppercase tracking-wide text-muted-foreground">
            Update status
          </p>
          <Select
            value={status}
            onValueChange={(v) => setStatus(v as RequestStatus)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(Object.keys(STATUS_LABELS) as RequestStatus[]).map((s) => (
                <SelectItem key={s} value={s}>
                  {STATUS_LABELS[s]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {error && (
            <p className="text-[13px] font-medium text-red-700">{error}</p>
          )}
          <Button
            type="button"
            className="w-full"
            disabled={saving || status === row.status}
            onClick={() => void save()}
          >
            {saving ? "Saving…" : "Save status"}
          </Button>
        </div>
      </div>
    </div>
  );
}
