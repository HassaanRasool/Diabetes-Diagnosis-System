import Link from "next/link";

export default function GuidelinesPage() {
  return (
    <main className="min-h-screen bg-slate-50 py-12 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <Link
            href="/"
            className="text-blue-600 font-bold mb-4 inline-flex items-center gap-2 hover:translate-x-[-4px] transition-transform"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Dashboard
          </Link>
          <h1 className="text-4xl font-black text-slate-900 mb-4">
            Clinical Guidelines
          </h1>
          <p className="text-lg text-slate-600">
            Reference Standard: American Diabetes Association (ADA) Standards of Care 2024
          </p>
        </div>

        <div className="space-y-10">
          {/* Diagnostic Thresholds */}
          <section className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50/50">
              <h2 className="text-xl font-bold text-slate-800">1. Diagnostic Thresholds</h2>
            </div>
            <div className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-slate-400 text-xs font-bold uppercase tracking-wider">
                      <th className="pb-4">Category</th>
                      <th className="pb-4">Fasting Plasma Glucose (FPG)</th>
                      <th className="pb-4">2-Hour Plasma Glucose (OGTT)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="py-4 font-bold text-emerald-600">Normal</td>
                      <td className="py-4 text-slate-600">&lt; 100 mg/dL</td>
                      <td className="py-4 text-slate-600">&lt; 140 mg/dL</td>
                    </tr>
                    <tr>
                      <td className="py-4 font-bold text-amber-600">Prediabetes</td>
                      <td className="py-4 text-slate-600">100 – 125 mg/dL</td>
                      <td className="py-4 text-slate-600">140 – 199 mg/dL</td>
                    </tr>
                    <tr>
                      <td className="py-4 font-bold text-red-600">Diabetes</td>
                      <td className="py-4 text-slate-600">≥ 126 mg/dL</td>
                      <td className="py-4 text-slate-600">≥ 200 mg/dL</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Risk Factors */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
              <h2 className="text-xl font-bold text-slate-800 mb-6">2. Significant Risk Factors</h2>
              <ul className="space-y-4">
                {[
                  { label: "BMI", value: "High risk at ≥ 30 kg/m² (Obesity)" },
                  { label: "Blood Pressure", value: "Diastolic ≥ 90 mmHg (Hypertension)" },
                  { label: "Age", value: "Significant increase for individuals > 45 years" },
                  { label: "Family History", value: "Genetic predisposition (Diabetes Pedigree Function)" },
                ].map((factor, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0" />
                    <div>
                      <span className="font-bold text-slate-900">{factor.label}:</span>{" "}
                      <span className="text-slate-600">{factor.value}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-900 p-8 rounded-3xl shadow-xl text-white">
              <h2 className="text-xl font-bold mb-6">3. Automated Reasoning Logic</h2>
              <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                The GlucoAI system implements a Logistic Regression model trained on clinical datasets to generate predictive markers.
              </p>
              <div className="space-y-4">
                <div className="p-4 bg-white/10 rounded-2xl border border-white/10">
                  <p className="font-bold text-blue-400">Positive Diagnosis (≥ 50%)</p>
                  <p className="text-xs text-slate-400 mt-1">High statistical correlation with diabetic patterns.</p>
                </div>
                <div className="p-4 bg-white/10 rounded-2xl border border-white/10">
                  <p className="font-bold text-amber-400">Clinical Justification</p>
                  <p className="text-xs text-slate-400 mt-1">Glucose ≥ 126 mg/dL triggers a high-risk warning regardless of model probability.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Interventions */}
          <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-8">4. Recommended ADA Interventions</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: "Physical Activity", desc: "150 min/week moderate-intensity aerobic activity." },
                { title: "Nutrition Therapy", desc: "Focus on whole grains, legumes, nuts, and vegetables." },
                { title: "Weight Management", desc: "Target 5–7% reduction for overweight individuals." },
                { title: "Clinical Referral", desc: "Refer for Glycated Hemoglobin (A1C) laboratory test." },
              ].map((item, i) => (
                <div key={i} className="p-5 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-200 transition-colors">
                  <h3 className="font-bold text-slate-900 mb-1">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Footer Disclaimer */}
          <div className="text-center pt-8 border-t border-slate-200">
            <p className="text-xs text-slate-400 max-w-2xl mx-auto leading-relaxed">
              <strong>Disclaimer:</strong> GlucoAI is a decision-support tool. It is intended for educational and screening purposes and does not replace professional medical judgment or laboratory diagnostics.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
