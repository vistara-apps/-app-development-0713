import React from 'react';
import { PieChart, TrendingUp, DollarSign, BarChart3 } from 'lucide-react';
import { Card } from './ui/Card';
import { useAppContext } from '../context/AppContext';
import { PieChart as RechartsPieChart, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';

export const Portfolio: React.FC = () => {
  const { state } = useAppContext();

  // Calculate holdings from transactions
  const calculateHoldings = () => {
    const holdings: Record<string, number> = {};
    
    state.transactions.forEach(transaction => {
      Object.entries(transaction.cryptoInvested).forEach(([symbol, amount]) => {
        holdings[symbol] = (holdings[symbol] || 0) + amount;
      });
    });
    
    return holdings;
  };

  const holdings = calculateHoldings();

  // Prepare data for charts
  const pieData = state.cryptoAssets.map(asset => {
    const holding = holdings[asset.symbol] || 0;
    const value = holding * asset.price;
    return {
      name: asset.symbol,
      value: value,
      amount: holding,
      percentage: state.portfolioValue > 0 ? (value / state.portfolioValue * 100) : 0,
    };
  }).filter(item => item.value > 0);

  const barData = state.cryptoAssets.map(asset => ({
    name: asset.symbol,
    holding: holdings[asset.symbol] || 0,
    value: (holdings[asset.symbol] || 0) * asset.price,
    price: asset.price,
  }));

  const COLORS = ['#4F46E5', '#06B6D4', '#F59E0B', '#EF4444'];

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-display">Portfolio</h1>
        <p className="text-caption text-text/70 mt-1">
          Track your crypto investments and allocation
        </p>
      </div>

      {/* Portfolio Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        <Card className="p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-caption text-text/70">Total Value</p>
              <p className="text-headline mt-1">${state.portfolioValue.toFixed(2)}</p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-primary" />
            </div>
          </div>
        </Card>

        <Card className="p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-caption text-text/70">Total Invested</p>
              <p className="text-headline mt-1">${state.totalRoundUps.toFixed(2)}</p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
          </div>
        </Card>

        <Card className="p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-caption text-text/70">Gain/Loss</p>
              <p className="text-headline mt-1 text-green-500">
                +${Math.max(0, state.portfolioValue - state.totalRoundUps).toFixed(2)}
              </p>
            </div>
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-primary" />
            </div>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Allocation Pie Chart */}
        <Card className="p-4 sm:p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <PieChart className="w-5 h-5 mr-2" />
            Asset Allocation
          </h2>
          
          {pieData.length > 0 ? (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percentage }) => `${name} ${percentage.toFixed(1)}%`}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => [`$${value.toFixed(2)}`, 'Value']} />
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center">
              <div className="text-center">
                <PieChart className="w-12 h-12 text-text/30 mx-auto mb-3" />
                <p className="text-caption text-text/70">No investments yet</p>
              </div>
            </div>
          )}
        </Card>

        {/* Holdings Bar Chart */}
        <Card className="p-4 sm:p-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <BarChart3 className="w-5 h-5 mr-2" />
            Holdings Value
          </h2>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value: number) => [`$${value.toFixed(2)}`, 'Value']} />
                <Bar dataKey="value" fill="#4F46E5" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Detailed Holdings */}
      <Card className="p-4 sm:p-6">
        <h2 className="text-xl font-semibold mb-4">Detailed Holdings</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-2">Asset</th>
                <th className="text-right py-3 px-2">Amount</th>
                <th className="text-right py-3 px-2">Price</th>
                <th className="text-right py-3 px-2">Value</th>
                <th className="text-right py-3 px-2">Allocation</th>
              </tr>
            </thead>
            <tbody>
              {state.cryptoAssets.map((asset) => {
                const holding = holdings[asset.symbol] || 0;
                const value = holding * asset.price;
                const allocation = state.portfolioValue > 0 ? (value / state.portfolioValue * 100) : 0;
                
                return (
                  <tr key={asset.assetId} className="border-b border-border/50">
                    <td className="py-3 px-2">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                          <span className="text-xs font-semibold">{asset.symbol}</span>
                        </div>
                        <span className="font-medium">{asset.name}</span>
                      </div>
                    </td>
                    <td className="text-right py-3 px-2">
                      {holding.toFixed(6)}
                    </td>
                    <td className="text-right py-3 px-2">
                      ${asset.price.toLocaleString()}
                    </td>
                    <td className="text-right py-3 px-2">
                      ${value.toFixed(2)}
                    </td>
                    <td className="text-right py-3 px-2">
                      {allocation.toFixed(1)}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};