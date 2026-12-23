import { Controller, useFormContext } from "react-hook-form";
import { cn } from "../utils";

type SegmentedFieldProps = {
  name: string;
  options: { label: string; value: string }[];
  label?: string;
  className?: string;
};

export function SegmentedField({ name, options, label, className }: SegmentedFieldProps) {
  const { control } = useFormContext();

  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <div className={cn("flex flex-col gap-1", className)}>
          {label && <span className="text-sm text-muted">{label}</span>}
          <div className="flex h-10 rounded-lg border border-border bg-surface p-1">
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => field.onChange(option.value)}
                className={cn(
                  "flex-1 rounded-md px-3 text-sm font-medium transition-colors",
                  field.value === option.value
                    ? "bg-primary text-primary-foreground"
                    : "text-muted"
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}
    />
  );
}
