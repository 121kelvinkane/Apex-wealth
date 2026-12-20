"use client";
import React from "react";
import { ChevronRight, Shield, Bell, CreditCard, FileText, HelpCircle, LogOut, Crown, Wallet, KeyRound } from "lucide-react";

// EXPLICIT TYPE DEFINITION TO FIX TYPESCRIPT ERROR
interface MenuItem {
  label: string;
  icon: any;
  action?: string;
}

const sections: { title: string; items: MenuItem[] }[] = [
  { title: "Profile", items: [
    { label: "Personal Information", icon: Crown, action: "sheet:profile" },
    { label: "Notifications", icon: Bell, action: "sheet:notifications" },
  ]},
  { title: "Security", items: [
    { label: "Two-Factor Authentication", icon: Shield, action: "sheet:2fa" },
    { label: "Change Password", icon: KeyRound, action: "sheet:password" },
    { label: "Active Devices", icon: FileText, action: "sheet:devices" },
  ]},
  { title: "Wallet", items: [
    { label: "Withdrawal Account", icon: CreditCard, action: "sheet:withdrawal" },
    { label: "Payment Methods", icon: Wallet, action: "deposit" },
  ]},
  { title: "Support", items: [
    { label: "Help Center", icon: HelpCircle, action: "sheet:help" },
    { label: "Terms of Service", icon: FileText, action: "sheet:terms" },
    { label: "Risk Disclosures", icon: Shield, action: "sheet:terms" },
  ]},
];

export default function AccountScreen({ onAction }: { onAction: (a: string) => void }) {
  return (
    <>
      <section className="brand-gradient rounded-3xl p-5 relative overflow-hidden shadow-lg">
        <div className="absolute -right-6 -top-6 w-28 h-28 bg-white/10 rounded-full blur-2xl"/>
        <div className="relative z-10 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-white/20 border-2 border-white/40 flex items-center justify-center text-2xl font-bold text-white">D</div>
          <div>
            <h2 className="text-xl font-bold text-white">Daniel Okafor</h2>
            <p className="text-sm text-white/80">daniel.okafor@email.com</p>
            <div className="inline-flex items-center gap-1 mt-1.5 bg-white/20 px-2 py-0.5 rounded-full text-[10px] font-semibold text-white"><Crown size={11}/> Premium Member</div>
          </div>
        </div>
      </section>

      {sections.map((sec)=>(
        <section key={sec.title} className="bg-surface rounded-2xl border border-line shadow-sm overflow-hidden">
          <p className="text-xs font-semibold text-ink-muted uppercase tracking-wide px-4 pt-4 pb-2">{sec.title}</p>
          <div className="divide-y divide-line">
            {sec.items.map((it)=>{ 
              const Icon = it.icon; 
              const handleClick = () => onAction(it.action || "sheet:account");
              return (
                <button key={it.label} onClick={handleClick} className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-surface-2 transition-colors text-left">
                  <span className="w-9 h-9 rounded-lg bg-surface-2 flex items-center justify-center text-brand"><Icon size={18}/></span>
                  <span className="flex-1 text-sm font-medium text-ink">{it.label}</span>
                  <ChevronRight size={18} className="text-ink-muted"/>
                </button>
              );
            })}
          </div>
        </section>
      ))}

      <button onClick={()=>onAction("sheet:logout")} className="w-full bg-surface border border-line text-danger font-semibold py-3.5 rounded-2xl shadow-sm flex items-center justify-center gap-2 hover:bg-red-50 transition-colors">
        <LogOut size={18}/> Log Out
      </button>
    </>
  );
}