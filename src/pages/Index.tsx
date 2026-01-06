import { ScoreCard } from "@/components/ScoreCard";
import { MetricCard } from "@/components/MetricCard";
import { IssueCard } from "@/components/IssueCard";
import { ImprovementSection } from "@/components/ImprovementSection";
import { ComparisonTable } from "@/components/ComparisonTable";
import { SectionHeader } from "@/components/SectionHeader";
import { ToolsUsedSection } from "@/components/ToolsUsedSection";
import { ImpactSection } from "@/components/ImpactSection";
import { PDFExportButton } from "@/components/PDFExportButton";
import { Activity, ChartLine, AlertCircle, Lightbulb, GitCompare, FileText, Wrench, TrendingUp } from "lucide-react";

const Index = () => {
  const performanceScores = [
    { title: "Performance", score: 38, subtitle: "Desktop: 38 / Mobile: 66" },
    { title: "Accessibility", score: 75, subtitle: "Needs improvement" },
    { title: "Best Practices", score: 54, subtitle: "Multiple issues found" },
    { title: "SEO", score: 85, subtitle: "Good foundation" },
  ];

  const coreWebVitals = [
    { name: "Largest Contentful Paint (LCP)", value: "5.8s", status: "needs-improvement" as const, icon: "lcp" as const },
    { name: "Interaction to Next Paint (INP)", value: "157ms", status: "good" as const, icon: "inp" as const },
    { name: "Cumulative Layout Shift (CLS)", value: "0.38", status: "poor" as const, icon: "cls" as const },
    { name: "First Contentful Paint (FCP)", value: "2.7s", status: "needs-improvement" as const, icon: "fcp" as const },
    { name: "Time to First Byte (TTFB)", value: "1.9s", status: "needs-improvement" as const, icon: "ttfb" as const },
  ];

  const issues = [
    {
      title: "Render-blocking CSS and JavaScript",
      impact: "Delays initial page render by ~2.7 seconds",
      fix: "Defer non-critical scripts and inline critical CSS",
    },
    {
      title: "Unoptimized Images",
      impact: "~465KB of unnecessary data transfer. Images on the page are not served in next-gen formats and lack proper compression, contributing to higher Largest Contentful Paint (LCP) values.",
      fix: "Compress images and use modern formats like WebP",
    },
    {
      title: "Excessive Unused JavaScript",
      impact: "Increases parse and execution time",
      fix: "Tree-shake unused code and split bundles",
    },
    {
      title: "Font Loading Delays",
      impact: "Causes Flash of Invisible Text (FOIT)",
      fix: "Use font-display: swap and preload key fonts",
    },
    {
      title: "Missing Image Dimensions",
      impact: "Causes layout shifts during loading (high CLS)",
      fix: "Add explicit width and height attributes to all images",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <header className="border-b border-border bg-card">
        <div className="container px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
                <Activity className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-sm font-medium text-primary uppercase tracking-wide">
                Case Study
              </span>
            </div>
            <PDFExportButton />
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3">
            Website Performance Optimization
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-4">
            Ecole Global International Girls School
          </p>
          <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
            This case study analyzes page load performance issues and proposes technical improvements 
            to enhance speed, stability, and user experience.
          </p>
        </div>
      </header>

      <main id="case-study-content" className="container px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12 sm:space-y-16">
        {/* Performance Overview */}
        <section>
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <ChartLine className="w-5 h-5 text-primary flex-shrink-0" />
            <SectionHeader 
              title="Performance Overview" 
              description="Current Lighthouse scores indicate significant room for improvement across all categories."
            />
          </div>
          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {performanceScores.map((score) => (
              <ScoreCard
                key={score.title}
                title={score.title}
                score={score.score}
                subtitle={score.subtitle}
              />
            ))}
          </div>
        </section>

        {/* Core Web Vitals */}
        <section>
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <Activity className="w-5 h-5 text-primary flex-shrink-0" />
            <SectionHeader 
              title="Core Web Vitals Summary" 
              description="Key metrics that measure real-world user experience on the website."
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {coreWebVitals.map((metric) => (
              <MetricCard
                key={metric.name}
                name={metric.name}
                value={metric.value}
                status={metric.status}
                icon={metric.icon}
              />
            ))}
          </div>
        </section>

        {/* Key Issues */}
        <section>
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <AlertCircle className="w-5 h-5 text-primary flex-shrink-0" />
            <SectionHeader 
              title="Key Performance Issues Identified" 
              description="Critical problems affecting page load speed and user experience."
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {issues.map((issue) => (
              <IssueCard
                key={issue.title}
                title={issue.title}
                impact={issue.impact}
                fix={issue.fix}
              />
            ))}
          </div>
        </section>

        {/* Suggested Improvements */}
        <section>
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <Lightbulb className="w-5 h-5 text-primary flex-shrink-0" />
            <SectionHeader 
              title="Suggested Technical Improvements" 
              description="Recommended optimizations organized by category."
            />
          </div>
          <ImprovementSection />
        </section>

        {/* Before vs After */}
        <section>
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <GitCompare className="w-5 h-5 text-primary flex-shrink-0" />
            <SectionHeader 
              title="Before vs After" 
              description="Expected improvements after implementing the recommended changes."
            />
          </div>
          <ComparisonTable />
        </section>

        {/* Impact of Proposed Improvements */}
        <section>
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <TrendingUp className="w-5 h-5 text-primary flex-shrink-0" />
            <SectionHeader 
              title="Impact of Proposed Improvements" 
              description="Summary of expected benefits from implementing these optimizations."
            />
          </div>
          <ImpactSection />
        </section>

        {/* Tools Used */}
        <section>
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <Wrench className="w-5 h-5 text-primary flex-shrink-0" />
            <SectionHeader 
              title="Tools Used" 
              description="Performance analysis tools utilized for this case study."
            />
          </div>
          <ToolsUsedSection />
        </section>
      </main>

      {/* Disclaimer */}
      <div className="container px-4 sm:px-6 lg:px-8 pb-8">
        <p className="text-xs sm:text-sm text-muted-foreground/70 italic text-center">
          Note: This is a performance analysis and optimization proposal. No direct changes were made to the live website.
        </p>
      </div>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-8 sm:mt-16">
        <div className="container px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="flex items-start sm:items-center gap-3 text-muted-foreground">
            <FileText className="w-4 h-4 flex-shrink-0 mt-0.5 sm:mt-0" />
            <p className="text-xs sm:text-sm">
              This project was created as part of a Web Development Internship assessment 
              to demonstrate performance analysis and optimization strategies.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
