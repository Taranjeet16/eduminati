import { Search, BarChart3 } from "lucide-react";

interface ToolCardProps {
  name: string;
  icon: React.ReactNode;
}

const ToolCard = ({ name, icon }: ToolCardProps) => {
  return (
    <div className="bg-card rounded-lg border border-border p-5 shadow-card flex items-center gap-4">
      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
        {icon}
      </div>
      <span className="text-base font-medium text-foreground">{name}</span>
    </div>
  );
};

export const ToolsUsedSection = () => {
  const tools = [
    {
      name: "Google Lighthouse (Chrome DevTools)",
      icon: <Search className="w-6 h-6 text-primary" />,
    },
    {
      name: "Google PageSpeed Insights",
      icon: <BarChart3 className="w-6 h-6 text-primary" />,
    },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {tools.map((tool) => (
          <ToolCard key={tool.name} name={tool.name} icon={tool.icon} />
        ))}
      </div>
      <p className="text-muted-foreground text-sm leading-relaxed">
        The website performance was analyzed using Google Lighthouse and Google PageSpeed Insights 
        to evaluate page load speed, Core Web Vitals, and optimization opportunities across desktop 
        and mobile devices.
      </p>
    </div>
  );
};
