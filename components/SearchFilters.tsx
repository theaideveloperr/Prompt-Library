// components/SearchFilters.tsx
"use client";
import React from "react";

type Props = {
  query: string;
  onQuery: (v: string) => void;
  tools: string[];
  categories: string[];
  selectedTools: string[];
  selectedCategories: string[];
  setSelectedTools: (v: string[]) => void;
  setSelectedCategories: (v: string[]) => void;
};

export default function SearchFilters({
  query,
  onQuery,
  tools,
  categories,
  selectedTools,
  selectedCategories,
  setSelectedTools,
  setSelectedCategories,
}: Props) {
  function toggle(list: string[], value: string, setter: (v: string[]) => void) {
    if (list.includes(value)) setter(list.filter((x) => x !== value));
    else setter([...list, value]);
  }

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-sm border border-slate-100">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex-1">
          <input
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Search prompts by title, description, or keyword…"
            className="w-full px-4 py-3 rounded-lg shadow-sm border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-300"
          />
        </div>

        <div className="flex gap-2 items-center">
          <div className="text-xs text-slate-500 hidden sm:block">Tools:</div>
          <div className="flex flex-wrap gap-2">
            {tools.map((t) => {
              const active = selectedTools.includes(t);
              return (
                <button
                  key={t}
                  onClick={() => toggle(selectedTools, t, setSelectedTools)}
                  className={`text-sm px-3 py-1 rounded-full border ${
                    active
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex gap-2 items-center">
          <div className="text-xs text-slate-500 hidden sm:block">Categories:</div>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => {
              const active = selectedCategories.includes(c);
              return (
                <button
                  key={c}
                  onClick={() => toggle(selectedCategories, c, setSelectedCategories)}
                  className={`text-sm px-3 py-1 rounded-lg border ${
                    active
                      ? "bg-rose-600 text-white border-rose-600"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
