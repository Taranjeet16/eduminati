import { AlertTriangle, Wrench } from "lucide-react";

interface IssueCardProps {
  title: string;
  impact: string;
  fix: string;
}

export const IssueCard = ({ title, impact, fix }: IssueCardProps) => {
  return (
    <div className="bg-card rounded-lg border border-border p-5 shadow-card hover:shadow-card-hover transition-shadow">
      <h4 className="text-base font-semibold text-foreground mb-3">{title}</h4>
      
      <div className="space-y-3">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-status-poor-bg flex items-center justify-center">
            <AlertTriangle className="w-3.5 h-3.5 text-status-poor" />
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-0.5">
              Impact
            </p>
            <p className="text-sm text-foreground">{impact}</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-6 h-6 rounded-full bg-status-good-bg flex items-center justify-center">
            <Wrench className="w-3.5 h-3.5 text-status-good" />
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-0.5">
              Fix
            </p>
            <p className="text-sm text-foreground">{fix}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
