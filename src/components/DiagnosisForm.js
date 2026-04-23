import { motion } from "framer-motion";
import {
  Activity,
  User,
  Hash,
  Ruler,
  Droplets,
  Thermometer,
  Calendar,
  Layers,
} from "lucide-react";

export default function DiagnosisForm({ onSubmit, isLoading }) {
  const fields = [
    {
      label: "Glucose",
      name: "glu",
      min: 20,
      max: 500,
      hint: "70-125 normal",
      icon: <Droplets size={14} />,
    },
    {
      label: "BMI",
      name: "bmi",
      min: 10,
      max: 70,
      hint: "18-25 normal",
      icon: <Ruler size={14} />,
    },
    {
      label: "Insulin",
      name: "ins",
      min: 0,
      max: 900,
      hint: "mu U/ml",
      icon: <Activity size={14} />,
    },
    {
      label: "Age",
      name: "age",
      min: 1,
      max: 120,
      hint: "Years",
      icon: <Calendar size={14} />,
    },
    {
      label: "Blood Pressure",
      name: "bp",
      min: 40,
      max: 250,
      hint: "Diastolic",
      icon: <Activity size={14} />,
    },
    {
      label: "Pedigree",
      name: "dpf",
      min: 0,
      max: 3,
      hint: "0.0 - 2.5",
      icon: <Hash size={14} />,
    },
    {
      label: "Pregnancies",
      name: "preg",
      min: 0,
      max: 20,
      hint: "Count",
      icon: <User size={14} />,
    },
    {
      label: "Skin Thickness",
      name: "st",
      min: 0,
      max: 100,
      hint: "mm",
      icon: <Layers size={14} />,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-8 rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16 opacity-50 pointer-events-none" />

      <div className="relative z-10">
        <h3 className="text-xl font-bold text-slate-800 mb-1 flex items-center gap-2">
          Patient Vitals
        </h3>
        <p className="text-[10px] text-slate-400 mb-6 font-bold uppercase tracking-wider">
          Standardized Clinical Input
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            const d = Object.fromEntries(new FormData(e.target));
            onSubmit(
              Object.keys(d).reduce(
                (a, k) => ({ ...a, [k]: Number(d[k]) }),
                {},
              ),
            );
          }}
          className="space-y-6"
        >
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 gap-x-4 gap-y-5"
          >
            {fields.map((f) => (
              <motion.div key={f.name} variants={itemVariants} className="group">
                <label className="flex items-center gap-1.5 text-[10px] font-black text-slate-400 uppercase mb-1.5 ml-1 tracking-widest transition-colors group-focus-within:text-blue-600">
                  {f.icon}
                  {f.label}
                </label>
                <div className="relative">
                  <input
                    required
                    name={f.name}
                    type="number"
                    step="any"
                    min={f.min}
                    max={f.max}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 focus:bg-white outline-none transition-all placeholder:text-slate-300 text-sm font-medium"
                    placeholder={f.hint}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={isLoading}
            className="group w-full bg-slate-900 hover:bg-blue-600 text-white py-4 rounded-2xl font-bold transition-all disabled:opacity-50 shadow-xl shadow-slate-200 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Processing...
              </>
            ) : (
              "Generate Clinical Analysis"
            )}
          </motion.button>
        </form>

        <p className="mt-4 text-[9px] text-center text-slate-400 font-medium italic">
          Data is processed locally using the GlucoAI Prediction Engine.
        </p>
      </div>
    </motion.div>
  );
}

