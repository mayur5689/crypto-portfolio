import { ReactNode } from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: ReactNode;
}

export interface Metric {
  label: string;
  value: string;
  suffix?: string;
}

export interface CryptoAsset {
  name: string;
  symbol: string;
  price: string;
  change: number;
}
