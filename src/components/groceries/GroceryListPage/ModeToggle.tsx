import { cn } from "../../ui/utils";
import { Mode, type ModeType } from "../types";

type ModeToggleProps = {
  mode: ModeType;
  onModeChange: (mode: ModeType) => void;
};

const modeOptions = [
  { label: "קנייה", value: Mode.Shop },
  { label: "עריכה", value: Mode.Edit },
];

export function ModeToggle({ mode, onModeChange }: ModeToggleProps) {
  return (
    <div className="flex h-10 rounded-lg border border-border bg-surface p-1">
      {modeOptions.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onModeChange(option.value)}
          className={cn(
            "rounded-md px-4 text-sm font-medium transition-colors",
            mode === option.value ? "bg-primary text-primary-foreground" : "text-muted"
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
