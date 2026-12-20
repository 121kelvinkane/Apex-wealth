"use client";
import React from "react";
import { Bell } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-bg/80 backdrop-blur-md border-b border-line px-4 py-3">
      <div className="max-w-md mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 brand-gradient rounded-xl flex items-center justify-center shadow-sm">
            <span className="text-brand-contrast font-extrabold text-lg">G</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-ink">Gridbot</span>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative p-2 rounded-full hover:bg-surface-2 transition-colors" aria-label="Notifications">
            <Bell size={20} className="text-ink" />
            <span className="absolute top-1 right-1 w-4 h-4 bg-danger text-white text-[10px] font-bold rounded-full flex items-center justify-center">3</span>
          </button>
          <div className="w-9 h-9 rounded-full bg-surface-2 border border-line flex items-center justify-center text-sm font-bold text-ink">D</div>
        </div>
      </div>
    </header>
  );
}
