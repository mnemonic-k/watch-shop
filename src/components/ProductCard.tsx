import { Link } from "react-router-dom";
import type { Watch } from "@/types/watch/product";
import { WatchConditionBadge } from "./WatchConditionBadge";
import { Badge } from "./ui/badge";
import { StarFilledIcon } from "@radix-ui/react-icons";

type Props = {
  watch: Watch;
  onRemove?: (id: number) => void;
};

export function WatchCard({ watch }: Props) {
  const { id } = watch;
  const { name, brand, year, imageUrl } = watch.coreInfo;
  const { price, currency, condition, isLimitedEdition } = watch.commercialInfo;

  return (
    <Link to={`/watch/${id}`} className="group block">
      <div className="space-y-4">
        <div className="aspect-[3/4] overflow-hidden bg-muted rounded-2xl relative">
          <img
            src={imageUrl ?? ""}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute top-4 right-4">
            <WatchConditionBadge condition={condition} />
            {isLimitedEdition && (
              <Badge
                data-cy="limited-edition-badge"
                className="gap-1 border bg-amber-100 text-amber-900 border-amber-300 hover:bg-amber-100"
              >
                <StarFilledIcon className="w-3 h-3" />
                Limited
              </Badge>
            )}
          </div>
        </div>

        <div className="space-y-1 px-1">
          <div className="flex justify-between items-start gap-2">
            <div>
              <h3 className="text-sm font-medium text-foreground line-clamp-1">
                {name}
              </h3>
              <p className="text-xs text-muted-foreground">
                {brand} · {year}
              </p>
            </div>
            <p className="text-sm font-semibold whitespace-nowrap">
              {price.toLocaleString("en-US")} {currency}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
