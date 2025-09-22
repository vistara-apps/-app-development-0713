import React, { useState } from 'react'
import { TrendingUp, TrendingDown, RefreshCw, Settings, Plus } from 'lucide-react'
import { useUser } from '../context/UserContext'

export default function Portfolio() {
  const { portfolio, setPortfolio, subscriptionTier } = useUser()
  const [isRebalancing, setIsRebalancing] = useState(false)
  const [showCustomizeModal, setShowCustomizeModal] = useState(false)

  // Calculate total portfolio value
  const totalValue = portfolio.reduce((sum, asset) => sum + asset.value, 0)

  // Mock price changes (in real app, this would come from an API)
  const priceChanges = {
    'BTC': { change: 2.5, direction: 'up' },
    'ETH': { change: -1.2, direction: 'down' },
    'SOL': { change: 4.8, direction: 'up' },
    'ADA': { change: -0.5, direction: 'down' }
  }

  const handleRebalance = async () => {
    setIsRebalancing(true)
    
    // Mock rebalancing process
    setTimeout(() => {
      // Simulate rebalancing by adjusting values
      const rebalancedPortfolio = portfolio.map(asset => ({
        ...asset,
        value: (totalValue * asset.allocation) / 100
      }))
      setPortfolio(rebalancedPortfolio)
      setIsRebalancing(false)
    }, 2000)
  }

  const CustomizeModal = () => {
    const [tempPortfolio, setTempPortfolio] = useState([...portfolio])

    const updateAllocation = (index, newAllocation) => {
      const updated = [...tempPortfolio]
      updated[index].allocation = Math.max(0, Math.min(100, newAllocation))
      setTempPortfolio(updated)
    }

    const totalAllocation = tempPortfolio.reduce((sum, asset) => sum + asset.allocation, 0)

    const saveChanges = () => {
      if (totalAllocation === 100) {
        setPortfolio(tempPortfolio)
        setShowCustomizeModal(false)
      }
    }

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <div className="bg-surface rounded-lg shadow-lg max-w-md w-full max-h-[80vh] overflow-y-auto">
          <div className="p-6">
            <h3 className="text-lg font-semibold text-text mb-4">Customize Portfolio</h3>
            
            <div className="space-y-4 mb-6">
              {tempPortfolio.map((asset, index) => (
                <div key={asset.symbol} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold text-primary">{asset.symbol[0]}</span>
                    </div>
                    <div>
                      <p className="font-medium text-text">{asset.name}</p>
                      <p className="text-sm text-text/60">{asset.symbol}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={asset.allocation}
                      onChange={(e) => updateAllocation(index, parseInt(e.target.value) || 0)}
                      className="w-16 text-center input-default"
                    />
                    <span className="text-sm text-text">%</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mb-6 p-4 bg-border/20 rounded-lg">
              <p className="text-sm text-text">
                Total allocation: <span className={`font-medium ${totalAllocation === 100 ? 'text-primary' : 'text-red-500'}`}>
                  {totalAllocation}%
                </span>
              </p>
              {totalAllocation !== 100 && (
                <p className="text-xs text-red-500 mt-1">Portfolio must total 100%</p>
              )}
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setShowCustomizeModal(false)}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={saveChanges}
                disabled={totalAllocation !== 100}
                className={`flex-1 ${totalAllocation === 100 ? 'btn-primary' : 'bg-border/40 text-text/40 cursor-not-allowed px-6 py-3 rounded-lg font-medium'}`}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-text mb-2">Portfolio</h1>
          <p className="text-text/80">Manage your crypto investments</p>
        </div>
        <div className="flex space-x-3 mt-4 sm:mt-0">
          {subscriptionTier !== 'free' && (
            <button
              onClick={handleRebalance}
              disabled={isRebalancing}
              className="btn-outline flex items-center space-x-2"
            >
              <RefreshCw className={`w-4 h-4 ${isRebalancing ? 'animate-spin' : ''}`} />
              <span>{isRebalancing ? 'Rebalancing...' : 'Rebalance'}</span>
            </button>
          )}
          <button
            onClick={() => setShowCustomizeModal(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <Settings className="w-4 h-4" />
            <span>Customize</span>
          </button>
        </div>
      </div>

      {/* Portfolio Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-text">${totalValue.toFixed(2)}</p>
            <p className="text-sm text-text/60">Total Value</p>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-green-600">+$12.45</p>
            <p className="text-sm text-text/60">Today's Change</p>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Plus className="w-5 h-5 text-blue-600" />
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold text-text">{portfolio.length}</p>
            <p className="text-sm text-text/60">Assets</p>
          </div>
        </div>
      </div>

      {/* Portfolio Assets */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text mb-6">Your Assets</h3>
        
        {portfolio.length > 0 ? (
          <div className="space-y-4">
            {portfolio.map((asset, index) => {
              const priceChange = priceChanges[asset.symbol] || { change: 0, direction: 'neutral' }
              const assetValue = asset.value || 0
              const assetBalance = asset.balance || 0
              
              return (
                <div key={asset.symbol} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 bg-border/20 rounded-lg hover:bg-border/30 transition-colors duration-300">
                  <div className="flex items-center space-x-4 mb-4 sm:mb-0">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="font-bold text-primary">{asset.symbol[0]}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-text">{asset.name}</h4>
                      <p className="text-sm text-text/60">{asset.symbol}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 text-right">
                    <div>
                      <p className="text-sm text-text/60">Balance</p>
                      <p className="font-medium text-text">{assetBalance.toFixed(6)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-text/60">Value</p>
                      <p className="font-medium text-text">${assetValue.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-text/60">Allocation</p>
                      <p className="font-medium text-text">{asset.allocation}%</p>
                    </div>
                    <div>
                      <p className="text-sm text-text/60">24h Change</p>
                      <div className={`flex items-center justify-end space-x-1 ${
                        priceChange.direction === 'up' ? 'text-green-600' : 
                        priceChange.direction === 'down' ? 'text-red-600' : 'text-text'
                      }`}>
                        {priceChange.direction === 'up' ? <TrendingUp className="w-4 h-4" /> : 
                         priceChange.direction === 'down' ? <TrendingDown className="w-4 h-4" /> : null}
                        <span className="font-medium">
                          {priceChange.direction === 'up' ? '+' : ''}{priceChange.change}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-border/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-8 h-8 text-text/40" />
            </div>
            <h3 className="text-lg font-medium text-text mb-2">No assets yet</h3>
            <p className="text-text/60 mb-6">Start making purchases to build your crypto portfolio</p>
            <button className="btn-primary">Learn More</button>
          </div>
        )}
      </div>

      {/* Subscription Upgrade for Free Users */}
      {subscriptionTier === 'free' && (
        <div className="card bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="mb-4 sm:mb-0">
              <h3 className="text-lg font-semibold text-text mb-2">Unlock Advanced Features</h3>
              <p className="text-text/80">Upgrade to Plus or Premium for custom portfolios, auto-rebalancing, and more</p>
            </div>
            <button className="btn-primary whitespace-nowrap">
              Upgrade Now
            </button>
          </div>
        </div>
      )}

      {/* Customize Modal */}
      {showCustomizeModal && <CustomizeModal />}
    </div>
  )
}