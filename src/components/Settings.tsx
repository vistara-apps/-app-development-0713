import React, { useState } from 'react';
import { User, CreditCard, Bell, Shield, LogOut, Edit2 } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { useAppContext } from '../context/AppContext';
import { SubscriptionModal } from './SubscriptionModal';

export const Settings: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
  const [editingAllocation, setEditingAllocation] = useState(false);
  const [allocation, setAllocation] = useState(
    state.user?.portfolioAllocation || { BTC: 40, ETH: 30, SOL: 20, ADA: 10 }
  );

  const handleLogout = () => {
    localStorage.removeItem('roundup-auth');
    localStorage.removeItem('roundup-onboarding');
    dispatch({ type: 'RESET_STATE' });
    window.location.reload();
  };

  const handleSaveAllocation = () => {
    if (state.user) {
      const updatedUser = {
        ...state.user,
        portfolioAllocation: allocation,
      };
      dispatch({ type: 'SET_USER', payload: updatedUser });
    }
    setEditingAllocation(false);
  };

  const totalAllocation = Object.values(allocation).reduce((sum, val) => sum + val, 0);

  const subscriptionTiers = {
    free: { name: 'Free', price: '$0/month', color: 'text-gray-600' },
    plus: { name: 'Plus', price: '$5/month', color: 'text-primary' },
    premium: { name: 'Premium', price: '$15/month', color: 'text-accent' },
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-display">Settings</h1>
        <p className="text-caption text-text/70 mt-1">
          Manage your account and preferences
        </p>
      </div>

      {/* Account Information */}
      <Card className="p-4 sm:p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <User className="w-5 h-5 mr-2" />
          Account Information
        </h2>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Email Address</label>
            <Input 
              type="email" 
              value={state.user?.email || ''} 
              disabled 
              className="bg-gray-50"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">User ID</label>
            <Input 
              value={state.user?.userId || ''} 
              disabled 
              className="bg-gray-50"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Member Since</label>
            <Input 
              value={state.user?.createdAt ? new Date(state.user.createdAt).toLocaleDateString() : ''} 
              disabled 
              className="bg-gray-50"
            />
          </div>
        </div>
      </Card>

      {/* Subscription Management */}
      <Card className="p-4 sm:p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <CreditCard className="w-5 h-5 mr-2" />
          Subscription
        </h2>
        
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Current Plan</p>
            <p className={`text-sm ${subscriptionTiers[state.subscriptionTier].color}`}>
              {subscriptionTiers[state.subscriptionTier].name} - {subscriptionTiers[state.subscriptionTier].price}
            </p>
          </div>
          
          <Button 
            onClick={() => setShowSubscriptionModal(true)}
            variant="outline"
          >
            Manage Subscription
          </Button>
        </div>
      </Card>

      {/* Portfolio Allocation */}
      <Card className="p-4 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold flex items-center">
            <Shield className="w-5 h-5 mr-2" />
            Portfolio Allocation
          </h2>
          
          <Button 
            onClick={() => editingAllocation ? handleSaveAllocation() : setEditingAllocation(true)}
            variant="outline"
            disabled={editingAllocation && totalAllocation !== 100}
          >
            {editingAllocation ? 'Save Changes' : <><Edit2 className="w-4 h-4 mr-2" /> Edit</>}
          </Button>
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
              
              <div className="flex items-center space-x-3">
                {editingAllocation ? (
                  <>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={value}
                      onChange={(e) => setAllocation(prev => ({ ...prev, [symbol]: parseInt(e.target.value) }))}
                      className="w-24"
                    />
                    <span className="text-sm font-medium w-8">{value}%</span>
                  </>
                ) : (
                  <span className="text-sm font-medium">{value}%</span>
                )}
              </div>
            </div>
          ))}
          
          {editingAllocation && (
            <div className="text-center pt-2">
              <p className={`text-sm ${totalAllocation === 100 ? 'text-green-600' : 'text-red-500'}`}>
                Total: {totalAllocation}% {totalAllocation !== 100 && '(Must equal 100%)'}
              </p>
            </div>
          )}
        </div>
      </Card>

      {/* Connected Accounts */}
      <Card className="p-4 sm:p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <CreditCard className="w-5 h-5 mr-2" />
          Connected Accounts
        </h2>
        
        <div className="space-y-3">
          {state.user?.linkedAccounts.map((account, index) => (
            <div key={index} className="flex items-center justify-between p-3 border border-border rounded-md">
              <div>
                <p className="font-medium">{account}</p>
                <p className="text-sm text-text/70">Connected for round-ups</p>
              </div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
          ))}
        </div>
      </Card>

      {/* Notifications */}
      <Card className="p-4 sm:p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center">
          <Bell className="w-5 h-5 mr-2" />
          Notifications
        </h2>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Round-up Notifications</p>
              <p className="text-sm text-text/70">Get notified when round-ups are invested</p>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Portfolio Updates</p>
              <p className="text-sm text-text/70">Weekly portfolio performance summary</p>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Price Alerts</p>
              <p className="text-sm text-text/70">Significant price movements in your assets</p>
            </div>
            <input type="checkbox" className="rounded" />
          </div>
        </div>
      </Card>

      {/* Danger Zone */}
      <Card className="p-4 sm:p-6 border-red-200">
        <h2 className="text-xl font-semibold mb-4 text-red-600 flex items-center">
          <LogOut className="w-5 h-5 mr-2" />
          Account Actions
        </h2>
        
        <div className="space-y-4">
          <Button 
            onClick={handleLogout}
            variant="outline"
            className="border-red-300 text-red-600 hover:bg-red-50"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </Card>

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