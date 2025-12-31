import { cn } from "../../lib/utils";
import React from "react";

export function Label({
  className,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn("text-sm font-semibold text-slate-700", className)}
      {...props}
    />
  );
}

