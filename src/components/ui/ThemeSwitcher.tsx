"use client";
import React from "react";
import { useTheme, Theme } from "@/lib/theme";

const options: { id: Theme; label: string; dot: string }[] = [
  { id: "modern-clean", label: "Modern", dot: "bg-blue-600" },
  { id: "premium-dark", label: "Premium", dot: "bg-slate-900" },
  { id: "elegant", label: "Elegant", dot: "bg-violet-600" },
];

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  return (
    <div className="flex bg-surface-2 rounded-xl p-1 border border-line" role="group" aria-label="Choose theme">
      {options.map((o) => (
        <button
          key={o.id}
          onClick={() => setTheme(o.id)}
          aria-pressed={theme === o.id}
          className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
            theme === o.id ? "bg-surface text-ink shadow-sm" : "text-ink-muted hover:text-ink"
          }`}
        >
          <span className={`w-2.5 h-2.5 rounded-full ${o.dot}`} />
          {o.label}
        </button>
      ))}
    </div>
  );
}
