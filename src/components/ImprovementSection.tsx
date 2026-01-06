import { Zap, Globe, Palette, CheckCircle2 } from "lucide-react";

interface ImprovementItem {
  text: string;
}

interface ImprovementCategoryProps {
  title: string;
  icon: React.ReactNode;
  items: ImprovementItem[];
}

const ImprovementCategory = ({ title, icon, items }: ImprovementCategoryProps) => {
  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-card">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          {icon}
        </div>
        <h4 className="text-lg font-semibold text-foreground">{title}</h4>
      </div>
      <ul className="space-y-3">
        {items.map((item, index) => (
          <li key={index} className="flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-status-good mt-0.5 flex-shrink-0" />
            <span className="text-sm text-foreground">{item.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export const ImprovementSection = () => {
  const improvements = [
    {
      title: "Performance Optimization",
      icon: <Zap className="w-5 h-5 text-primary" />,
      items: [
        { text: "Lazy loading images" },
        { text: "Convert images to WebP format" },
        { text: "Minify and defer CSS and JavaScript" },
        { text: "Remove unused JavaScript" },
      ],
    },
    {
      title: "Network Optimization",
      icon: <Globe className="w-5 h-5 text-primary" />,
      items: [
        { text: "Enable browser caching" },
        { text: "Improve server response time" },
        { text: "Use a CDN for static assets" },
      ],
    },
    {
      title: "UX & Design Improvements",
      icon: <Palette className="w-5 h-5 text-primary" />,
      items: [
        { text: "Define image width and height attributes" },
        { text: "Reduce layout shifts during loading" },
        { text: "Improve mobile responsiveness" },
        { text: "Enhance accessibility and contrast" },
        { text: "Improve navigation clarity for mobile users" },
        { text: "Reduce above-the-fold content weight to prioritize primary information" },
      ],
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {improvements.map((category) => (
        <ImprovementCategory
          key={category.title}
          title={category.title}
          icon={category.icon}
          items={category.items}
        />
      ))}
    </div>
  );
};
