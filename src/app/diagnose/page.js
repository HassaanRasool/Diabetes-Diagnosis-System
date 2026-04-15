"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DiagnosisForm from "@/components/DiagnosisForm";
import ReportDisplay from "@/components/ReportDisplay";
import { generatePDF } from "@/app/lib/pdf-service";
import {
  RefreshCw,
  Download,
  Activity,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export default function DiagnosePage() {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [exporting, setExporting] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const reportRef = useRef(null);

  const handleDiagnosis = async (formData) => {
    setLoading(true);
    setError(null);
    setSuccessMsg("");
    try {
      const res = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Diagnostic engine connection lost.");

      const result = await res.json();
      setReport(result);
    } catch (err) {
      setError("Analysis failed. Please verify biomarker inputs.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    if (reportRef.current) {
      setExporting(true);
      const success = await generatePDF(reportRef.current);
      setExporting(false);

      if (success) {
        setSuccessMsg("Clinical report secured and exported.");
        setTimeout(() => setSuccessMsg(""), 4000);
      } else {
        setError("PDF Engine Error: Check hardware acceleration.");
      }
    }
  };

  const resetTerminal = () => {
    setReport(null);
    setError(null);
    setSuccessMsg("");
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto p-4 md:p-8 lg:p-12 min-h-screen font-sans selection:bg-blue-100"
    >
      {/* Dynamic Header */}
      <motion.div
        initial={{ y: -20 }}
        animate={{ y: 0 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6"
      >
        <div>
          <div className="flex items-center gap-4 mb-2">
            <motion.div
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.6, ease: "anticipate" }}
              className="p-2.5 bg-blue-600 rounded-2xl shadow-xl shadow-blue-100"
            >
              <Activity className="text-white" size={26} />
            </motion.div>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter">
              Diagnostic Terminal
            </h2>
          </div>
          <p className="text-slate-500 font-semibold tracking-wide text-sm ml-1">
            HR Software Co. • HEALTH INTELLIGENCE DIVISION
          </p>
        </div>

        <AnimatePresence mode="wait">
          {report && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex items-center gap-3 w-full md:w-auto"
            >
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={resetTerminal}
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
                  "Finalizing PDF..."
                ) : (
                  <>
                    <Download size={16} /> Export Result
                  </>
                )}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Professional Notification Toasts */}
      <div className="fixed top-6 right-6 z-50 flex flex-col gap-3 pointer-events-none">
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 100, opacity: 0 }}
              className="p-4 bg-white/80 backdrop-blur-md border border-red-100 text-red-600 rounded-2xl shadow-2xl flex items-center gap-3 pointer-events-auto"
            >
              <AlertCircle size={20} className="shrink-0" />
              <p className="text-sm font-bold">{error}</p>
            </motion.div>
          )}
          {successMsg && (
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 100, opacity: 0 }}
              className="p-4 bg-white/80 backdrop-blur-md border border-emerald-100 text-emerald-600 rounded-2xl shadow-2xl flex items-center gap-3 pointer-events-auto"
            >
              <CheckCircle2 size={20} className="shrink-0" />
              <p className="text-sm font-bold">{successMsg}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Optimized Content Layout */}
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-5 lg:sticky lg:top-8 order-2 lg:order-1"
        >
          <DiagnosisForm onSubmit={handleDiagnosis} isLoading={loading} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-7 order-1 lg:order-2"
        >
          <div
            ref={reportRef}
            className={`transition-all duration-700 ease-in-out ${
              exporting ? "scale-[0.97] blur-[1px]" : "scale-100 blur-0"
            }`}
          >
            <ReportDisplay report={report} loading={loading} />
          </div>
        </motion.div>
      </div>

      <footer className="mt-24 pt-8 border-t border-slate-100">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-300">
          <p>© 2026 HR SOFTWARE CO. HEALTHCARE SYSTEMS</p>
          <p>BUILT FOR UNIVERSITY CLINICAL RESEARCH</p>
        </div>
      </footer>
    </motion.div>
  );
}
