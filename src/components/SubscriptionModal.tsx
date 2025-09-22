import React, { useState } from 'react';
import { X, Check, Crown, Zap } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { useAppContext } from '../context/AppContext';

interface SubscriptionModalProps {
  onClose: () => void;
  currentTier: 'free' | 'plus' | 'premium';
}

export const SubscriptionModal: React.FC<SubscriptionModalProps> = ({ onClose, currentTier }) => {
  const [selectedTier, setSelectedTier] = useState<'plus' | 'premium'>('plus');
  const [isProcessing, setIsProcessing] = useState(false);
  const { createSession, isLoading } = usePaymentContext();
  const { dispatch } = useAppContext();

  const tiers = {
    plus: {
      name: 'Plus',
      price: '$5',
      amount: '$0.005', // Demo amount for x402 payment
      icon: Zap,
      features: [
        'Unlimited round-ups',
        'Customizable portfolios',
        'Advanced analytics',
        'Priority support',
      ],
    },
    premium: {
      name: 'Premium',
      price: '$15',
      amount: '$0.015', // Demo amount for x402 payment
      icon: Crown,
      features: [
        'All Plus features',
        'Automated rebalancing',
        'Tax reporting tools',
        'Professional insights',
        'Early access to new features',
      ],
    },
  };

  const handleUpgrade = async () => {
    setIsProcessing(true);
    
    try {
      const success = await createSession(tiers[selectedTier].amount);
      
      if (success) {
        // Update subscription tier
        dispatch({ type: 'SET_SUBSCRIPTION_TIER', payload: selectedTier });
        
        // Show success message
        alert(`Successfully upgraded to ${tiers[selectedTier].name}!`);
        onClose();
      } else {
        alert('Payment failed. Please try again.');
      }
    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment failed. Please connect your wallet and try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-2xl font-bold">Upgrade Your Plan</h2>
            <p className="text-caption text-text/70 mt-1">
              Unlock premium features with crypto payments
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-border transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Plan */}
        {currentTier !== 'free' && (
          <div className="p-6 border-b border-border">
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
              <h3 className="font-semibold text-primary">Current Plan: {currentTier.charAt(0).toUpperCase() + currentTier.slice(1)}</h3>
              <p className="text-sm text-text/70 mt-1">
                You're already subscribed to a premium plan
              </p>
            </div>
          </div>
        )}

        {/* Plan Selection */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(tiers).map(([key, tier]) => {
              const tierKey = key as 'plus' | 'premium';
              const isSelected = selectedTier === tierKey;
              const isCurrent = currentTier === tierKey;
              
              return (
                <Card
                  key={tierKey}
                  className={`p-6 cursor-pointer transition-all ${
                    isSelected
                      ? 'border-primary shadow-card'
                      : 'border-border hover:border-primary/50'
                  } ${isCurrent ? 'opacity-50' : ''}`}
                  onClick={() => !isCurrent && setSelectedTier(tierKey)}
                >
                  <div className="text-center mb-6">
                    <div className={`w-16 h-16 mx-auto rounded-lg flex items-center justify-center mb-4 ${
                      tierKey === 'plus' ? 'bg-primary/10' : 'bg-accent/10'
                    }`}>
                      <tier.icon className={`w-8 h-8 ${
                        tierKey === 'plus' ? 'text-primary' : 'text-accent'
                      }`} />
                    </div>
                    <h3 className="text-xl font-bold">{tier.name}</h3>
                    <div className="flex items-center justify-center mt-2">
                      <span className="text-3xl font-bold">{tier.price}</span>
                      <span className="text-text/70 ml-1">/month</span>
                    </div>
                    {isCurrent && (
                      <span className="inline-block mt-2 px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                        Current Plan
                      </span>
                    )}
                  </div>

                  <div className="space-y-3">
                    {tier.features.map((feature, index) => (
                      <div key={index} className="flex items-center">
                        <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Payment Section */}
        <div className="p-6 border-t border-border">
          <div className="bg-accent/5 border border-accent/20 rounded-lg p-4 mb-6">
            <h3 className="font-semibold flex items-center">
              <Crown className="w-5 h-5 mr-2 text-accent" />
              Pay with Crypto
            </h3>
            <p className="text-sm text-text/70 mt-1">
              Connect your wallet to pay for your subscription using cryptocurrency.
              Demo amount: {tiers[selectedTier].amount} for testing.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              onClick={onClose}
              variant="outline"
              className="flex-1"
            >
              Cancel
            </Button>
            
            <Button
              onClick={handleUpgrade}
              disabled={isProcessing || isLoading || currentTier === selectedTier}
              className="flex-1"
            >
              {isProcessing ? (
                'Processing Payment...'
              ) : (
                `Upgrade to ${tiers[selectedTier].name} - ${tiers[selectedTier].amount}`
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};