"use client";
import React, { useState } from "react";
import { Home, Boxes, Users, User, Activity, Gift, FileText, MessageSquare, CheckSquare, CreditCard, HelpCircle, Shield, LogOut, Share2 } from "lucide-react";
import Header from "@/components/layout/Header";
import SheetModal from "@/components/ui/SheetModal";
import DepositModal from "@/components/ui/DepositModal";
import HomeScreen from "@/components/screens/HomeScreen";
import ProductsScreen from "@/components/screens/ProductsScreen";
import TeamScreen from "@/components/screens/TeamScreen";
import MyTeamScreen from "@/components/screens/MyTeamScreen";
import AccountScreen from "@/components/screens/AccountScreen";

type Nav = "home" | "products" | "team" | "myteam" | "account";
const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "products", label: "Products", icon: Boxes },
  { id: "team", center: true, icon: Users },
  { id: "myteam", label: "My Team", icon: Users },
  { id: "account", label: "Account", icon: User },
] as const;

const sheetData: any = {
  activity: { title: "Activity", rows: [
    { icon: CheckSquare, primary: "Robot activated", secondary: "Today, 08:24 AM", right: "+FCFA 0.00", color: "text-success" },
    { icon: CreditCard, primary: "Deposit successful", secondary: "Yesterday, 06:12 PM", right: "+FCFA 5,000", color: "text-success" },
    { icon: Gift, primary: "Referral reward", secondary: "2 days ago", right: "+FCFA 1,200", color: "text-success" },
  ]},
  rewards: { title: "Rewards", rows: [
    { icon: Gift, primary: "Daily login bonus", secondary: "Claimable", right: "FCFA 250", color: "text-brand" },
    { icon: Share2, primary: "Invite 3 friends", secondary: "1/3 completed", right: "FCFA 3,000", color: "text-brand" },
  ]},
  transactions: { title: "Transactions", rows: [
    { icon: CreditCard, primary: "Deposit", secondary: "Dec 18, 2026", right: "+FCFA 5,000", color: "text-success" },
    { icon: Boxes, primary: "Bot subscription", secondary: "Dec 17, 2026", right: "-FCFA 1,000", color: "text-danger" },
    { icon: Gift, primary: "Referral payout", secondary: "Dec 15, 2026", right: "+FCFA 1,200", color: "text-success" },
  ]},
  messages: { title: "Messages", rows: [
    { icon: MessageSquare, primary: "Welcome to Gridbot Premium", secondary: "Support • 3 unread", right: "New", color: "text-brand" },
    { icon: Shield, primary: "Security update", secondary: "System • read", right: "✓", color: "text-ink-muted" },
  ]},
  tasks: { title: "Services & Tasks", rows: [
    { icon: CheckSquare, primary: "Verify email", secondary: "Completed", right: "+FCFA 500", color: "text-success" },
    { icon: Users, primary: "Complete KYC", secondary: "Pending", right: "+FCFA 2,000", color: "text-brand" },
    { icon: Share2, primary: "First referral", secondary: "In progress", right: "+FCFA 1,000", color: "text-brand" },
  ]},
  withdrawal: { title: "Withdrawal Account", rows: [
    { icon: CreditCard, primary: "Mobile Money", secondary: "Orange •••• 8842", right: "Default", color: "text-success" },
    { icon: Boxes, primary: "Bank Transfer", secondary: "Not linked", right: "Add", color: "text-brand" },
  ]},
  allservices: { title: "All Services", rows: [
    { icon: Boxes, primary: "Products", secondary: "Browse bots", right: "→", color: "text-brand" },
    { icon: Users, primary: "My Team", secondary: "Referrals", right: "→", color: "text-brand" },
    { icon: Activity, primary: "Activity", secondary: "Recent", right: "→", color: "text-brand" },
    { icon: FileText, primary: "Transactions", secondary: "Ledger", right: "→", color: "text-brand" },
  ]},
  help: { title: "Help Center", rows: [
    { icon: HelpCircle, primary: "FAQ", secondary: "Common questions", right: "→", color: "text-brand" },
    { icon: MessageSquare, primary: "Contact support", secondary: "24/7 live chat", right: "→", color: "text-brand" },
  ]},
  terms: { title: "Legal", rows: [
    { icon: FileText, primary: "Terms of Service", secondary: "v2.4 • Jan 2026", right: "→", color: "text-brand" },
    { icon: Shield, primary: "Risk Disclosures", secondary: "Capital at risk", right: "→", color: "text-brand" },
  ]},
  share: { title: "Share Gridbot", rows: [
    { icon: Share2, primary: "WhatsApp", secondary: "Send invite", right: "→", color: "text-success" },
    { icon: MessageSquare, primary: "Telegram", secondary: "Send invite", right: "→", color: "text-brand" },
  ]},
  account: { title: "Profile", rows: [
    { icon: User, primary: "Lacazet", secondary: "Premium Member", right: "Edit", color: "text-brand" },
  ]},
  logout: { title: "Log Out", rows: [
    { icon: LogOut, primary: "End this session?", secondary: "You'll need to sign in again", right: "Confirm", color: "text-danger" },
  ]},
};

