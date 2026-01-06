import { cn } from "@/lib/utils";
import { Clock, Move, Zap, Timer, Server } from "lucide-react";

type MetricStatus = "good" | "needs-improvement" | "poor";

interface MetricCardProps {
  name: string;
  value: string;
  status: MetricStatus;
  icon?: "lcp" | "inp" | "cls" | "fcp" | "ttfb";
}

const statusConfig = {
  good: {
    label: "Good",
    bgColor: "bg-status-good-bg",
    textColor: "text-status-good",
    borderColor: "border-status-good/30",
  },
  "needs-improvement": {
    label: "Needs Improvement",
    bgColor: "bg-status-needs-improvement-bg",
    textColor: "text-status-needs-improvement",
    borderColor: "border-status-needs-improvement/30",
  },
  poor: {
    label: "Poor",
    bgColor: "bg-status-poor-bg",
    textColor: "text-status-poor",
    borderColor: "border-status-poor/30",
  },
};

const iconMap = {
  lcp: Clock,
  inp: Zap,
  cls: Move,
  fcp: Timer,
  ttfb: Server,
};

export const MetricCard = ({ name, value, status, icon }: MetricCardProps) => {
  const config = statusConfig[status];
  const IconComponent = icon ? iconMap[icon] : Clock;

  return (
    <div
      className={cn(
        "bg-card rounded-lg border p-5 shadow-card hover:shadow-card-hover transition-shadow",
        config.borderColor
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <IconComponent className={cn("w-4 h-4", config.textColor)} />
            <h4 className="text-sm font-medium text-foreground">{name}</h4>
          </div>
          <p className={cn("text-2xl font-bold tabular-nums", config.textColor)}>
            {value}
          </p>
        </div>
        <span
          className={cn(
            "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium",
            config.bgColor,
            config.textColor
          )}
        >
          {config.label}
        </span>
      </div>
    </div>
  );
};
