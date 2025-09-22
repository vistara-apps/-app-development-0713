import React, { useState, useEffect } from 'react';
import { TrendingUp, DollarSign, PieChart, Clock, ArrowUp, ArrowDown } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { useAppContext } from '../context/AppContext';
import { SubscriptionModal } from './SubscriptionModal';
import { Transaction } from '../types';

export const Dashboard: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [recentTransactions, setRecentTransactions] = useState<Transaction[]>([]);

  // Simulate transaction generation
  useEffect(() => {
    const generateTransaction = () => {
      const merchants = [
        'Starbucks Coffee',
        'Amazon Purchase',
        'Gas Station',
        'Grocery Store',
        'Fast Food',
        'Online Shopping',
        'Uber Ride',
        'Restaurant',
      ];
      
      const originalAmount = Math.random() * 50 + 5;
      const roundedUpAmount = Math.ceil(originalAmount) - originalAmount;
      
      if (roundedUpAmount > 0.01) {
        const transaction: Transaction = {
          transactionId: Math.random().toString(36).substr(2, 9),
          userId: state.user?.userId || '',
          originalAmount,
          roundedUpAmount,
          cryptoInvested: {
            BTC: roundedUpAmount * 0.4,
            ETH: roundedUpAmount * 0.3,
            SOL: roundedUpAmount * 0.2,
            ADA: roundedUpAmount * 0.1,
          },
          timestamp: new Date(),
          assetType: 'round-up',
          description: merchants[Math.floor(Math.random() * merchants.length)],
        };
        
        dispatch({ type: 'ADD_TRANSACTION', payload: transaction });
      }
    };

    // Generate initial transactions
    if (state.transactions.length === 0) {
      for (let i = 0; i < 5; i++) {
        setTimeout(() => generateTransaction(), i * 1000);
      }
    }

    // Continue generating transactions
    const interval = setInterval(generateTransaction, 10000);
    return () => clearInterval(interval);
  }, [dispatch, state.transactions.length, state.user?.userId]);

  // Update recent transactions
  useEffect(() => {
    const recent = state.transactions
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, 5);
    setRecentTransactions(recent);
  }, [state.transactions]);

  // Calculate portfolio value
  useEffect(() => {
    const calculatePortfolioValue = () => {
      let totalValue = 0;
      state.transactions.forEach(transaction => {
        Object.entries(transaction.cryptoInvested).forEach(([symbol, amount]) => {
          const asset = state.cryptoAssets.find(a => a.symbol === symbol);
          if (asset) {
            totalValue += amount * asset.price;
          }
        });
      });
      dispatch({ type: 'UPDATE_PORTFOLIO_VALUE', payload: totalValue });
    };

    calculatePortfolioValue();
  }, [state.transactions, state.cryptoAssets, dispatch]);

  const stats = [
    {
      label: 'Total Round-Ups',
      value: `$${state.totalRoundUps.toFixed(2)}`,
      icon: DollarSign,
      change: '+$2.50 this week',
      positive: true,
    },
    {
      label: 'Portfolio Value',
      value: `$${state.portfolioValue.toFixed(2)}`,
      icon: TrendingUp,
      change: '+5.2% this month',
      positive: true,
    },
    {
      label: 'Active Round-Ups',
      value: state.transactions.length.toString(),
      icon: Clock,
      change: 'Auto-investing enabled',
      positive: true,
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-display">Dashboard</h1>
          <p className="text-caption text-text/70 mt-1">
            Track your automated crypto investments
          </p>
        </div>
        
        {state.subscriptionTier === 'free' && (
          <Button 
            onClick={() => setShowSubscriptionModal(true)}
            variant="primary"
            className="bg-accent hover:bg-accent/90 text-white"
          >
            Upgrade to Plus
          </Button>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        {stats.map((stat) => (
          <Card key={stat.label} className="p-4 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-caption text-text/70">{stat.label}</p>
                <p className="text-headline mt-1">{stat.value}</p>
                <div className="flex items-center mt-2">
                  {stat.positive ? (
                    <ArrowUp className="w-4 h-4 text-green-500 mr-1" />
                  ) : (
                    <ArrowDown className="w-4 h-4 text-red-500 mr-1" />
                  )}
                  <span className={`text-caption ${stat.positive ? 'text-green-500' : 'text-red-500'}`}>
                    {stat.change}
                  </span>
                </div>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Portfolio Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Crypto Assets */}
        <Card className="p-4 sm:p-6">
          <h2 className="text-xl font-semibold mb-4">Your Crypto Assets</h2>
          <div className="space-y-4">
            {state.cryptoAssets.map((asset) => (
              <div key={asset.assetId} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-sm font-semibold">{asset.symbol}</span>
                  </div>
                  <div>
                    <p className="font-medium">{asset.name}</p>
                    <p className="text-caption text-text/70">${asset.price.toLocaleString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center">
                    {asset.change >= 0 ? (
                      <ArrowUp className="w-4 h-4 text-green-500 mr-1" />
                    ) : (
                      <ArrowDown className="w-4 h-4 text-red-500 mr-1" />
                    )}
                    <span className={`text-sm ${asset.change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                      {asset.change >= 0 ? '+' : ''}{asset.change}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Transactions */}
        <Card className="p-4 sm:p-6">
          <h2 className="text-xl font-semibold mb-4">Recent Round-Ups</h2>
          <div className="space-y-4">
            {recentTransactions.length === 0 ? (
              <div className="text-center py-8">
                <Clock className="w-12 h-12 text-text/30 mx-auto mb-3" />
                <p className="text-caption text-text/70">No transactions yet</p>
                <p className="text-caption text-text/50">Make a purchase to see round-ups here</p>
              </div>
            ) : (
              recentTransactions.map((transaction) => (
                <div key={transaction.transactionId} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{transaction.description}</p>
                    <p className="text-caption text-text/70">
                      {new Date(transaction.timestamp).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-primary">
                      +${transaction.roundedUpAmount.toFixed(2)}
                    </p>
                    <p className="text-caption text-text/70">Round-up</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>

      {/* Subscription Modal */}
      {showSubscriptionModal && (
        <SubscriptionModal 
          onClose={() => setShowSubscriptionModal(false)}
          currentTier={state.subscriptionTier}
        />
      )}
    </div>
  );
};