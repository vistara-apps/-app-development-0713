import React, { useState, useEffect } from 'react'
import { TrendingUp, DollarSign, PieChart, Activity, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart as RechartsPieChart, Cell } from 'recharts'
import { useUser } from '../context/UserContext'
import { format, subDays } from 'date-fns'

export default function Dashboard() {
  const { portfolio, transactions, subscriptionTier } = useUser()
  const [performanceData, setPerformanceData] = useState([])

  // Calculate total portfolio value
  const totalValue = portfolio.reduce((sum, asset) => sum + asset.value, 0)
  const totalInvested = transactions.reduce((sum, tx) => sum + tx.roundedUpAmount, 0)
  const totalGain = totalValue - totalInvested
  const gainPercentage = totalInvested > 0 ? ((totalGain / totalInvested) * 100) : 0

  // Generate mock performance data
  useEffect(() => {
    const generatePerformanceData = () => {
      const data = []
      let baseValue = Math.max(totalInvested * 0.8, 50) // Start with some base value
      
      for (let i = 30; i >= 0; i--) {
        const date = subDays(new Date(), i)
        const randomChange = (Math.random() - 0.5) * baseValue * 0.1 // ±10% daily variation
        baseValue = Math.max(baseValue + randomChange, 0)
        
        data.push({
          date: format(date, 'MMM dd'),
          value: Math.round(baseValue * 100) / 100
        })
      }
      
      // Ensure the last value matches current total
      data[data.length - 1].value = totalValue
      
      return data
    }

    setPerformanceData(generatePerformanceData())
  }, [totalValue, totalInvested])

  // Recent transactions (last 5)
  const recentTransactions = transactions.slice(0, 5)

  // Portfolio chart colors
  const pieColors = ['#4F46E5', '#F59E0B', '#10B981', '#EF4444', '#8B5CF6']

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Header */}
      <div className="text-center sm:text-left">
        <h1 className="text-2xl sm:text-3xl font-semibold text-text mb-2">Welcome back!</h1>
        <p className="text-text/80">Here's how your crypto portfolio is performing</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-primary" />
            </div>
            <span className={`text-sm font-medium flex items-center space-x-1 ${
              gainPercentage >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {gainPercentage >= 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
              <span>{Math.abs(gainPercentage).toFixed(1)}%</span>
            </span>
          </div>
          <div>
            <p className="text-2xl font-bold text-text">${totalValue.toFixed(2)}</p>
            <p className="text-sm text-text/60">Total Portfolio Value</p>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-accent" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-text">${totalInvested.toFixed(2)}</p>
            <p className="text-sm text-text/60">Total Invested</p>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Activity className="w-5 h-5 text-green-600" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-text">{transactions.length}</p>
            <p className="text-sm text-text/60">Round-ups Completed</p>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <PieChart className="w-5 h-5 text-purple-600" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-text">{portfolio.length}</p>
            <p className="text-sm text-text/60">Assets Held</p>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Chart */}
        <div className="card">
          <h3 className="text-lg font-semibold text-text mb-6">Portfolio Performance</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis 
                  dataKey="date" 
                  stroke="#6B7280"
                  fontSize={12}
                  tick={{ fontSize: 12 }}
                />
                <YAxis 
                  stroke="#6B7280"
                  fontSize={12}
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) => `$${value}`}
                />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#4F46E5" 
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, stroke: '#4F46E5', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Portfolio Allocation */}
        <div className="card">
          <h3 className="text-lg font-semibold text-text mb-6">Portfolio Allocation</h3>
          {portfolio.length > 0 ? (
            <div className="flex flex-col lg:flex-row items-center space-y-4 lg:space-y-0 lg:space-x-6">
              <div className="w-48 h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPieChart>
                    <pie
                      data={portfolio}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      dataKey="allocation"
                    >
                      {portfolio.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                      ))}
                    </pie>
                  </RechartsPieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex-1 space-y-3 w-full lg:w-auto">
                {portfolio.map((asset, index) => (
                  <div key={asset.symbol} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: pieColors[index % pieColors.length] }}
                      />
                      <span className="text-sm font-medium text-text">{asset.name}</span>
                    </div>
                    <span className="text-sm text-text/60">{asset.allocation}%</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-8">
              <PieChart className="w-12 h-12 text-text/40 mx-auto mb-4" />
              <p className="text-text/60">No portfolio data available</p>
            </div>
          )}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <h3 className="text-lg font-semibold text-text mb-2 sm:mb-0">Recent Round-ups</h3>
          <span className="text-sm text-text/60">Last 5 transactions</span>
        </div>
        
        {recentTransactions.length > 0 ? (
          <div className="space-y-4">
            {recentTransactions.map((transaction) => (
              <div key={transaction.transactionId} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 bg-border/20 rounded-lg">
                <div className="flex items-center space-x-4 mb-2 sm:mb-0">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <DollarSign className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-text">{transaction.merchant}</p>
                    <p className="text-sm text-text/60">
                      ${transaction.originalAmount.toFixed(2)} → ${Math.ceil(transaction.originalAmount).toFixed(2)}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-text">+${transaction.roundedUpAmount.toFixed(2)}</p>
                  <p className="text-sm text-text/60">
                    {format(new Date(transaction.timestamp), 'MMM dd, HH:mm')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Activity className="w-12 h-12 text-text/40 mx-auto mb-4" />
            <p className="text-text/60">No recent transactions</p>
            <p className="text-sm text-text/40">Start making purchases to see your round-ups here</p>
          </div>
        )}
      </div>

      {/* Subscription Status */}
      {subscriptionTier === 'free' && (
        <div className="card bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="mb-4 sm:mb-0">
              <h3 className="text-lg font-semibold text-text mb-2">Upgrade to unlock more features</h3>
              <p className="text-text/80">Get unlimited round-ups, custom portfolios, and advanced analytics</p>
            </div>
            <button className="btn-primary whitespace-nowrap">
              Upgrade Now
            </button>
          </div>
        </div>
      )}
    </div>
  )
}