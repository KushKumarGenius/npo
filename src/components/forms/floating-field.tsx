"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type FloatingFieldProps = {
  id: string;
  label: string;
  variant?: "input" | "textarea";
  error?: string;
  hint?: string;
  children: React.ReactElement<{
    id?: string;
    className?: string;
    "aria-invalid"?: boolean;
    "aria-describedby"?: string;
    placeholder?: string;
  }>;
};

export function FloatingField({
  id,
  label,
  variant = "input",
  error,
  hint,
  children,
}: FloatingFieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy =
    [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="space-y-2">
      <div className="group relative">
        {React.cloneElement(children, {
          id,
          placeholder: " ",
          "aria-invalid": error ? true : undefined,
          "aria-describedby": describedBy,
          className: cn(
            "peer",
            children.props.className,
            error && "border-red-400/80 focus-visible:ring-red-300/40",
          ),
        })}
        <label
          htmlFor={id}
          className={cn(
            "pointer-events-none absolute left-4 origin-[0_0] text-muted-foreground transition-all duration-200",
            variant === "input" &&
              "top-1/2 -translate-y-1/2 text-[17px] peer-focus:top-3.5 peer-focus:translate-y-0 peer-focus:text-[12px] peer-[&:not(:placeholder-shown)]:top-3.5 peer-[&:not(:placeholder-shown)]:translate-y-0 peer-[&:not(:placeholder-shown)]:text-[12px]",
            variant === "textarea" &&
              "top-6 translate-y-0 text-[17px] peer-focus:top-3 peer-focus:text-[12px] peer-[&:not(:placeholder-shown)]:top-3 peer-[&:not(:placeholder-shown)]:text-[12px]",
            "peer-focus:font-medium peer-focus:tracking-wide peer-focus:text-brand-800 peer-[&:not(:placeholder-shown)]:font-medium peer-[&:not(:placeholder-shown)]:tracking-wide",
          )}
        >
          {label}
        </label>
      </div>
      {hint && !error && (
        <p id={hintId} className="px-1 text-[13px] text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="px-1 text-[13px] font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
