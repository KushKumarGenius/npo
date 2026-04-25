"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FloatingField } from "@/components/forms/floating-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  REQUEST_TYPE_LABELS,
  type RequestType,
} from "@/types/request";
import {
  requestFormSchema,
  type RequestFormValues,
} from "@/lib/validators/request";

const empty: RequestFormValues = {
  name: "",
  email: "",
  phone: "",
  type: "device",
  description: "",
};

export function RequestForm() {
  const [values, setValues] = useState<RequestFormValues>(empty);
  const [touched, setTouched] = useState<Partial<Record<keyof RequestFormValues, boolean>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const errors = useMemo(() => {
    const parsed = requestFormSchema.safeParse(values);
    if (parsed.success) return {} as Partial<Record<keyof RequestFormValues, string>>;
    const fieldErrors = parsed.error.flatten().fieldErrors;
    const out: Partial<Record<keyof RequestFormValues, string>> = {};
    (Object.keys(fieldErrors) as (keyof RequestFormValues)[]).forEach((k) => {
      const msg = fieldErrors[k]?.[0];
      if (msg) out[k] = msg;
    });
    return out;
  }, [values]);

  const canSubmit = requestFormSchema.safeParse(values).success;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched({
      name: true,
      email: true,
      phone: true,
      type: true,
      description: true,
    });
    if (!canSubmit) return;
    setSubmitting(true);
    setServerError(null);
    try {
      const res = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setServerError(
          typeof body?.error === "string"
            ? body.error
            : "Something went wrong. Please try again.",
        );
        return;
      }
      setDone(true);
    } catch {
      setServerError("Network error. Check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-2xl border border-border bg-surface p-10 text-center shadow-card"
      >
        <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
          <motion.svg
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.08, type: "spring", stiffness: 320, damping: 22 }}
            viewBox="0 0 24 24"
            className="size-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <motion.path
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45, ease: "easeOut", delay: 0.12 }}
              d="M5 13l4 4L19 7"
            />
          </motion.svg>
        </div>
        <h2 className="text-[24px] font-semibold tracking-tight text-foreground">
          We received your request.
        </h2>
        <p className="mt-3 text-[16px] leading-relaxed text-muted-foreground">
          Thank you for trusting us with the details. A member of our team will
          follow up by email soon.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8" noValidate>
      <FloatingField
        id="name"
        label="Full name"
        error={touched.name ? errors.name : undefined}
      >
        <Input
          name="name"
          autoComplete="name"
          value={values.name}
          onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
          onBlur={() => setTouched((t) => ({ ...t, name: true }))}
        />
      </FloatingField>

      <FloatingField
        id="email"
        label="Email"
        error={touched.email ? errors.email : undefined}
        hint="We will only use this to respond to your request."
      >
        <Input
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          value={values.email}
          onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
          onBlur={() => setTouched((t) => ({ ...t, email: true }))}
        />
      </FloatingField>

      <FloatingField
        id="phone"
        label="Phone (optional)"
        error={touched.phone ? errors.phone : undefined}
      >
        <Input
          name="phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          value={values.phone ?? ""}
          onChange={(e) => setValues((v) => ({ ...v, phone: e.target.value }))}
          onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
        />
      </FloatingField>

      <div className="space-y-2">
        <p className="px-1 text-[12px] font-medium tracking-wide text-brand-800">
          Request type
        </p>
        <Select
          value={values.type}
          onValueChange={(v) =>
            setValues((prev) => ({ ...prev, type: v as RequestType }))
          }
          onOpenChange={() => setTouched((t) => ({ ...t, type: true }))}
        >
          <SelectTrigger
            aria-invalid={touched.type && !!errors.type}
            className={
              touched.type && errors.type ? "border-red-400/80 ring-red-300/30" : ""
            }
          >
            <SelectValue placeholder="Choose a category" />
          </SelectTrigger>
          <SelectContent>
            {(Object.keys(REQUEST_TYPE_LABELS) as RequestType[]).map((key) => (
              <SelectItem key={key} value={key}>
                {REQUEST_TYPE_LABELS[key]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {touched.type && errors.type && (
          <p className="px-1 text-[13px] font-medium text-red-700">{errors.type}</p>
        )}
      </div>

      <FloatingField
        id="description"
        label="How can we help?"
        variant="textarea"
        error={touched.description ? errors.description : undefined}
      >
        <Textarea
          name="description"
          value={values.description}
          onChange={(e) =>
            setValues((v) => ({ ...v, description: e.target.value }))
          }
          onBlur={() => setTouched((t) => ({ ...t, description: true }))}
        />
      </FloatingField>

      <AnimatePresence>
        {serverError && (
          <motion.p
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-900"
          >
            {serverError}
          </motion.p>
        )}
      </AnimatePresence>

      <Button
        type="submit"
        size="lg"
        className="w-full"
        disabled={!canSubmit || submitting}
      >
        {submitting ? "Sending…" : "Submit request"}
      </Button>
      <p className="text-center text-[13px] text-muted-foreground">
        By submitting, you agree we may contact you about this request.
      </p>
    </form>
  );
}
