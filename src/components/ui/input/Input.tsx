import type { InputHTMLAttributes, Ref } from "react";
import { cn } from "../utils";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  ref?: Ref<HTMLInputElement>;
};

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        "h-10 w-full rounded-lg border border-border bg-surface px-3 text-base text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary aria-invalid:border-danger",
        className
      )}
      {...props}
    />
  );
}
