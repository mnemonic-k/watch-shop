import { MagnifyingGlassIcon, Cross2Icon } from "@radix-ui/react-icons";
import { Input } from "@/components/ui/input";

type Props = {
  value: string;
  onChange: (value: string) => void;
  total: number;
  filtered: number;
};

export function WatchSearch({ value, onChange, total, filtered }: Props) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex-1 max-w-sm">
        <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          placeholder="Search by brand, collection, name..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="pl-9 pr-9"
        />
        {value && (
          <button
            onClick={() => onChange("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <Cross2Icon className="w-3 h-3" />
          </button>
        )}
      </div>
      <p className="text-sm text-muted-foreground whitespace-nowrap">
        {value?.trim() ? `${filtered} of ${total}` : `${total} watches`}
      </p>
    </div>
  );
}
