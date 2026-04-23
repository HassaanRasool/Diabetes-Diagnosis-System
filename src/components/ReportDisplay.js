import { motion } from "framer-motion";

export default function ReportDisplay({ report, loading }) {
  // 1. Loading State (Professional Skeleton)
  if (loading) {
    return (
      <div className="h-full min-h-[450px] flex flex-col items-center justify-center bg-slate-50 border-2 border-slate-200 rounded-3xl p-8 text-center animate-pulse">
        <div className="w-12 h-12 bg-slate-200 rounded-full mb-4"></div>
        <div className="h-4 w-48 bg-slate-200 rounded mb-2"></div>
        <div className="h-3 w-32 bg-slate-200 rounded"></div>
      </div>
    );
  }

  // 2. Empty State
  if (!report) {
    return (
      <div className="h-full min-h-[450px] flex flex-col items-center justify-center bg-slate-100/50 border-2 border-dashed border-slate-200 rounded-3xl text-slate-400 p-8 text-center">
        <div className="w-16 h-16 bg-slate-200 rounded-full mb-4 flex items-center justify-center">
          <svg
            className="w-8 h-8 text-slate-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
        </div>
        <p className="text-lg font-medium">Ready for Analysis</p>
        <p className="text-sm max-w-[200px]">
          Enter patient vitals to generate the clinical reasoning report.
        </p>
      </div>
    );
  }

  const {
    isDiabetic,
    status,
    severity,
    confidence,
    reasoning = [],
    suggestions = [],
  } = report;

  // 3. Professional Severity Theme Mapping
  const severityConfig = {
    Critical: {
      bg: "bg-red-50",
      accent: "bg-red-200 text-red-700",
      text: "text-red-600",
      border: "border-red-100",
      label: "Critical Action Required",
      iconColor: "bg-red-100 text-red-600",
    },
    High: {
      bg: "bg-orange-50",
      accent: "bg-orange-200 text-orange-700",
      text: "text-orange-600",
      border: "border-orange-100",
      label: "High Risk Detected",
      iconColor: "bg-orange-100 text-orange-600",
    },
    Warning: {
      bg: "bg-amber-50",
      accent: "bg-amber-200 text-amber-700",
      text: "text-amber-600",
      border: "border-amber-100",
      label: "Warning / Pre-Diabetes",
      iconColor: "bg-amber-100 text-amber-600",
    },
    Normal: {
      bg: "bg-emerald-50",
      accent: "bg-emerald-200 text-emerald-700",
      text: "text-emerald-600",
      border: "border-emerald-100",
      label: "Healthy Profile",
      iconColor: "bg-emerald-100 text-emerald-600",
    },
  };

  const style = severityConfig[severity] || severityConfig.Normal;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header Section */}
      <div className={`p-8 ${style.bg} border-b border-slate-100`}>
        <div className="flex justify-between items-start mb-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest ${style.accent} border border-white/50`}
          >
            {style.label}
          </motion.div>
          <div className="text-right">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
              Model Confidence
            </p>
            <p className="text-xl font-mono font-bold text-slate-700">
              {confidence}
            </p>
          </div>
        </div>

        <motion.h2
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-4xl font-black text-slate-900 leading-tight"
        >
          {severity === "Critical" && status === "Negative"
            ? "Hypoglycemia Alert"
            : status === "Positive"
              ? "Diabetes Positive"
              : "Diabetes Negative"}
        </motion.h2>
        <p className={`text-sm mt-2 font-medium ${style.text}`}>
          Clinical Assessment Status: {severity}
        </p>
      </div>

      <div className="p-8 space-y-8">
        {/* Reasoning Section */}
        <section>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">
            Clinical Reasoning
          </h3>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-3"
          >
            {reasoning.map((item, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-blue-200 transition-colors"
              >
                <span
                  className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${style.iconColor}`}
                >
                  {i + 1}
                </span>
                <p className="text-slate-700 text-sm leading-relaxed">{item}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Suggestions Section */}
        <section>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-4">
            Professional Roadmap
          </h3>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-3"
          >
            {suggestions.map((item, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="flex items-center gap-3 p-3 bg-white border border-slate-100 rounded-xl shadow-sm hover:border-blue-200 transition-all hover:shadow-md cursor-default"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                <p className="text-slate-600 text-[11px] font-semibold leading-tight">
                  {item}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Footer Disclaimer */}
        <div className="pt-6 border-t border-slate-100">
          <p className="text-[10px] text-slate-400 text-center leading-relaxed font-medium">
            GlucoAI Diagnostic Terminal • Generated on{" "}
            {new Date().toLocaleDateString()} <br />
            This report is a screening tool and does not constitute a final
            medical diagnosis.
          </p>
        </div>
      </div>
    </div>
  );
}
