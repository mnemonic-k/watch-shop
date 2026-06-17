import { MixerHorizontalIcon } from "@radix-ui/react-icons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { activeFiltersCount } from "@/utils/filters";
import type { WatchFilters } from "@/types/filters";
import { Section } from "./components/section";
import { ChipGroup } from "./components/chipGroup";
import { RangeSection } from "./components/rangeSection";
import { SingleChipGroup } from "./components/singleChip";
import { defaultFilters } from "@/data/filters";

type Props = {
  filters: WatchFilters;
  onChange: (filters: WatchFilters) => void;
  totalCount?: number;
  filteredCount?: number;
};

const BRANDS = new Set([
  "Rolex",
  "Patek Philippe",
  "Omega",
  "Audemars Piguet",
  "IWC",
  "Jaeger-LeCoultre",
  "A. Lange & Söhne",
  "Breguet",
  "Vacheron Constantin",
  "Jaeger-LeCoultre",
]);

const COLLECTIONS = new Set([
  "Submariner",
  "Nautilus",
  "Speedmaster",
  "Royal Oak",
  "Portugieser",
  "Reverso",
  "Lange 1",
  "Traditionnelle",
]);

const CONDITIONS = new Set(["New", "Pre-owned", "Vintage"]);
const MOVEMENTS = new Set(["Automatic", "Manual", "Quartz"]);
const CASE_MATERIALS = new Set([
  "Stainless Steel",
  "Gold",
  "Titanium",
  "Platinum",
  "Ceramic",
]);
const CURRENCIES = new Set(["PLN", "EUR", "USD"]);

export function WatchFilterSidebar({
  filters,
  onChange,
  totalCount,
  filteredCount,
}: Props) {
  const count = activeFiltersCount(filters);
  const hasFilters = count > 0;

  const setFilter = <K extends keyof WatchFilters>(
    key: K,
    value: WatchFilters[K],
  ) => onChange({ ...filters, [key]: value });

  return (
    <aside className="w-[220px] shrink-0 flex flex-col gap-0 bg-background border border-border rounded-xl overflow-hidden self-start sticky top-6">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <div className="flex items-center gap-2">
          <MixerHorizontalIcon className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium">Filters</span>
          {hasFilters && (
            <Badge
              data-cy="active-filters-count"
              className="h-4 px-1.5 text-[10px] rounded-full bg-foreground text-background hover:bg-foreground"
            >
              {count}
            </Badge>
          )}
        </div>
        {hasFilters && (
          <Button
            variant="ghost"
            size="sm"
            className="h-6 px-2 text-xs text-muted-foreground"
            onClick={() => onChange(defaultFilters)}
          >
            Clear
          </Button>
        )}
      </div>

      {totalCount !== undefined && (
        <div className="px-4 py-2 border-b border-border bg-muted/40">
          <p className="text-xs text-muted-foreground">
            {filteredCount ?? totalCount}{" "}
            <span className="text-foreground font-medium">of {totalCount}</span>{" "}
            watches
          </p>
        </div>
      )}

      <div className="flex flex-col divide-y divide-border overflow-y-auto max-h-[calc(100vh-160px)]">
        <div className="px-4 py-4">
          <Section title="Brand">
            <ChipGroup
              options={BRANDS}
              selected={filters.brands}
              onChange={(v) => setFilter("brands", v)}
            />
          </Section>
        </div>

        <div className="px-4 py-4">
          <Section title="Collection" defaultOpen={false}>
            <ChipGroup
              options={COLLECTIONS}
              selected={filters.collections}
              onChange={(v) => setFilter("collections", v)}
            />
          </Section>
        </div>

        <div className="px-4 py-4">
          <Section title="Condition">
            <ChipGroup
              options={CONDITIONS}
              selected={filters.conditions}
              onChange={(v) => setFilter("conditions", v)}
            />
          </Section>
        </div>

        <div className="px-4 py-4">
          <Section title="Movement" defaultOpen={false}>
            <ChipGroup
              options={MOVEMENTS}
              selected={filters.movements}
              onChange={(v) => setFilter("movements", v)}
            />
          </Section>
        </div>

        <div className="px-4 py-4">
          <Section title="Case material" defaultOpen={false}>
            <ChipGroup
              options={CASE_MATERIALS}
              selected={filters.caseMaterials}
              onChange={(v) => setFilter("caseMaterials", v)}
            />
          </Section>
        </div>

        <div className="px-4 py-4">
          <Section title="Case diameter" defaultOpen={false}>
            <RangeSection
              min={30}
              max={50}
              value={filters.caseDiameter}
              onChange={(v) => setFilter("caseDiameter", v)}
              format={(v) => `${v}mm`}
            />
          </Section>
        </div>

        <div className="px-4 py-4">
          <Section title="Price range" defaultOpen={false}>
            <RangeSection
              min={0}
              max={500000}
              value={filters.priceRange}
              onChange={(v) => setFilter("priceRange", v)}
              format={(v) => v.toLocaleString("pl-PL") + " " + filters.currency}
            />
          </Section>
        </div>

        <div className="px-4 py-4">
          <Section title="Year" defaultOpen={false}>
            <RangeSection
              min={1900}
              max={2024}
              value={filters.yearRange}
              onChange={(v) => setFilter("yearRange", v)}
              format={(v) => String(v)}
            />
          </Section>
        </div>

        <div className="px-4 py-4">
          <Section title="Currency" defaultOpen={false}>
            <SingleChipGroup
              options={CURRENCIES}
              selected={filters.currency}
              onChange={(v) => setFilter("currency", v)}
            />
          </Section>
        </div>

        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="limited-toggle" className="text-sm cursor-pointer">
              Limited Edition only
            </Label>
            <Switch
              id="limited-toggle"
              checked={filters.limitedEdition}
              onCheckedChange={(v) => setFilter("limitedEdition", v)}
            />
          </div>
        </div>
      </div>
    </aside>
  );
}
