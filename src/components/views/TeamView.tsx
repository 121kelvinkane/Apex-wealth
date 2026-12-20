"use client";
import React from "react";
import { Users, ArrowUpRight, CheckCircle2, Clock } from "lucide-react";

const members = [
  { name: "Amina K.", level: "L1", status: "Active", earned: "FCFA 1,250", active: true },
  { name: "Yves D.", level: "L1", status: "Active", earned: "FCFA 980", active: true },
  { name: "Grace O.", level: "L2", status: "Pending", earned: "FCFA 0.00", active: false },
  { name: "Samuel T.", level: "L2", status: "Active", earned: "FCFA 430", active: true },
];

export default function TeamView() {
  return (
    <div className="space-y-6">
      <section className="banner-gradient rounded-2xl p-6 border border-line">
        <h2 className="text-2xl font-bold text-ink">My Team</h2>
        <p className="text-sm text-ink-muted mt-1">Your referral network and commission earnings.</p>
      </section>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Members", value: "4", icon: Users },
          { label: "Active Bots", value: "3", icon: CheckCircle2 },
          { label: "Pending", value: "1", icon: Clock },
          { label: "Total Commission", value: "FCFA 2,660", icon: ArrowUpRight },
        ].map((s) => { const Icon = s.icon; return (
          <div key={s.label} className="bg-surface rounded-2xl p-5 border border-line shadow-sm">
            <span className="w-9 h-9 rounded-lg bg-brand/10 text-brand flex items-center justify-center"><Icon size={18} /></span>
            <p className="text-xs text-ink-muted mt-3">{s.label}</p>
            <p className="text-xl font-bold text-ink mt-0.5">{s.value}</p>
          </div>
        ); })}
      </div>

      <section className="bg-surface rounded-2xl border border-line shadow-sm overflow-hidden">
        <div className="p-5 border-b border-line flex items-center justify-between">
          <h3 className="text-sm font-semibold text-ink">Direct & Indirect Referrals</h3>
          <button className="text-xs font-semibold text-brand">Invite More <ArrowUpRight size={12} className="inline" /></button>
        </div>
        <div className="divide-y divide-line">
          {members.map((m) => (
            <div key={m.name} className="flex items-center gap-3 p-4 hover:bg-surface-2 transition-colors">
              <div className="w-10 h-10 rounded-full brand-gradient flex items-center justify-center text-brand-contrast font-bold text-sm">{m.name.charAt(0)}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-ink truncate">{m.name}</p>
                <p className="text-xs text-ink-muted">Level {m.level} · {m.status}</p>
              </div>
              <span className={`text-xs font-semibold px-2 py-1 rounded-md ${m.active ? "text-success bg-success/10" : "text-ink-muted bg-surface-2"}`}>{m.earned}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
