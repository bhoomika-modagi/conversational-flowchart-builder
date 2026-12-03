import * as React from "react";
import { cn } from "@/lib/utils";

export const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => (
  <select
    ref={ref}
    className={cn(
      "w-full rounded-lg border border-base-600 bg-base-800/70 px-3 py-2 text-sm text-slate-200 outline-none transition-colors focus:border-accent/60 focus:ring-1 focus:ring-accent/40",
      className
    )}
    {...props}
  >
    {children}
  </select>
));
Select.displayName = "Select";
