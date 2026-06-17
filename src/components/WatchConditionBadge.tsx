import {
  CheckCircledIcon,
  ReloadIcon,
  CounterClockwiseClockIcon,
} from "@radix-ui/react-icons";
import { Badge } from "@/components/ui/badge";
import type { Condition } from "@/types/watch/commercials";

const conditionConfig: Record<
  Condition,
  {
    icon: React.ReactNode;
    className: string;
  }
> = {
  New: {
    icon: <CheckCircledIcon className="w-3 h-3" />,
    className:
      "bg-green-100 text-green-900 border-green-300 hover:bg-green-100",
  },
  "Pre-owned": {
    icon: <ReloadIcon className="w-3 h-3" />,
    className: "bg-blue-100 text-blue-900 border-blue-300 hover:bg-blue-100",
  },
  Vintage: {
    icon: <CounterClockwiseClockIcon className="w-3 h-3" />,
    className:
      "bg-violet-100 text-violet-900 border-violet-300 hover:bg-violet-100",
  },
};

export function WatchConditionBadge({ condition }: { condition: Condition }) {
  const config = conditionConfig[condition];
  return (
    <Badge className={`gap-1 border ${config.className}`}>
      {config.icon}
      {condition}
    </Badge>
  );
}
