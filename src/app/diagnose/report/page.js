"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import ReportDisplay from "@/components/ReportDisplay";
import { generatePDF } from "@/app/lib/pdf-service";
import { Download, RefreshCw, ArrowLeft } from "lucide-react";

export default function ReportPage() {
  const router = useRouter();
  const [report, setReport] = useState(null);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("glucoai_latest_report");
    if (saved) {
      setReport(JSON.parse(saved));
    } else {
      router.push("/diagnose");
    }
  }, [router]);

  const handleDownload = async () => {
    if (!report) return;
    setExporting(true);
    await generatePDF(report);
    setExporting(false);
  };

  if (!report) return null;

  return (
    <main className="min-h-screen bg-slate-50 py-12 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Actions Bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
          <div>
            <button
              onClick={() => router.push("/diagnose")}
              className="group flex items-center gap-2 text-slate-500 font-bold text-sm mb-4 hover:text-blue-600 transition-colors"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              Back to Terminal
            </button>
            <div className="flex items-center gap-4">
              <img src="/logo.jpeg" alt="Logo" className="w-12 h-12 rounded-2xl shadow-lg border border-slate-100" />
              <h1 className="text-4xl font-black text-slate-900 tracking-tighter">
                Clinical Assessment
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push("/diagnose")}
              className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-700 hover:shadow-md transition-all"
            >
              <RefreshCw size={16} /> New Analysis
            </motion.button>
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleDownload}
              disabled={exporting}
              className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-2xl text-sm font-bold hover:bg-blue-600 shadow-xl shadow-slate-200 transition-all disabled:opacity-50"
            >
              {exporting ? (
                "Finalizing..."
              ) : (
                <>
                  <Download size={16} /> Download PDF
                </>
              )}
            </motion.button>
          </div>
        </div>

        {/* Report Content */}
        <div 
          className={`p-4 transition-all ${exporting ? "opacity-50 pointer-events-none grayscale" : ""}`}
        >
          <ReportDisplay report={report} loading={false} />
        </div>
      </div>
    </main>
  );
}
