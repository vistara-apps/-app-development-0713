import React, { useState } from 'react'
import { ArrowRight, ArrowLeft, CreditCard, PieChart, Crown, Check } from 'lucide-react'
import { useUser } from '../context/UserContext'

export default function Onboarding() {
  const [currentStep, setCurrentStep] = useState(1)
  const [bankAccount, setBankAccount] = useState('')
  const [selectedPlan, setSelectedPlan] = useState('free')
  const [portfolioAllocation, setPortfolioAllocation] = useState([
    { name: 'Bitcoin', symbol: 'BTC', allocation: 40, currentPrice: 65000 },
    { name: 'Ethereum', symbol: 'ETH', allocation: 30, currentPrice: 3200 },
    { name: 'Solana', symbol: 'SOL', allocation: 15, currentPrice: 140 },
    { name: 'Cardano', symbol: 'ADA', allocation: 15, currentPrice: 0.45 }
  ])
  const { completeOnboarding } = useUser()

  const totalSteps = 4

  const mockBanks = [
    'Chase Bank',
    'Bank of America',
    'Wells Fargo',
    'Capital One',
    'Citibank'
  ]

  const subscriptionPlans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0/month',
      features: ['Limited round-ups', 'Basic portfolio', 'Standard support']
    },
    {
      id: 'plus',
      name: 'Plus',
      price: '$5/month',
      features: ['Unlimited round-ups', 'Custom portfolios', 'Advanced analytics']
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '$15/month',
      features: ['All Plus features', 'Auto-rebalancing', 'Tax reporting']
    }
  ]

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    } else {
      // Complete onboarding
      const onboardingData = {
        linkedAccounts: bankAccount ? [{ 
          linkId: 'link_' + Date.now(), 
          institutionName: bankAccount, 
          status: 'connected' 
        }] : [],
        portfolio: portfolioAllocation.map(asset => ({
          ...asset,
          balance: 0,
          value: 0
        })),
        subscriptionTier: selectedPlan
      }
      completeOnboarding(onboardingData)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const updateAllocation = (index, newAllocation) => {
    const newPortfolio = [...portfolioAllocation]
    newPortfolio[index].allocation = newAllocation
    
    // Ensure total doesn't exceed 100%
    const total = newPortfolio.reduce((sum, asset) => sum + asset.allocation, 0)
    if (total <= 100) {
      setPortfolioAllocation(newPortfolio)
    }
  }

  const totalAllocation = portfolioAllocation.reduce((sum, asset) => sum + asset.allocation, 0)

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-4 sm:px-6">
      <div className="max-w-2xl w-full">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-text">Step {currentStep} of {totalSteps}</span>
            <span className="text-sm text-text/60">{Math.round((currentStep / totalSteps) * 100)}% complete</span>
          </div>
          <div className="w-full bg-border rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        {/* Step Content */}
        <div className="card-elevated">
          {currentStep === 1 && (
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <CreditCard className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-2xl font-semibold text-text mb-4">Connect your bank account</h2>
              <p className="text-text/80 mb-8">
                We'll securely connect to your bank to monitor transactions and round up your purchases.
              </p>
              
              <div className="space-y-3">
                {mockBanks.map((bank) => (
                  <button
                    key={bank}
                    onClick={() => setBankAccount(bank)}
                    className={`w-full p-4 rounded-lg border-2 transition-colors duration-300 ${
                      bankAccount === bank
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-text">{bank}</span>
                      {bankAccount === bank && <Check className="w-5 h-5 text-primary" />}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <PieChart className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-2xl font-semibold text-text mb-4">Customize your portfolio</h2>
              <p className="text-text/80 mb-8">
                Choose how to allocate your round-ups across different cryptocurrencies.
              </p>

              <div className="space-y-4">
                {portfolioAllocation.map((asset, index) => (
                  <div key={asset.symbol} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-xs font-bold text-primary">{asset.symbol[0]}</span>
                      </div>
                      <div className="text-left">
                        <p className="font-medium text-text">{asset.name}</p>
                        <p className="text-sm text-text/60">{asset.symbol}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={asset.allocation}
                        onChange={(e) => updateAllocation(index, parseInt(e.target.value))}
                        className="w-20"
                      />
                      <span className="text-sm font-medium text-text w-10">{asset.allocation}%</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-border/20 rounded-lg">
                <p className="text-sm text-text">
                  Total allocation: <span className={`font-medium ${totalAllocation === 100 ? 'text-primary' : 'text-accent'}`}>
                    {totalAllocation}%
                  </span>
                </p>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Crown className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-2xl font-semibold text-text mb-4">Choose your plan</h2>
              <p className="text-text/80 mb-8">
                Select the subscription tier that best fits your investment goals.
              </p>

              <div className="space-y-4">
                {subscriptionPlans.map((plan) => (
                  <button
                    key={plan.id}
                    onClick={() => setSelectedPlan(plan.id)}
                    className={`w-full p-6 rounded-lg border-2 transition-colors duration-300 ${
                      selectedPlan === plan.id
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-left">
                        <h3 className="text-lg font-semibold text-text">{plan.name}</h3>
                        <p className="text-sm font-medium text-primary">{plan.price}</p>
                      </div>
                      {selectedPlan === plan.id && <Check className="w-5 h-5 text-primary" />}
                    </div>
                    <ul className="text-left space-y-1">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="text-sm text-text/80 flex items-center space-x-2">
                          <Check className="w-3 h-3 text-primary flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </button>
                ))}
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-2xl font-semibold text-text mb-4">You're all set!</h2>
              <p className="text-text/80 mb-8">
                Your account is configured and ready to start turning spare change into crypto wealth.
              </p>

              <div className="bg-border/20 rounded-lg p-6 mb-8 text-left">
                <h3 className="font-semibold text-text mb-4">Your setup:</h3>
                <div className="space-y-2 text-sm">
                  <p><span className="text-text/60">Bank Account:</span> {bankAccount || 'Not connected'}</p>
                  <p><span className="text-text/60">Subscription:</span> {subscriptionPlans.find(p => p.id === selectedPlan)?.name}</p>
                  <p><span className="text-text/60">Portfolio:</span> {portfolioAllocation.length} cryptocurrencies</p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <button
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-colors duration-300 ${
                currentStep === 1
                  ? 'text-text/40 cursor-not-allowed'
                  : 'text-text hover:bg-border/20'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <button
              onClick={handleNext}
              disabled={currentStep === 2 && totalAllocation !== 100}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-colors duration-300 ${
                (currentStep === 2 && totalAllocation !== 100)
                  ? 'bg-border/40 text-text/40 cursor-not-allowed'
                  : 'btn-primary'
              }`}
            >
              <span>{currentStep === totalSteps ? 'Complete Setup' : 'Next'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}