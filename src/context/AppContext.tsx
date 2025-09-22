import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { User, Transaction, Portfolio, CryptoAsset } from '../types';

interface AppState {
  user: User | null;
  transactions: Transaction[];
  portfolio: Portfolio | null;
  cryptoAssets: CryptoAsset[];
  totalRoundUps: number;
  portfolioValue: number;
  subscriptionTier: 'free' | 'plus' | 'premium';
}

type AppAction = 
  | { type: 'SET_USER'; payload: User }
  | { type: 'ADD_TRANSACTION'; payload: Transaction }
  | { type: 'SET_PORTFOLIO'; payload: Portfolio }
  | { type: 'UPDATE_PORTFOLIO_VALUE'; payload: number }
  | { type: 'SET_SUBSCRIPTION_TIER'; payload: 'free' | 'plus' | 'premium' }
  | { type: 'RESET_STATE' };

const initialState: AppState = {
  user: null,
  transactions: [],
  portfolio: null,
  cryptoAssets: [
    { assetId: '1', name: 'Bitcoin', symbol: 'BTC', price: 45000, change: 2.5 },
    { assetId: '2', name: 'Ethereum', symbol: 'ETH', price: 3200, change: 1.8 },
    { assetId: '3', name: 'Solana', symbol: 'SOL', price: 95, change: -0.5 },
    { assetId: '4', name: 'Cardano', symbol: 'ADA', price: 0.45, change: 3.2 },
  ],
  totalRoundUps: 0,
  portfolioValue: 0,
  subscriptionTier: 'free',
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'ADD_TRANSACTION':
      const newTotal = state.totalRoundUps + action.payload.roundedUpAmount;
      return { 
        ...state, 
        transactions: [...state.transactions, action.payload],
        totalRoundUps: newTotal,
      };
    case 'SET_PORTFOLIO':
      return { ...state, portfolio: action.payload };
    case 'UPDATE_PORTFOLIO_VALUE':
      return { ...state, portfolioValue: action.payload };
    case 'SET_SUBSCRIPTION_TIER':
      return { ...state, subscriptionTier: action.payload };
    case 'RESET_STATE':
      return initialState;
    default:
      return state;
  }
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};