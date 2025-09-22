import React, { useState } from 'react';
import { TrendingUp, CreditCard, PieChart, Shield, ArrowRight } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Input } from './ui/Input';
import { useAppContext } from '../context/AppContext';

interface OnboardingProps {
  onComplete: () => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [selectedBank, setSelectedBank] = useState('');
  const [allocation, setAllocation] = useState({
    BTC: 40,
    ETH: 30,
    SOL: 20,
    ADA: 10,
  });
  const { dispatch } = useAppContext();

  const banks = [
    'Chase Bank',
    'Bank of America',
    'Wells Fargo',
    'Citibank',
    'Capital One',
  ];

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      // Complete onboarding
      const user = {
        userId: Math.random().toString(36).substr(2, 9),
        email,
        linkedAccounts: [selectedBank],
        portfolioAllocation: allocation,
        subscriptionTier: 'free' as const,
        createdAt: new Date(),
      };
      
      dispatch({ type: 'SET_USER', payload: user });
      onComplete();
    }
  };

  const handleAllocationChange = (symbol: string, value: number) => {
    setAllocation(prev => ({ ...prev, [symbol]: value }));
  };

  const totalAllocation = Object.values(allocation).reduce((sum, val) => sum + val, 0);

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo and Progress */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center mx-auto mb-4">
            <TrendingUp className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-headline mb-2">Welcome to RoundUp Crypto</h1>
          <p className="text-caption text-text/70">Turn spare change into crypto, effortlessly</p>
          
          {/* Progress Bar */}
          <div className="w-full bg-border rounded-full h-2 mt-6">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
          <p className="text-caption mt-2">Step {step} of 4</p>
        </div>

        <Card className="p-6">
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-xl font-semibold mb-2">Create Your Account</h2>
                <p className="text-caption text-text/70">Get started with your email address</p>
              </div>
              
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              
              <Button 
                onClick={handleNext}
                disabled={!email}
                className="w-full"
              >
                Continue <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <CreditCard className="w-12 h-12 text-primary mx-auto mb-4" />
                <h2 className="text-xl font-semibold mb-2">Link Your Bank Account</h2>
                <p className="text-caption text-text/70">Connect your account to enable round-ups</p>
              </div>
              
              <div className="space-y-3">
                {banks.map((bank) => (
                  <button
                    key={bank}
                    onClick={() => setSelectedBank(bank)}
                    className={`w-full p-3 text-left border rounded-md transition-colors ${
                      selectedBank === bank
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    {bank}
                  </button>
                ))}
              </div>
              
              <Button 
                onClick={handleNext}
                disabled={!selectedBank}
                className="w-full"
              >
                Continue <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <PieChart className="w-12 h-12 text-primary mx-auto mb-4" />
                <h2 className="text-xl font-semibold mb-2">Set Your Portfolio</h2>
                <p className="text-caption text-text/70">Choose how your round-ups are allocated</p>
              </div>
              
              <div className="space-y-4">
                {Object.entries(allocation).map(([symbol, value]) => (
                  <div key={symbol} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-xs font-semibold">{symbol}</span>
                      </div>
                      <span className="font-medium">{symbol}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={value}
                        onChange={(e) => handleAllocationChange(symbol, parseInt(e.target.value))}
                        className="w-20"
                      />
                      <span className="text-sm font-medium w-8">{value}%</span>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="text-center">
                <p className={`text-sm ${totalAllocation === 100 ? 'text-green-600' : 'text-red-500'}`}>
                  Total: {totalAllocation}% {totalAllocation !== 100 && '(Must equal 100%)'}
                </p>
              </div>
              
              <Button 
                onClick={handleNext}
                disabled={totalAllocation !== 100}
                className="w-full"
              >
                Continue <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <div className="text-center">
                <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
                <h2 className="text-xl font-semibold mb-2">You're All Set!</h2>
                <p className="text-caption text-text/70">Your round-up investing will begin automatically</p>
              </div>
              
              <div className="bg-primary/5 border border-primary/20 rounded-md p-4">
                <h3 className="font-semibold mb-2">What happens next:</h3>
                <ul className="space-y-1 text-sm text-text/70">
                  <li>• Your purchases will be rounded up automatically</li>
                  <li>• Spare change invested weekly into crypto</li>
                  <li>• Track your portfolio growth in real-time</li>
                  <li>• Upgrade anytime for advanced features</li>
                </ul>
              </div>
              
              <Button onClick={handleNext} className="w-full">
                Start Investing <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};