import { cn } from "@/lib/utils";

interface ScoreCardProps {
  title: string;
  score: number;
  subtitle?: string;
}

const getScoreColor = (score: number) => {
  if (score >= 90) return "text-score-high";
  if (score >= 50) return "text-score-medium";
  return "text-score-low";
};

const getScoreBgColor = (score: number) => {
  if (score >= 90) return "bg-status-good-bg";
  if (score >= 50) return "bg-status-needs-improvement-bg";
  return "bg-status-poor-bg";
};

export const ScoreCard = ({ title, score, subtitle }: ScoreCardProps) => {
  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-card hover:shadow-card-hover transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
          {title}
        </h3>
      </div>
      <div className="flex items-baseline gap-2">
        <span
          className={cn(
            "text-4xl font-bold tabular-nums",
            getScoreColor(score)
          )}
        >
          {score}
        </span>
        <span className="text-muted-foreground text-sm">/100</span>
      </div>
      {subtitle && (
        <p className="mt-2 text-xs text-muted-foreground">{subtitle}</p>
      )}
      <div className="mt-4 h-2 bg-muted rounded-full overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all", getScoreBgColor(score))}
          style={{ width: `${score}%` }}
        >
          <div className={cn("h-full rounded-full", score >= 90 ? "bg-status-good" : score >= 50 ? "bg-status-needs-improvement" : "bg-status-poor")} />
        </div>
      </div>
    </div>
  );
};
