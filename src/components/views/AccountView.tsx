"use client";
import React from "react";
import { User, ShieldCheck, FileText, Bell, CreditCard, HelpCircle, LogOut, ChevronRight } from "lucide-react";

const rows = [
  { label: "Profile & Security", icon: User, desc: "KYC status: Verified" },
  { label: "Privacy & Data", icon: ShieldCheck, desc: "2FA enabled" },
  { label: "Documents & Statements", icon: FileText, desc: "Tax & reports" },
  { label: "Notifications", icon: Bell, desc: "Deposits & alerts" },
  { label: "Payment Methods", icon: CreditCard, desc: "Manage sources" },
  { label: "Help & Support", icon: HelpCircle, desc: "24/7 assistance" },
];

export default function AccountView() {
  return (
    <div className="space-y-6">
      <section className="bg-surface rounded-2xl p-6 border border-line shadow-sm flex items-center gap-4">
        <div className="w-16 h-16 rounded-full brand-gradient flex items-center justify-center text-brand-contrast font-bold text-2xl">D</div>
        <div className="flex-1">
          <h2 className="text-xl font-bold text-ink">LAcazzet</h2>
          <p className="text-sm text-ink-muted">Premium Member · Verified</p>
        </div>
        <span className="text-xs font-semibold text-success bg-success/10 px-2.5 py-1 rounded-md flex items-center gap-1"><ShieldCheck size={12} /> AML OK</span>
      </section>

      <section className="bg-surface rounded-2xl border border-line shadow-sm overflow-hidden">
        <div className="divide-y divide-line">
          {rows.map((r) => { const Icon = r.icon; return (
            <button key={r.label} className="w-full flex items-center gap-3 p-4 hover:bg-surface-2 transition-colors text-left">
              <span className="w-10 h-10 rounded-xl bg-surface-2 text-brand flex items-center justify-center"><Icon size={18} /></span>
              <div className="flex-1"><p className="text-sm font-medium text-ink">{r.label}</p><p className="text-xs text-ink-muted">{r.desc}</p></div>
              <ChevronRight size={18} className="text-ink-muted" />
            </button>
          ); })}
        </div>
      </section>

      <section className="bg-surface rounded-2xl p-5 border border-line shadow-sm">
        <h3 className="text-sm font-semibold text-ink mb-2">Risk Disclosure</h3>
        <p className="text-xs text-ink-muted leading-relaxed">
          Trading and automated strategies involve substantial risk of loss and are not suitable for all investors. Capital is at risk. This platform is a prototype UI; no real funds are held or moved. Review full Terms, Privacy Policy, and Risk Disclosures before use.
        </p>
      </section>

      <button className="w-full flex items-center justify-center gap-2 bg-danger/10 text-danger font-semibold py-3.5 rounded-xl border border-danger/20 hover:bg-danger/15 transition-colors">
        <LogOut size={18} /> Log Out
      </button>
    </div>
  );
}
