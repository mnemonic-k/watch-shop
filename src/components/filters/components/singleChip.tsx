import { cn } from "@/lib/utils";

type Props = {
  options: Set<string>;
  selected: string;
  onChange: (value: string) => void;
};

export function SingleChipGroup({ options, selected, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {Array.from(options).map((opt) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={cn(
            "inline-flex items-center text-xs px-2.5 py-1 rounded-full border transition-all duration-150",
            selected === opt
              ? "bg-foreground text-background border-foreground"
              : "bg-background text-muted-foreground border-border hover:border-foreground/40 hover:text-foreground",
          )}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
