// components/PromptCard.tsx
"use client";
import React, { useState } from "react";
import { Prompt } from "../data/prompts";

export default function PromptCard({
  prompt,
  onOpen,
}: {
  prompt: Prompt;
  onOpen: () => void;
}) {
  const [copied, setCopied] = useState(false);

  async function copyText() {
    try {
      await navigator.clipboard.writeText(prompt.promptText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // fallback
      setCopied(false);
    }
  }

  return (
    <article
      className="group bg-white rounded-2xl p-5 border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-transform motion-reduce:transition-none"
      role="article"
    >
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{prompt.title}</h3>
          <p className="mt-2 text-sm text-slate-600 line-clamp-3">{prompt.description}</p>
        </div>
        <div className="ml-2 shrink-0 text-xs">
          <span className="block px-2 py-1 rounded-md text-white bg-indigo-600">{prompt.tool}</span>
          <span className="block mt-2 px-2 py-1 rounded-md text-rose-800 bg-rose-100 text-xs">{prompt.category}</span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <button
          onClick={onOpen}
          className="text-sm text-indigo-600 hover:underline"
          aria-label={`Open ${prompt.title}`}
        >
          View details
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={copyText}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-50 border border-slate-200 text-sm hover:bg-slate-100"
          >
            {copied ? "Copied!" : "Copy Prompt"}
          </button>
        </div>
      </div>
    </article>
  );
}
