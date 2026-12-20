"use client";
import React, { useState } from "react";
import { X, CreditCard, Building2, Bitcoin, CheckCircle2, Lock, ShieldCheck, AlertTriangle } from "lucide-react";

const quickAmounts = [100, 500, 1000, 5000];
const paymentMethods = [
  { id: "bank", name: "Bank Transfer (ACH)", desc: "1-3 Business Days", icon: Building2, fee: "Free" },
  { id: "card", name: "Debit / Credit Card", desc: "Instant", icon: CreditCard, fee: "1.5% Fee" },
  { id: "crypto", name: "Crypto Wallet", desc: "Network Dependent", icon: Bitcoin, fee: "Network Fee" },
];

export default function DepositModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [step, setStep] = useState<"amount" | "method" | "confirm" | "success">("amount");
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("bank");
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = e.target.value.replace(/[^0-9.]/g, "");
    const parts = cleaned.split(".");
    if (parts.length > 2 || (parts[1] && parts[1].length > 2)) return;
    setAmount(cleaned);
  };

  const handleNext = () => {
    if (step === "amount" && parseFloat(amount) > 0) setStep("method");
    else if (step === "method") setStep("confirm");
    else if (step === "confirm") { setIsProcessing(true); setTimeout(() => { setIsProcessing(false); setStep("success"); }, 2000); }
  };

  const selectedMethod = paymentMethods.find(m => m.id === method);
  const numericAmount = parseFloat(amount) || 0;
  const isOverLimit = numericAmount > 1000000;

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/60 backdrop-blur-sm p-0 md:p-4">
      <div className="bg-surface w-full md:max-w-md rounded-t-3xl md:rounded-2xl shadow-2xl overflow-hidden max-h-[85vh] flex flex-col">
        <div className="w-full flex justify-center pt-3 pb-1 md:hidden"><div className="w-12 h-1.5 bg-line rounded-full" /></div>
        <div className="p-6 border-b border-line flex justify-between items-center">
          <h2 className="text-lg font-semibold text-ink">{step === "success" ? "Deposit Initiated" : "Top Up Wallet"}</h2>
          <button onClick={onClose} className="p-1.5 hover:bg-surface-2 rounded-full" aria-label="Close"><X size={20} className="text-ink-muted" /></button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          {step === "amount" && (
            <div>
              <label className="block text-sm font-medium text-ink mb-2">Enter Amount</label>
              <div className="relative mb-4">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted text-xl font-semibold">FCFA</span>
                <input type="text" inputMode="decimal" value={amount} onChange={handleAmountChange} placeholder="0.00"
                  className="w-full pl-14 pr-4 py-4 text-2xl font-semibold border border-line rounded-xl focus:ring-2 focus:ring-brand focus:border-transparent outline-none bg-surface-2" aria-label="Deposit amount" />
              </div>
              {numericAmount > 10000 && !isOverLimit && (
                <div className="mb-4 flex items-start gap-2 text-xs text-amber-600 bg-amber-50 p-3 rounded-lg border border-amber-200">
                  <AlertTriangle size={14} className="mt-0.5" /><span>Deposits over FCFA 10,000 are subject to AML verification.</span>
                </div>
              )}
              {isOverLimit && (
                <div className="mb-4 flex items-start gap-2 text-xs text-danger bg-red-50 p-3 rounded-lg border border-red-200">
                  <AlertTriangle size={14} className="mt-0.5" /><span>Daily limit exceeded. Contact support for wire instructions.</span>
                </div>
              )}
              <div className="grid grid-cols-4 gap-3 mb-6">
                {quickAmounts.map(v => (<button key={v} onClick={() => setAmount(String(v))} className="py-2.5 text-sm font-medium bg-surface-2 hover:bg-line text-ink rounded-lg border border-line">{v.toLocaleString()}</button>))}
              </div>
              <div className="flex items-center justify-center gap-2 text-xs text-ink-muted bg-surface-2 p-3 rounded-lg"><ShieldCheck size={14} className="text-success" /><span>256-bit SSL Encrypted | Bank-grade Security</span></div>
            </div>
          )}

          {step === "method" && (
            <div className="space-y-3">
              <p className="text-sm text-ink-muted mb-4">Funding source for <span className="font-semibold text-ink">FCFA {numericAmount.toLocaleString()}</span></p>
              {paymentMethods.map(m => { const Icon = m.icon; return (
                <button key={m.id} onClick={() => setMethod(m.id)} className={`w-full flex items-center p-4 rounded-xl border transition-all text-left ${method === m.id ? "border-brand bg-brand/5 ring-1 ring-brand" : "border-line hover:bg-surface-2"}`}>
                  <div className={`p-2.5 rounded-lg ${method === m.id ? "bg-brand text-brand-contrast" : "bg-surface-2 text-ink"}`}><Icon size={20} /></div>
                  <div className="ml-4 flex-1"><p className="font-medium text-ink text-sm">{m.name}</p><p className="text-xs text-ink-muted mt-0.5">{m.desc}</p></div>
                  <span className="text-xs font-medium text-ink-muted bg-surface-2 px-2 py-1 rounded">{m.fee}</span>
                </button>
              ); })}
            </div>
          )}

          {step === "confirm" && (
            <div>
              <p className="text-sm text-ink-muted mb-6">Review before confirming.</p>
              <div className="bg-surface-2 p-5 rounded-xl space-y-4 mb-6 border border-line">
                <div className="flex justify-between text-sm"><span className="text-ink-muted">Amount</span><span className="font-semibold text-ink">FCFA {numericAmount.toLocaleString()}</span></div>
                <div className="flex justify-between text-sm"><span className="text-ink-muted">Method</span><span className="font-medium text-ink">{selectedMethod?.name}</span></div>
                <div className="flex justify-between text-sm"><span className="text-ink-muted">Fee</span><span className="font-medium text-ink">{selectedMethod?.fee}</span></div>
                <hr className="border-line" />
                <div className="flex justify-between text-base"><span className="font-semibold text-ink">Total</span><span className="font-bold text-brand">FCFA {numericAmount.toLocaleString()}</span></div>
              </div>
              <p className="text-xs text-ink-muted text-center">By confirming you agree to our <a href="#" className="underline">Terms</a> and <a href="#" className="underline">Risk Disclosures</a>.</p>
            </div>
          )}

          {step === "success" && (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4"><CheckCircle2 size={32} className="text-success" /></div>
              <h3 className="text-xl font-semibold text-ink mb-2">Funds Initiated</h3>
              <p className="text-sm text-ink-muted">Your deposit of FCFA {numericAmount.toLocaleString()} is processing securely.</p>
            </div>
          )}
        </div>

        {step !== "success" ? (
          <div className="p-6 border-t border-line">
            <button onClick={handleNext} disabled={isProcessing || numericAmount <= 0 || isOverLimit}
              className="w-full brand-gradient text-brand-contrast py-3.5 rounded-xl font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
              {isProcessing ? <div className="w-5 h-5 border-2 border-brand-contrast border-t-transparent rounded-full animate-spin" /> : (<><Lock size={16} /><span>{step === "confirm" ? "Confirm Secure Deposit" : "Continue"}</span></>)}
            </button>
            {step !== "amount" && <button onClick={() => setStep(step === "confirm" ? "method" : "amount")} className="w-full mt-3 text-sm font-medium text-ink-muted hover:text-ink py-2">Go Back</button>}
          </div>
        ) : (
          <div className="p-6 border-t border-line"><button onClick={onClose} className="w-full bg-surface-2 hover:bg-line text-ink py-3.5 rounded-xl font-medium">Return to Dashboard</button></div>
        )}
      </div>
    </div>
  );
}
