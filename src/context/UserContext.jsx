import React, { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext()

export function UserProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isOnboarded, setIsOnboarded] = useState(false)
  const [portfolio, setPortfolio] = useState([])
  const [transactions, setTransactions] = useState([])
  const [linkedAccounts, setLinkedAccounts] = useState([])
  const [subscriptionTier, setSubscriptionTier] = useState('free')

  // Load user data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('roundup-user')
    if (savedUser) {
      const userData = JSON.parse(savedUser)
      setUser(userData.user)
      setIsOnboarded(userData.isOnboarded)
      setPortfolio(userData.portfolio || [])
      setTransactions(userData.transactions || [])
      setLinkedAccounts(userData.linkedAccounts || [])
      setSubscriptionTier(userData.subscriptionTier || 'free')
    }
  }, [])

  // Save user data to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      const userData = {
        user,
        isOnboarded,
        portfolio,
        transactions,
        linkedAccounts,
        subscriptionTier
      }
      localStorage.setItem('roundup-user', JSON.stringify(userData))
    }
  }, [user, isOnboarded, portfolio, transactions, linkedAccounts, subscriptionTier])

  const signUp = (email, password) => {
    const newUser = {
      userId: Date.now().toString(),
      email,
      createdAt: new Date().toISOString()
    }
    setUser(newUser)
    return newUser
  }

  const signIn = (email, password) => {
    // Mock sign in - in real app would validate credentials
    const existingUser = {
      userId: Date.now().toString(),
      email,
      createdAt: new Date().toISOString()
    }
    setUser(existingUser)
    return existingUser
  }

  const signOut = () => {
    setUser(null)
    setIsOnboarded(false)
    setPortfolio([])
    setTransactions([])
    setLinkedAccounts([])
    setSubscriptionTier('free')
    localStorage.removeItem('roundup-user')
  }

  const completeOnboarding = (onboardingData) => {
    setLinkedAccounts(onboardingData.linkedAccounts)
    setPortfolio(onboardingData.portfolio)
    setSubscriptionTier(onboardingData.subscriptionTier)
    setIsOnboarded(true)
    
    // Generate some initial mock transactions
    const mockTransactions = generateMockTransactions(onboardingData.portfolio)
    setTransactions(mockTransactions)
  }

  const addTransaction = (transaction) => {
    setTransactions(prev => [transaction, ...prev])
    
    // Update portfolio with new investments
    const updatedPortfolio = [...portfolio]
    transaction.cryptoInvested.forEach(({ assetSymbol, amount, price }) => {
      const assetIndex = updatedPortfolio.findIndex(p => p.symbol === assetSymbol)
      if (assetIndex >= 0) {
        updatedPortfolio[assetIndex].balance += amount
        updatedPortfolio[assetIndex].value += amount * price
      }
    })
    setPortfolio(updatedPortfolio)
  }

  const value = {
    user,
    isOnboarded,
    portfolio,
    setPortfolio,
    transactions,
    linkedAccounts,
    subscriptionTier,
    setSubscriptionTier,
    signUp,
    signIn,
    signOut,
    completeOnboarding,
    addTransaction
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

// Helper function to generate mock transactions
function generateMockTransactions(portfolio) {
  const transactions = []
  const now = new Date()
  
  for (let i = 0; i < 15; i++) {
    const date = new Date(now.getTime() - (i * 24 * 60 * 60 * 1000))
    const originalAmount = Math.random() * 50 + 5 // $5-55
    const roundedUpAmount = Math.ceil(originalAmount) - originalAmount
    
    if (roundedUpAmount > 0) {
      // Distribute the rounded amount across portfolio
      const cryptoInvested = portfolio.map(asset => {
        const amount = (roundedUpAmount * asset.allocation) / 100
        return {
          assetSymbol: asset.symbol,
          amount: amount / asset.currentPrice,
          price: asset.currentPrice
        }
      })
      
      transactions.push({
        transactionId: `tx_${Date.now()}_${i}`,
        originalAmount,
        roundedUpAmount,
        cryptoInvested,
        timestamp: date.toISOString(),
        merchant: ['Starbucks', 'Target', 'Amazon', 'Uber', 'McDonald\'s', 'Walmart'][Math.floor(Math.random() * 6)]
      })
    }
  }
  
  return transactions
}