import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ComparisonRow {
  metric: string;
  before: string;
  after: string;
  improvement: "high" | "medium";
}

export const ComparisonTable = () => {
  const data: ComparisonRow[] = [
    { metric: "LCP (Largest Contentful Paint)", before: "5.8s", after: "~2.5s", improvement: "high" },
    { metric: "CLS (Cumulative Layout Shift)", before: "0.38", after: "< 0.1", improvement: "high" },
    { metric: "Performance Score", before: "38", after: "80+", improvement: "high" },
  ];

  return (
    <div className="bg-card rounded-lg border border-border shadow-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-muted/50">
              <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">
                Metric
              </th>
              <th className="text-center px-6 py-4 text-sm font-semibold text-foreground">
                Before
              </th>
              <th className="text-center px-6 py-4 w-12"></th>
              <th className="text-center px-6 py-4 text-sm font-semibold text-foreground">
                Expected After
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {data.map((row) => (
              <tr key={row.metric} className="hover:bg-muted/30 transition-colors">
                <td className="px-6 py-4 text-sm text-foreground font-medium">
                  {row.metric}
                </td>
                <td className="px-6 py-4 text-center">
                  <span className="inline-flex items-center px-3 py-1.5 rounded-md bg-status-poor-bg text-status-poor text-sm font-mono font-medium">
                    {row.before}
                  </span>
                </td>
                <td className="px-2 py-4 text-center">
                  <ArrowRight className="w-4 h-4 text-muted-foreground mx-auto" />
                </td>
                <td className="px-6 py-4 text-center">
                  <span
                    className={cn(
                      "inline-flex items-center px-3 py-1.5 rounded-md text-sm font-mono font-medium",
                      "bg-status-good-bg text-status-good"
                    )}
                  >
                    {row.after}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
