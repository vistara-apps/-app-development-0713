export interface User {
  userId: string;
  email: string;
  linkedAccounts: string[];
  portfolioAllocation: Record<string, number>;
  subscriptionTier: 'free' | 'plus' | 'premium';
  createdAt: Date;
}

export interface AccountLink {
  linkId: string;
  userId: string;
  plaidItemId: string;
  institutionName: string;
  status: 'active' | 'inactive' | 'error';
}

export interface Transaction {
  transactionId: string;
  userId: string;
  originalAmount: number;
  roundedUpAmount: number;
  cryptoInvested: Record<string, number>;
  timestamp: Date;
  assetType: string;
  description: string;
}

export interface CryptoAsset {
  assetId: string;
  name: string;
  symbol: string;
  price: number;
  change: number;
}

export interface Portfolio {
  portfolioId: string;
  userId: string;
  assetAllocations: Record<string, number>;
  createdAt: Date;
  updatedAt: Date;
  totalValue: number;
  holdings: Record<string, number>;
}