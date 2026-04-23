import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center">
      <div className="max-w-2xl">
        <img src="/logo.jpeg" alt="GlucoAI Logo" className="w-20 h-20 rounded-2xl shadow-xl border border-slate-100 mx-auto mb-8" />
        <h1 className="text-5xl font-black mb-6 leading-tight">
          GlucoAI: Intelligent Health <br />{" "}
          <span className="text-blue-600">Screening System</span>
        </h1>
        <p className="text-lg text-slate-600 mb-8">
          Upload patient vitals and get instant clinical reports based on ADA
          2024 guidelines. Built with speed and accuracy for modern healthcare
          workflows.
        </p>
        <Link
          href="/diagnose"
          className="bg-slate-900 hover:bg-black text-white px-8 py-4 rounded-2xl font-bold text-lg transition-transform hover:scale-105 inline-block"
        >
          Start New Diagnosis
        </Link>
      </div>
    </main>
  );
}
