import React, { useState } from 'react'
import { Calendar, Filter, Download, DollarSign, TrendingUp, Search } from 'lucide-react'
import { useUser } from '../context/UserContext'
import { format, parseISO, startOfMonth, endOfMonth, isWithinInterval } from 'date-fns'

export default function Transactions() {
  const { transactions, subscriptionTier } = useUser()
  const [filterPeriod, setFilterPeriod] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('date')

  // Filter transactions based on period and search term
  const filteredTransactions = transactions.filter(transaction => {
    // Date filter
    const transactionDate = parseISO(transaction.timestamp)
    const now = new Date()
    
    let dateMatch = true
    if (filterPeriod === 'thisMonth') {
      dateMatch = isWithinInterval(transactionDate, {
        start: startOfMonth(now),
        end: endOfMonth(now)
      })
    } else if (filterPeriod === 'lastMonth') {
      const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1)
      dateMatch = isWithinInterval(transactionDate, {
        start: startOfMonth(lastMonth),
        end: endOfMonth(lastMonth)
      })
    } else if (filterPeriod === 'last30') {
      const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
      dateMatch = transactionDate >= thirtyDaysAgo
    }

    // Search filter
    const searchMatch = !searchTerm || 
      transaction.merchant?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.transactionId.toLowerCase().includes(searchTerm.toLowerCase())

    return dateMatch && searchMatch
  })

  // Sort transactions
  const sortedTransactions = [...filteredTransactions].sort((a, b) => {
    if (sortBy === 'date') {
      return new Date(b.timestamp) - new Date(a.timestamp)
    } else if (sortBy === 'amount') {
      return b.roundedUpAmount - a.roundedUpAmount
    } else if (sortBy === 'merchant') {
      return (a.merchant || '').localeCompare(b.merchant || '')
    }
    return 0
  })

  // Calculate summary stats
  const totalRoundUps = filteredTransactions.reduce((sum, tx) => sum + tx.roundedUpAmount, 0)
  const avgRoundUp = filteredTransactions.length > 0 ? totalRoundUps / filteredTransactions.length : 0

  const exportTransactions = () => {
    // Mock export functionality
    const csvContent = [
      'Date,Merchant,Original Amount,Round-up Amount,Transaction ID',
      ...sortedTransactions.map(tx => 
        `${format(parseISO(tx.timestamp), 'yyyy-MM-dd HH:mm')},${tx.merchant || 'Unknown'},${tx.originalAmount.toFixed(2)},${tx.roundedUpAmount.toFixed(2)},${tx.transactionId}`
      )
    ].join('\n')
    
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'roundup-transactions.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-text mb-2">Transactions</h1>
          <p className="text-text/80">Track your round-up investments</p>
        </div>
        {subscriptionTier !== 'free' && (
          <button
            onClick={exportTransactions}
            className="btn-outline flex items-center space-x-2 mt-4 sm:mt-0"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-primary" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-text">${totalRoundUps.toFixed(2)}</p>
            <p className="text-sm text-text/60">Total Round-ups</p>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-accent" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-text">${avgRoundUp.toFixed(2)}</p>
            <p className="text-sm text-text/60">Average Round-up</p>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-5 h-5 text-green-600" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-text">{filteredTransactions.length}</p>
            <p className="text-sm text-text/60">Transactions</p>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="card">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
          {/* Search */}
          <div className="relative flex-1 lg:max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text/40" />
            <input
              type="text"
              placeholder="Search by merchant or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-default pl-10"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <select
              value={filterPeriod}
              onChange={(e) => setFilterPeriod(e.target.value)}
              className="input-default"
            >
              <option value="all">All Time</option>
              <option value="thisMonth">This Month</option>
              <option value="lastMonth">Last Month</option>
              <option value="last30">Last 30 Days</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-default"
            >
              <option value="date">Sort by Date</option>
              <option value="amount">Sort by Amount</option>
              <option value="merchant">Sort by Merchant</option>
            </select>
          </div>
        </div>
      </div>

      {/* Transactions List */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text mb-6">Transaction History</h3>
        
        {sortedTransactions.length > 0 ? (
          <div className="space-y-4">
            {sortedTransactions.map((transaction) => (
              <div key={transaction.transactionId} className="border border-border rounded-lg p-4 hover:bg-border/20 transition-colors duration-300">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                  {/* Transaction Info */}
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <DollarSign className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-text">{transaction.merchant || 'Unknown Merchant'}</h4>
                      <p className="text-sm text-text/60">
                        {format(parseISO(transaction.timestamp), 'MMM dd, yyyy • HH:mm')}
                      </p>
                      <p className="text-xs text-text/40">ID: {transaction.transactionId}</p>
                    </div>
                  </div>

                  {/* Amount Details */}
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-8 text-right">
                    <div>
                      <p className="text-sm text-text/60">Original</p>
                      <p className="font-medium text-text">${transaction.originalAmount.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-text/60">Round-up</p>
                      <p className="font-medium text-primary">+${transaction.roundedUpAmount.toFixed(2)}</p>
                    </div>
                    <div className="hidden lg:block">
                      <p className="text-sm text-text/60">Invested In</p>
                      <p className="text-sm text-text">
                        {transaction.cryptoInvested?.length || 0} assets
                      </p>
                    </div>
                  </div>
                </div>

                {/* Crypto Breakdown */}
                {transaction.cryptoInvested && transaction.cryptoInvested.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-sm font-medium text-text mb-2">Investment Breakdown:</p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {transaction.cryptoInvested.map((crypto, index) => (
                        <div key={index} className="text-center p-2 bg-border/10 rounded">
                          <p className="text-xs font-semibold text-text">{crypto.assetSymbol}</p>
                          <p className="text-xs text-text/60">{crypto.amount.toFixed(6)}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-border/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-text/40" />
            </div>
            <h3 className="text-lg font-medium text-text mb-2">No transactions found</h3>
            <p className="text-text/60 mb-6">
              {searchTerm || filterPeriod !== 'all' 
                ? 'Try adjusting your filters or search terms'
                : 'Start making purchases to see your round-ups here'
              }
            </p>
            {searchTerm || filterPeriod !== 'all' ? (
              <button 
                onClick={() => {
                  setSearchTerm('')
                  setFilterPeriod('all')
                }}
                className="btn-outline"
              >
                Clear Filters
              </button>
            ) : null}
          </div>
        )}
      </div>

      {/* Upgrade Prompt for Free Users */}
      {subscriptionTier === 'free' && transactions.length > 5 && (
        <div className="card bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="mb-4 sm:mb-0">
              <h3 className="text-lg font-semibold text-text mb-2">Viewing limited transactions</h3>
              <p className="text-text/80">Upgrade to see all your transaction history and export features</p>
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