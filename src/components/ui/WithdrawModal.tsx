"use client";
import React, { useState } from "react";
import { X, AlertTriangle, CheckCircle2 } from "lucide-react";
import { apiFetch, formatFCFA } from "@/lib/api";
import { useApp } from "@/lib/context";

export default function WithdrawModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const { balance, refresh, user } = useApp();

  if (!isOpen) return null;

  const handleSubmit = async () => {
    setError("");
    setLoading(true);
    
    try {
      const amt = Math.floor(parseFloat(amount) * 1);
      if (amt <= 0) throw new Error("Enter a valid amount");
      if (BigInt(amt) > BigInt(balance)) throw new Error("Insufficient funds");
      
      console.log("[WITHDRAW] Submitting withdrawal request:", amt);
      
      await apiFetch("/api/withdrawals", { 
        method: "POST", 
        body: JSON.stringify({ amountMinor: amt }) 
      });
      
      console.log("[WITHDRAW] Success, refreshing balance...");
      await refresh();
      setSuccess(true);
    } catch (e: any) {
      console.error("[WITHDRAW] Error:", e);
      setError(e.message || "Withdrawal failed");
    } finally {
      setLoading(false);
    }
  };

  const numericAmount = parseFloat(amount) || 0;
  const isOverBalance = numericAmount > parseInt(balance);

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/60 backdrop-blur-sm p-0 md:p-4">
      <div className="bg-surface w-full md:max-w-md rounded-t-3xl md:rounded-2xl shadow-2xl overflow-hidden max-h-[85vh] flex flex-col">
        <div className="p-6 border-b border-line flex justify-between items-center">
          <h2 className="text-lg font-semibold text-ink">Withdraw Funds</h2>
          <button onClick={onClose} className="p-1.5 hover:bg-surface-2 rounded-full">
            <X size={20} className="text-ink-muted"/>
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          {success ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={32} className="text-success"/>
              </div>
              <h3 className="text-xl font-semibold text-ink mb-2">Withdrawal Requested</h3>
              <p className="text-sm text-ink-muted">Your request is pending admin approval. Funds are reserved.</p>
            </div>
          ) : (
            <>
              <label className="block text-sm font-medium text-ink mb-2">Amount (XOF)</label>
              <div className="relative mb-4">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted text-xl font-semibold">FCFA</span>
                <input 
                  type="number" 
                  value={amount} 
                  onChange={e => setAmount(e.target.value)} 
                  placeholder="0"
                  className="w-full pl-16 pr-4 py-4 text-2xl font-semibold border border-line rounded-xl focus:ring-2 focus:ring-brand focus:border-transparent outline-none bg-surface-2" 
                />
              </div>
              
              {isOverBalance && (
                <div className="mb-4 text-xs text-danger bg-red-50 p-3 rounded-lg border border-red-100">
                  Exceeds available balance ({formatFCFA(balance)})
                </div>
              )}
              
              {error && (
                <div className="mb-4 text-xs text-danger bg-red-50 p-3 rounded-lg border border-red-100">
                  {error}
                </div>
              )}
              
              <div className="text-sm text-ink-muted bg-surface-2 p-3 rounded-lg">
                <p>Available: <span className="font-semibold text-ink">{formatFCFA(balance)}</span></p>
                <p className="mt-1 text-xs">Withdrawals require admin approval (1-2 business days).</p>
              </div>
            </>
          )}
        </div>

        {!success && (
          <div className="p-6 border-t border-line">
            <button 
              onClick={handleSubmit} 
              disabled={loading || numericAmount <= 0 || isOverBalance}
              className="w-full bg-brand hover:bg-brand-hover text-brand-contrast py-3.5 rounded-xl font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? "Processing..." : "Request Withdrawal"}
            </button>
          </div>
        )}
        
        {success && (
          <div className="p-6 border-t border-line">
            <button 
              onClick={onClose} 
              className="w-full bg-surface-2 hover:bg-line text-ink py-3.5 rounded-xl font-medium transition-colors"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}