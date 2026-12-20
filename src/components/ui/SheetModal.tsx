"use client";
import React from "react";
import { X } from "lucide-react";
export default function SheetModal({ open, title, onClose, children }: any) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/60 backdrop-blur-sm p-0 md:p-4" onClick={onClose}>
      <div onClick={(e)=>e.stopPropagation()} className="bg-surface w-full md:max-w-md rounded-t-3xl md:rounded-2xl shadow-2xl overflow-hidden max-h-[80vh] flex flex-col">
        <div className="w-full flex justify-center pt-3 pb-1 md:hidden"><div className="w-12 h-1.5 bg-line rounded-full"/></div>
        <div className="p-5 border-b border-line flex items-center justify-between">
          <h2 className="text-base font-bold text-ink">{title}</h2>
          <button onClick={onClose} className="p-1.5 hover:bg-surface-2 rounded-full" aria-label="Close"><X size={20} className="text-ink-muted"/></button>
        </div>
        <div className="p-5 overflow-y-auto flex-1">{children}</div>
      </div>
    </div>
  );
}
