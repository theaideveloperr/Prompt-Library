// components/PromptModal.tsx
"use client";
import React, { useEffect, useState } from "react";
import { Prompt } from "../data/prompts";

export default function PromptModal({
  prompt,
  onClose,
}: {
  prompt: Prompt | null;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [prompt]);

  useEffect(() => {
    function esc(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (prompt) document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [prompt, onClose]);

  if (!prompt) return null;

  async function copyFull() {
    try {
      await navigator.clipboard.writeText(prompt.promptText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      <div className="relative z-10 max-w-3xl w-full bg-white rounded-2xl shadow-2xl border border-slate-100 p-6">
        <header className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">{prompt.title}</h2>
            <p className="text-sm text-slate-500">{prompt.tool} • {prompt.category}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={copyFull}
              className="px-3 py-1.5 rounded-md bg-indigo-600 text-white text-sm"
            >
              {copied ? "Copied!" : "Copy Full Prompt"}
            </button>
            <button
              onClick={onClose}
              className="px-3 py-1 rounded-md text-sm border border-slate-200 bg-white hover:bg-slate-50"
            >
              Close
            </button>
          </div>
        </header>

        <div className="mt-4">
          <pre className="overflow-auto bg-slate-50 p-4 rounded-lg text-sm text-slate-800 whitespace-pre-wrap">
            {prompt.promptText}
          </pre>
        </div>
      </div>
    </div>
  );
}
