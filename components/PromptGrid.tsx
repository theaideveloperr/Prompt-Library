// components/PromptGrid.tsx
"use client";
import React from "react";
import { Prompt } from "../data/prompts";
import PromptCard from "./PromptCard";

export default function PromptGrid({
  prompts,
  onOpenPrompt,
}: {
  prompts: Prompt[];
  onOpenPrompt: (p: Prompt) => void;
}) {
  if (prompts.length === 0) {
    return (
      <div className="p-8 bg-white rounded-xl border border-slate-100 text-slate-500">
        No prompts match your filters. Try clearing search or filters.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {prompts.map((p) => (
        <PromptCard key={p.id} prompt={p} onOpen={() => onOpenPrompt(p)} />
      ))}
    </div>
  );
}
