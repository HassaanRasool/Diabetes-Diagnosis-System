"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import DiagnosisForm from "@/components/DiagnosisForm";
import {
  RefreshCw,
  Activity,
  AlertCircle,
  TrendingUp,
} from "lucide-react";

export default function DiagnosePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleDiagnosis = async (formData) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Diagnostic engine connection lost.");

      const result = await res.json();
      
      if (result.success && result.data) {
        // Save to localStorage to access on the report page
        localStorage.setItem("glucoai_latest_report", JSON.stringify(result.data));
        // Push to the new page
        router.push("/diagnose/report");
      } else {
        throw new Error(result.error || "Analysis failed.");
      }
    } catch (err) {
      setError(err.message || "Analysis failed. Please verify biomarker inputs.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto p-4 md:p-8 lg:p-12 min-h-screen font-sans selection:bg-blue-100"
    >
      {/* Header */}
      <div className="mb-12">
        <div className="flex items-center gap-4 mb-2">
          <img 
            src="/logo.jpeg" 
            alt="Logo" 
            className="w-12 h-12 rounded-2xl shadow-lg border border-slate-100" 
          />
          <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">
            Diagnostic Terminal
          </h2>
        </div>
        <p className="text-slate-500 font-semibold tracking-wide text-sm ml-1">
          GlucoAI • HEALTH INTELLIGENCE DIVISION
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-5xl font-black text-slate-900 leading-tight mb-6">
            Enter Clinical <br /> <span className="text-blue-600">Vitals</span>
          </h1>
          <p className="text-lg text-slate-600 mb-8 max-w-sm">
            Provide the patient's biomarkers below. Our AI engine will correlate these with clinical patterns to provide a statistical diagnosis.
          </p>
          <div className="flex items-center gap-4 p-4 bg-blue-50 border border-blue-100 rounded-2xl text-blue-700">
            <TrendingUp size={20} />
            <p className="text-sm font-bold">ADA 2024 Guidelines Integrated</p>
          </div>
        </div>

        <DiagnosisForm onSubmit={handleDiagnosis} isLoading={loading} />
      </div>

      {/* Error Toast */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 p-4 bg-red-600 text-white rounded-2xl shadow-2xl flex items-center gap-3 z-50"
          >
            <AlertCircle size={20} />
            <p className="text-sm font-bold">{error}</p>
            <button onClick={() => setError(null)} className="ml-4 opacity-70 hover:opacity-100 font-bold">×</button>
          </motion.div>
        )}
      </AnimatePresence>
      <footer className="mt-24 pt-8 border-t border-slate-100">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-black uppercase tracking-[0.2em] text-slate-300">
          <p>© 2026 GlucoAI HEALTHCARE SYSTEMS</p>
          <p>BUILT FOR UNIVERSITY CLINICAL RESEARCH</p>
        </div>
      </footer>
    </motion.div>
  );
}
