import "./globals.css";

export const metadata = {
  title: "Health Diagnostics",
  description: "AI-driven diabetes analysis tool built for fast diagnosis.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-50 text-slate-900">
        <nav className="p-4 bg-white border-b border-slate-200 shadow-sm">
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <span className="font-bold text-xl tracking-tight">Diabetes</span>
            <div className="text-xs text-slate-400 font-mono">
              Diabetes Diagnostic V1.0
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