export default function App() {
  const [activeNav, setActiveNav] = useState<Nav>("home");
  const [isDepositOpen, setIsDepositOpen] = useState(false);
  const [sheetKey, setSheetKey] = useState<string | null>(null);

  const onAction = (a: string) => {
    if (a === "deposit") return setIsDepositOpen(true);
    if (a.startsWith("nav:")) return setActiveNav(a.slice(4) as Nav);
    if (a.startsWith("sheet:")) return setSheetKey(a.slice(6));
  };
  const sheet = sheetKey ? sheetData[sheetKey] : null;

  return (
    <div className="min-h-screen bg-bg pb-28">
      <Header />
      <main key={activeNav} className="max-w-md mx-auto px-4 space-y-4 pt-4 screen-enter">
        {activeNav === "home" && <HomeScreen onAction={onAction} />}
        {activeNav === "products" && <ProductsScreen onAction={onAction} />}
        {activeNav === "team" && <TeamScreen onAction={onAction} />}
        {activeNav === "myteam" && <MyTeamScreen onAction={onAction} />}
        {activeNav === "account" && <AccountScreen onAction={onAction} />}
      </main>

      {/* Floating bottom nav — now a real router */}
      <nav className="fixed bottom-4 inset-x-0 z-40 px-4">
        <div className="max-w-md mx-auto bg-surface border border-line rounded-full shadow-xl px-3 py-2">
          <div className="grid grid-cols-5 items-center">
            {navItems.map((n: any) => {
              const Icon = n.icon;
              const isActive = activeNav === n.id;
              if (n.center) return (
                <button key={n.id} onClick={()=>setActiveNav(n.id)} className="flex justify-center" aria-label="Team">
                  <span className={`w-14 h-14 bg-violet text-white rounded-full flex items-center justify-center shadow-lg -mt-7 transition-transform ${isActive ? "scale-110 ring-4 ring-violet/20" : "hover:scale-105 active:scale-95"}`}>
                    <Icon size={24}/>
                  </span>
                </button>
              );
              return (
                <button key={n.id} onClick={()=>setActiveNav(n.id)} className="flex justify-center">
                  <span className={`flex flex-col items-center gap-0.5 rounded-full px-4 py-2 transition-all ${isActive ? "bg-brand text-brand-contrast shadow-sm" : "text-ink hover:text-brand"}`}>
                    <Icon size={20}/>
                    <span className="text-[11px] font-semibold">{n.label}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      <SheetModal open={!!sheet} title={sheet?.title || ""} onClose={()=>setSheetKey(null)}>
        {sheet && (
          <div className="space-y-1">
            {sheet.rows.map((r: any, i: number) => { const Icon=r.icon; return (
              <div key={i} className="flex items-center gap-3 py-3 border-b border-line last:border-0">
                <span className="w-10 h-10 rounded-xl bg-surface-2 flex items-center justify-center text-brand"><Icon size={18}/></span>
                <div className="flex-1 min-w-0"><p className="text-sm font-medium text-ink truncate">{r.primary}</p><p className="text-xs text-ink-muted">{r.secondary}</p></div>
                <span className={`text-sm font-semibold ${r.color}`}>{r.right}</span>
              </div>
            );})}
          </div>
        )}
      </SheetModal>

      <DepositModal isOpen={isDepositOpen} onClose={()=>setIsDepositOpen(false)} />
    </div>
  );
}
