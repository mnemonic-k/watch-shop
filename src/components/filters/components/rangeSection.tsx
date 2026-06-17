import type { ReactElement } from "react";
import { Slider } from "@/components/ui/slider";

type Props = {
  min: number;
  max: number;
  value: [number, number];
  onChange: (value: [number, number]) => void;
  format: (v: number) => string;
};

export function RangeSection({
  min,
  max,
  value,
  onChange,
  format,
}: Props): ReactElement {
  return (
    <div className="space-y-3">
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{format(value[0])}</span>
        <span>{format(value[1])}</span>
      </div>
      <Slider
        min={min}
        max={max}
        step={1}
        value={value}
        onValueChange={(v) => onChange(v as [number, number])}
        className="w-full"
      />
    </div>
  );
}
