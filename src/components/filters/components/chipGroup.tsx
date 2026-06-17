import { cn } from "@/lib/utils";
import { Cross2Icon } from "@radix-ui/react-icons";
import type { ReactElement } from "react";

type Props = {
  options: Set<string>;
  selected: Set<string>;
  onChange: (selected: Set<string>) => void;
};

export function ChipGroup({
  options,
  selected,
  onChange,
}: Props): ReactElement {
  const toggle = (value: string) => {
    const next = new Set(selected);
    next.has(value) ? next.delete(value) : next.add(value);
    onChange(next);
  };
  return (
    <div className="flex flex-wrap gap-1.5">
      {Array.from(options).map((opt) => {
        const active = selected.has(opt);
        return (
          <button
            key={opt}
            onClick={() => toggle(opt)}
            className={cn(
              "inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full border transition-all duration-150",
              active
                ? "bg-foreground text-background border-foreground"
                : "bg-background text-muted-foreground border-border hover:border-foreground/40 hover:text-foreground",
            )}
          >
            {opt}
            {active && <Cross2Icon className="w-2.5 h-2.5" />}
          </button>
        );
      })}
    </div>
  );
}
