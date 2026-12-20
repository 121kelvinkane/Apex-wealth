// src/types/financial.ts

export interface ChartDataPoint {
  time: string;
  value: number;
}

export interface AssetAllocation {
  asset: string;
  percent: number;
  colorClass: string; // Tailwind color class for the bar
}

export type DepositStep = 'amount' | 'method' | 'confirm' | 'success';

export interface PaymentMethod {
  id: string;
  name: string;
  description: string;
  fee: string;
  icon: string; // We will map this to Lucide icons in the component
}