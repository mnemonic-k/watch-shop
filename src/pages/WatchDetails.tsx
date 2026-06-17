import { useParams, Link } from "react-router-dom";
import { products } from "../data/products";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ChevronLeftIcon, StarIcon } from "@radix-ui/react-icons";
import { WatchConditionBadge } from "@/components/WatchConditionBadge";
import type { ReactElement } from "react";
import NotFound from "./NotFound";

export default function WatchDetails(): ReactElement {
  const { id } = useParams<{ id: string }>();
  const watch = products.find((p) => p.id === Number(id));

  if (!watch) {
    return <NotFound />;
  }

  const { name, brand, collection, model, year, description, imageUrl } =
    watch.coreInfo;
  const { price, currency, condition, isLimitedEdition } = watch.commercialInfo;

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      <Button variant="ghost" asChild className="gap-2">
        <Link to="/">
          <ChevronLeftIcon className="w-4 h-4" />
          Back to List
        </Link>
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Image */}
        <div className="aspect-square bg-muted rounded-3xl overflow-hidden shadow-lg border">
          <img
            src={imageUrl ?? ""}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right: Info */}
        <div className="space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="px-3 py-1 text-xs">
                {brand}
              </Badge>
              {isLimitedEdition && (
                <Badge className="gap-1 bg-amber-100 text-amber-900 border border-amber-300">
                  <StarIcon className="w-3 h-3" />
                  Limited Edition
                </Badge>
              )}
            </div>
            <h1 className="text-4xl font-bold tracking-tight">{name}</h1>
            <p className="text-2xl font-semibold text-foreground/80">
              {price.toLocaleString("en-US")} {currency}
            </p>
            <p className="text-muted-foreground leading-relaxed italic">
              {description}
            </p>
          </div>

          <Card>
            <CardContent className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Collection</p>
                  <p className="font-medium">{collection}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Model</p>
                  <p className="font-medium font-mono">{model}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Year</p>
                  <p className="font-medium">{year}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Condition</p>
                  <div className="pt-1">
                    <WatchConditionBadge condition={condition} />
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Specifications</h3>
                <div className="grid grid-cols-2 gap-y-4 text-sm">
                  <div className="text-muted-foreground">Case Material</div>
                  <div className="text-right font-medium">
                    {watch.case?.caseMaterial || "N/A"}
                  </div>

                  <div className="text-muted-foreground">Case Diameter</div>
                  <div className="text-right font-medium">
                    {watch.case?.caseDiameter
                      ? `${watch.case.caseDiameter}mm`
                      : "N/A"}
                  </div>

                  <div className="text-muted-foreground">Movement</div>
                  <div className="text-right font-medium">
                    {watch.movement?.movementType || "N/A"}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Button className="w-full h-12 text-lg font-semibold" size="lg">
            Order
          </Button>
        </div>
      </div>
    </div>
  );
}
