/**
 * Professional PDF Export Service
 * High-resolution capture of clinical reports with metadata integration.
 */
export const generatePDF = async (element) => {
  // Prevent execution on the server (Next.js SSR safety)
  if (typeof window === "undefined") return;

  try {
    // Dynamic imports for browser-specific libraries
    const html2canvas = (await import("html2canvas")).default;
    const { jsPDF } = await import("jspdf");

    // Capture the element as a high-resolution canvas
    const canvas = await html2canvas(element, {
      scale: 3, // Increased scale for ultra-sharp text in PDFs
      useCORS: true,
      logging: false,
      backgroundColor: "#ffffff",
      windowWidth: element.scrollWidth,
      windowHeight: element.scrollHeight,
      // Exclude UI controls from the medical report
      ignoreElements: (el) =>
        el.tagName === "BUTTON" || el.getAttribute("aria-hidden") === "true",
    });

    const imgData = canvas.toDataURL("image/png", 1.0);
    const pdf = new jsPDF({
      orientation: "p",
      unit: "mm",
      format: "a4",
      putOnlyUsedFonts: true,
    });

    // Calculate dimensions to fit A4 perfectly
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    // Add the diagnostic content
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight, undefined, "FAST");

    // Add document metadata for professional indexing
    const timestamp = new Date().toISOString().split("T")[0];
    pdf.setProperties({
      title: `Diabetes Diagnostic Report - ${timestamp}`,
      subject: "Clinical Analysis Result",
      author: "HR Software Co. Health System",
      keywords: "diabetes, diagnostic, clinical report",
      creator: "HR Health Terminal",
    });

    // Human-readable file naming convention
    pdf.save(`HR_Diagnostic_Report_${timestamp}.pdf`);

    return true;
  } catch (error) {
    console.error("Critical PDF Generation Error:", error);
    return false;
  }
};
