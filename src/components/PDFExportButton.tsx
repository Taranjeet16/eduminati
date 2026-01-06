import { Download, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { toast } from "sonner";

export const PDFExportButton = () => {
  const [isExporting, setIsExporting] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleExport = async () => {
    setIsExporting(true);
    
    try {
      const jsPDF = (await import("jspdf")).default;
      
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 20;
      const contentWidth = pageWidth - margin * 2;
      let y = margin + 10;
      let currentPage = 1;

      const addHeader = () => {
        pdf.setFontSize(8);
        pdf.setFont("helvetica", "normal");
        pdf.setTextColor(148, 163, 184);
        pdf.text("Website Performance Optimization – Case Study", margin, 12);
        pdf.text("Ecole Global International Girls School", pageWidth - margin, 12, { align: "right" });
        pdf.setDrawColor(226, 232, 240);
        pdf.line(margin, 15, pageWidth - margin, 15);
      };

      const addPageNumber = () => {
        pdf.setFontSize(8);
        pdf.setFont("helvetica", "normal");
        pdf.setTextColor(148, 163, 184);
        pdf.text(`Page ${currentPage}`, pageWidth / 2, pageHeight - 10, { align: "center" });
      };

      const checkNewPage = (requiredSpace: number = 20) => {
        if (y + requiredSpace > pageHeight - margin - 15) {
          addPageNumber();
          pdf.addPage();
          currentPage++;
          addHeader();
          y = margin + 10;
          return true;
        }
        return false;
      };

      // Add header to first page
      addHeader();

      const addText = (text: string, size: number, style: "normal" | "bold" = "normal", color: number[] = [0, 0, 0]) => {
        pdf.setFontSize(size);
        pdf.setFont("helvetica", style);
        pdf.setTextColor(color[0], color[1], color[2]);
        const lines = pdf.splitTextToSize(text, contentWidth);
        
        const lineHeight = size * 0.5;
        checkNewPage(lines.length * lineHeight + 5);
        
        pdf.text(lines, margin, y);
        y += lines.length * lineHeight + 2;
      };

      const addSection = (title: string) => {
        y += 5;
        checkNewPage(25);
        addText(title, 14, "bold", [30, 41, 59]);
        y += 2;
      };

      const addBullet = (text: string) => {
        pdf.setFontSize(10);
        pdf.setFont("helvetica", "normal");
        pdf.setTextColor(55, 65, 81);
        const lines = pdf.splitTextToSize(text, contentWidth - 8);
        
        checkNewPage(lines.length * 5 + 5);
        
        pdf.text("•", margin, y);
        pdf.text(lines, margin + 6, y);
        y += lines.length * 5 + 2;
      };

      // Header
      addText("Website Performance Optimization", 20, "bold", [30, 41, 59]);
      addText("Case Study", 16, "bold", [100, 116, 139]);
      y += 3;
      addText("Ecole Global International Girls School", 12, "normal", [100, 116, 139]);
      y += 3;
      addText("This case study analyzes page load performance issues and proposes technical improvements to enhance speed, stability, and user experience.", 10, "normal", [55, 65, 81]);

      // Performance Overview
      addSection("Performance Overview");
      addText("Performance: 38 (Desktop) / 66 (Mobile)", 10, "normal", [55, 65, 81]);
      addText("Accessibility: 75", 10, "normal", [55, 65, 81]);
      addText("Best Practices: 54", 10, "normal", [55, 65, 81]);
      addText("SEO: 85", 10, "normal", [55, 65, 81]);

      // Core Web Vitals
      addSection("Core Web Vitals Summary");
      addText("• Largest Contentful Paint (LCP): 5.8s - Needs Improvement", 10, "normal", [55, 65, 81]);
      addText("• Interaction to Next Paint (INP): 157ms - Good", 10, "normal", [55, 65, 81]);
      addText("• Cumulative Layout Shift (CLS): 0.38 - Poor", 10, "normal", [55, 65, 81]);
      addText("• First Contentful Paint (FCP): 2.7s - Needs Improvement", 10, "normal", [55, 65, 81]);
      addText("• Time to First Byte (TTFB): 1.9s - Needs Improvement", 10, "normal", [55, 65, 81]);

      // Key Issues
      addSection("Key Performance Issues Identified");
      addBullet("Render-blocking CSS and JavaScript: Delays ~2.7s. Defer non-critical resources and inline critical CSS.");
      addBullet("Unoptimized Images: ~465KB savings. Images are not served in next-gen formats and lack proper compression, contributing to higher LCP values.");
      addBullet("Excessive Unused JavaScript: Increases load time. Remove dead code and use code splitting.");
      addBullet("Font Loading Delays: Blocks text rendering. Use font-display: swap and preload critical fonts.");
      addBullet("Missing Image Dimensions: Causes layout shifts (CLS 0.38). Add explicit width and height attributes.");

      // Suggested Improvements
      addSection("Suggested Technical Improvements");
      y += 2;
      addText("Performance Optimization:", 11, "bold", [55, 65, 81]);
      addBullet("Lazy loading images");
      addBullet("Convert images to WebP");
      addBullet("Minify and defer CSS and JavaScript");
      addBullet("Remove unused JavaScript");

      y += 2;
      addText("Network Optimization:", 11, "bold", [55, 65, 81]);
      addBullet("Enable browser caching");
      addBullet("Improve server response time");
      addBullet("Use a CDN for static assets");

      y += 2;
      addText("UX & Design Improvements:", 11, "bold", [55, 65, 81]);
      addBullet("Define image width and height");
      addBullet("Reduce layout shifts during loading");
      addBullet("Improve mobile responsiveness");
      addBullet("Enhance accessibility and contrast ratios");
      addBullet("Improve navigation clarity for mobile users");
      addBullet("Reduce above-the-fold content weight");

      // Before vs After
      addSection("Before vs After (Expected Improvements)");
      y += 2;
      checkNewPage(30);
      pdf.setFontSize(10);
      pdf.setFont("helvetica", "bold");
      pdf.setTextColor(55, 65, 81);
      pdf.text("Metric", margin, y);
      pdf.text("Before", margin + 60, y);
      pdf.text("Expected After", margin + 100, y);
      y += 6;
      
      pdf.setFont("helvetica", "normal");
      pdf.text("LCP (Largest Contentful Paint)", margin, y);
      pdf.setTextColor(234, 88, 12);
      pdf.text("5.8s", margin + 60, y);
      pdf.setTextColor(22, 163, 74);
      pdf.text("~2.5s", margin + 100, y);
      y += 5;
      
      pdf.setTextColor(55, 65, 81);
      pdf.text("CLS (Cumulative Layout Shift)", margin, y);
      pdf.setTextColor(220, 38, 38);
      pdf.text("0.38", margin + 60, y);
      pdf.setTextColor(22, 163, 74);
      pdf.text("< 0.1", margin + 100, y);
      y += 5;
      
      pdf.setTextColor(55, 65, 81);
      pdf.text("Performance Score", margin, y);
      pdf.setTextColor(220, 38, 38);
      pdf.text("38", margin + 60, y);
      pdf.setTextColor(22, 163, 74);
      pdf.text("80+", margin + 100, y);

      // Impact
      addSection("Impact of Proposed Improvements");
      addText("Implementing the suggested optimizations would significantly improve page load speed, reduce layout shifts, enhance mobile usability, and deliver a smoother experience for users, especially on slower network connections.", 10, "normal", [55, 65, 81]);

      // Tools Used
      addSection("Tools Used");
      addBullet("Google Lighthouse (Chrome DevTools)");
      addBullet("Google PageSpeed Insights");
      y += 2;
      addText("The website performance was analyzed using Google Lighthouse and Google PageSpeed Insights to evaluate page load speed, Core Web Vitals, and optimization opportunities across desktop and mobile devices.", 9, "normal", [100, 116, 139]);

      // Footer
      y += 10;
      checkNewPage(20);
      pdf.setDrawColor(226, 232, 240);
      pdf.line(margin, y, pageWidth - margin, y);
      y += 5;
      addText("This project was created as part of a Web Development Internship assessment to demonstrate performance analysis and optimization strategies.", 8, "normal", [100, 116, 139]);
      addText("Note: This is a performance analysis and optimization proposal. No direct changes were made to the live website.", 8, "normal", [148, 163, 184]);

      // Add page number to last page
      addPageNumber();

      pdf.save("website-performance-case-study.pdf");
      toast.success("PDF exported successfully!");
    } catch (error) {
      console.error("Export failed:", error);
      toast.error("Failed to export PDF. Please try again.");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="flex gap-2">
      <Button
        onClick={handlePrint}
        variant="outline"
        className="gap-2"
      >
        <Printer className="w-4 h-4" />
        Print
      </Button>
      <Button
        onClick={handleExport}
        disabled={isExporting}
        className="gap-2"
        variant="outline"
      >
        <Download className="w-4 h-4" />
        {isExporting ? "Exporting..." : "Download PDF"}
      </Button>
    </div>
  );
};
