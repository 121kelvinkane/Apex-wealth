"use client";
import React from "react";
import { Bell, Search } from "lucide-react";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 bg-bg/80 backdrop-blur-md border-b border-line px-4 md:px-8 py-4">
      <div className="flex items-center justify-between">
        <div className="md:hidden flex items-center gap-2.5">
          <div className="w-9 h-9 brand-gradient rounded-xl flex items-center justify-center shadow-sm">
            <span className="text-brand-contrast font-extrabold text-lg">G</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-ink">Gridbot</span>
        </div>
        
        <div className="hidden md:flex items-center gap-2 bg-surface border border-line rounded-xl px-4 py-2.5 w-96">
          <Search size={18} className="text-ink-muted" />
          <input type="text" placeholder="Search products, team, or transactions..." className="bg-transparent outline-none text-sm text-ink w-full placeholder:text-ink-muted" />
        </div>

        <div className="flex items-center gap-3">
          <button className="relative p-2.5 rounded-full hover:bg-surface-2 transition-colors border border-line bg-surface" aria-label="Notifications">
            <Bell size={18} className="text-ink" />
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-danger rounded-full border-2 border-surface"></span>
          </button>
          <div className="flex items-center gap-3 pl-3 border-l border-line">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-ink leading-tight">LACAZET</p>
              <p className="text-xs text-ink-muted">Premium Member</p>
            </div>
            <div className="w-10 h-10 rounded-full brand-gradient flex items-center justify-center text-brand-contrast font-bold shadow-sm">D</div>
          </div>
        </div>
      </div>
    </header>
  );
}
