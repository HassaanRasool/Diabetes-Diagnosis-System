import { pdf } from "@react-pdf/renderer";
import { DiagnosticPDF } from "./pdf-template";

/**
 * Generates a PDF using @react-pdf/renderer for high-quality clinical documentation.
 * @param {object} data - The report data from the ML engine.
 */
export const generatePDF = async (data) => {
  if (!data) {
    console.error("No data provided for PDF generation");
    return false;
  }

  try {
    // 1. Generate the PDF as a blob
    const blob = await pdf(<DiagnosticPDF data={data} />).toBlob();

    // 2. Create a temporary URL
    const url = URL.createObjectURL(blob);

    // 3. Trigger download
    const link = document.createElement("a");
    link.href = url;
    link.download = `GlucoAI_Clinical_Report_${new Date().toISOString().split("T")[0]}.pdf`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Clean up
    setTimeout(() => URL.revokeObjectURL(url), 100);

    return true;
  } catch (error) {
    console.error("React-PDF Generation Error:", error);
    return false;
  }
};
