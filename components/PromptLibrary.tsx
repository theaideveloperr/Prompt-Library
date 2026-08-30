// components/PromptLibrary.tsx
"use client";
import React, { useMemo, useState } from "react";
import { prompts as allPrompts, Prompt } from "../data/prompts";
import SearchFilters from "./SearchFilters";
import PromptGrid from "./PromptGrid";
import PromptModal from "./PromptModal";

export default function PromptLibrary() {
  const [query, setQuery] = useState("");
  const [selectedTools, setSelectedTools] = useState<string[]>([]);
  const [selectedCats, setSelectedCats] = useState<string[]>([]);
  const [activePrompt, setActivePrompt] = useState<Prompt | null>(null);

  const tools = useMemo(
    () => Array.from(new Set(allPrompts.map((p) => p.tool))),
    []
  );
  const categories = useMemo(
    () => Array.from(new Set(allPrompts.map((p) => p.category))),
    []
  );

  const filtered = useMemo(() => {
    return allPrompts.filter((p) => {
      const q = query.trim().toLowerCase();
      const matchesQuery =
        q === "" ||
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.promptText.toLowerCase().includes(q);
      const matchesTool =
        selectedTools.length === 0 || selectedTools.includes(p.tool);
      const matchesCat =
        selectedCats.length === 0 || selectedCats.includes(p.category);
      return matchesQuery && matchesTool && matchesCat;
    });
  }, [query, selectedTools, selectedCats]);

  return (
    <div className="space-y-6">
      <SearchFilters
        query={query}
        onQuery={setQuery}
        tools={tools}
        categories={categories}
        selectedTools={selectedTools}
        selectedCategories={selectedCats}
        setSelectedTools={setSelectedTools}
        setSelectedCategories={setSelectedCats}
      />

      <div className="mt-2">
        <div className="text-sm text-slate-600 mb-3">
          Showing <span className="font-medium text-slate-800">{filtered.length}</span> prompts
        </div>

        <PromptGrid prompts={filtered} onOpenPrompt={setActivePrompt} />
      </div>

      <PromptModal prompt={activePrompt} onClose={() => setActivePrompt(null)} />
    </div>
  );
}
