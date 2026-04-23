import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "GlucoAI - Smart Diabetes Analysis",
  description: "AI-driven diabetes analysis tool built for fast diagnosis.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-50 text-slate-900">
        <nav className="p-4 bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <div className="flex items-center gap-6">
              <Link
                href="/"
                className="flex items-center gap-3 font-bold text-xl tracking-tight hover:text-blue-600 transition-colors"
              >
                <img
                  src="/logo.jpeg"
                  alt="GlucoAI Logo"
                  className="w-15 h-15 rounded-xl shadow-sm border border-slate-100"
                />
                <span>GlucoAI</span>
              </Link>
              <div className="hidden md:flex gap-4">
                <Link
                  href="/diagnose"
                  className="text-sm font-medium text-slate-600 hover:text-blue-600"
                >
                  Diagnose
                </Link>
                <Link
                  href="/guidelines"
                  className="text-sm font-medium text-slate-600 hover:text-blue-600"
                >
                  Guidelines
                </Link>
              </div>
            </div>
            <div className="text-xs text-slate-400 font-mono">
              GlucoAI Diagnostic V1.0
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
