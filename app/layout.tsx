// app/layout.tsx
import "./globals.css";
import React from "react";

export const metadata = {
  title: "Vibe Coding Prompt Library",
  description: "A browsable collection of vibe-coding prompts for UI and app building",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-indigo-50 text-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <header className="py-8 flex items-center justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-pink-500">
                Vibe Coding Prompt Library
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Curated prompts for building UIs and apps with AI-assisted coding tools.
              </p>
            </div>
            <nav className="hidden sm:flex gap-4 items-center">
              <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-medium">
                Local data
              </span>
              <a
                href="#"
                className="px-3 py-1 rounded-md text-sm text-slate-700 hover:bg-slate-100"
              >
                About
              </a>
            </nav>
          </header>

          <main>{children}</main>

          <footer className="mt-16 py-8 text-center text-sm text-slate-500">
            Made with ❤ — prompts are for inspiration and adaptation.
          </footer>
        </div>
      </body>
    </html>
  );
}
