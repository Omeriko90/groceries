import type { ButtonHTMLAttributes } from "react";
import { cn } from "../utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "link";
  size?: "sm" | "md" | "lg" | "icon";
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center rounded-lg font-medium transition-colors disabled:pointer-events-none disabled:opacity-50",
        variant === "primary" && "bg-primary text-primary-foreground active:opacity-85",
        variant === "secondary" && "bg-accent text-foreground active:opacity-85",
        variant === "outline" && "border border-border bg-surface text-foreground active:bg-accent",
        variant === "ghost" && "text-muted active:bg-accent",
        variant === "danger" && "text-danger active:bg-accent",
        variant === "link" && "text-primary underline-offset-4 active:underline",
        size === "sm" && "h-8 px-3 text-sm",
        size === "md" && "h-10 px-4 text-sm",
        size === "lg" && "h-12 px-5 text-base",
        size === "icon" && "size-10 shrink-0",
        className
      )}
      {...props}
    />
  );
}
