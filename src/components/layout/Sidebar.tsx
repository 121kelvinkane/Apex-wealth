"use client";
import React from "react";
import { Home, Boxes, Users, Activity, Gift, FileText, MessageSquare, Settings, LogOut } from "lucide-react";

const navItems = [
  { label: "Dashboard", icon: Home, active: true },
  { label: "Products", icon: Boxes, active: false },
  { label: "My Team", icon: Users, active: false },
  { label: "Activity", icon: Activity, active: false },
  { label: "Rewards", icon: Gift, active: false },
  { label: "Transactions", icon: FileText, active: false },
  { label: "Messages", icon: MessageSquare, active: false },
  { label: "Settings", icon: Settings, active: false },
];

export default function Sidebar() {
  return (
    <aside className="hidden md:flex fixed left-0 top-0 h-full w-64 bg-surface border-r border-line flex-col z-30">
      <div className="p-6 flex items-center gap-2.5 border-b border-line">
        <div className="w-9 h-9 brand-gradient rounded-xl flex items-center justify-center shadow-sm">
          <span className="text-brand-contrast font-extrabold text-lg">G</span>
        </div>
        <span className="text-xl font-bold tracking-tight text-ink">Gridbot</span>
      </div>
      
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button key={item.label} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${item.active ? "bg-brand/10 text-brand" : "text-ink-muted hover:bg-surface-2 hover:text-ink"}`}>
              <Icon size={20} /> {item.label}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-line">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-danger hover:bg-red-50 transition-colors">
          <LogOut size={20} /> Logout
        </button>
      </div>
    </aside>
  );
}
