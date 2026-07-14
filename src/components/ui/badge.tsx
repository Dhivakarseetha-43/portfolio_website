import * as React from "react";
import { cn } from "@/utils/cn";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors",
        variant === "default" && "bg-accent/10 text-accent-light border border-accent/20",
        variant === "outline" && "border border-white/15 text-slate-300",
        className
      )}
      {...props}
    />
  );
}

export { Badge };
