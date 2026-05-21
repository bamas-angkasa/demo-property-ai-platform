import * as React from "react";
import { cn } from "@/lib/utils";

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  tone?: "cyan" | "green" | "amber" | "rose" | "slate";
};

const tones = {
  cyan: "border-cyan-400/35 bg-cyan-400/12 text-cyan-200",
  green: "border-emerald-400/35 bg-emerald-400/12 text-emerald-200",
  amber: "border-amber-400/35 bg-amber-400/12 text-amber-200",
  rose: "border-rose-400/35 bg-rose-400/12 text-rose-200",
  slate: "border-slate-600/60 bg-slate-800/70 text-slate-300"
};

export function Badge({ className, tone = "cyan", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider",
        tones[tone],
        className
      )}
      {...props}
    />
  );
}
