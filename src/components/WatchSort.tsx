import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectItem,
} from "@/components/ui/select";
import { type SortOption } from "@/utils/sorting";

type Props = {
  value: SortOption;
  onChange: (value: SortOption) => void;
};

export function WatchSort({ value, onChange }: Props) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-2 px-3 py-1.5 border rounded-lg bg-background hover:bg-accent/50 transition-colors">
        <Select value={value} onValueChange={(v) => onChange(v as SortOption)}>
          <SelectTrigger className="w-[180px] border-none shadow-none focus:ring-0">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="price-asc">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
              <SelectItem value="year-newest">Newest First</SelectItem>
              <SelectItem value="year-oldest">Oldest First</SelectItem>
              <SelectItem value="name-az">Name: A-Z</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
