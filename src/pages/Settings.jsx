import React, { useState } from 'react'
import { User, CreditCard, Bell, Shield, HelpCircle, LogOut, Check, X } from 'lucide-react'
import { useUser } from '../context/UserContext'

export default function Settings() {
  const { user, subscriptionTier, setSubscriptionTier, signOut } = useUser()
  const [activeTab, setActiveTab] = useState('profile')
  const [notifications, setNotifications] = useState({
    roundUps: true,
    weeklyReports: true,
    marketUpdates: false,
    securityAlerts: true
  })

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'subscription', label: 'Subscription', icon: CreditCard },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'help', label: 'Help', icon: HelpCircle },
  ]

  const subscriptionPlans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: '/month',
      features: ['Limited round-ups', 'Basic portfolio', 'Standard support'],
      current: subscriptionTier === 'free'
    },
    {
      id: 'plus',
      name: 'Plus',
      price: '$5',
      period: '/month',
      features: ['Unlimited round-ups', 'Custom portfolios', 'Advanced analytics', 'Priority support'],
      current: subscriptionTier === 'plus',
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '$15',
      period: '/month',
      features: ['All Plus features', 'Automated rebalancing', 'Tax reporting tools', 'Premium support'],
      current: subscriptionTier === 'premium'
    }
  ]

  const handleSubscriptionChange = (planId) => {
    setSubscriptionTier(planId)
    // In a real app, this would trigger payment processing
  }

  const handleNotificationChange = (key) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-semibold text-text mb-2">Settings</h1>
        <p className="text-text/80">Manage your account and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <nav className="space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors duration-300 ${
                    activeTab === tab.id
                      ? 'bg-primary text-white'
                      : 'text-text hover:bg-border/20'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <div className="card">
            {activeTab === 'profile' && (
              <div>
                <h2 className="text-xl font-semibold text-text mb-6">Profile Information</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">Email Address</label>
                    <input
                      type="email"
                      value={user?.email || ''}
                      disabled
                      className="input-default bg-border/20"
                    />
                    <p className="text-xs text-text/60 mt-1">Email cannot be changed</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text mb-2">Account Created</label>
                    <input
                      type="text"
                      value={user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Unknown'}
                      disabled
                      className="input-default bg-border/20"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text mb-2">User ID</label>
                    <input
                      type="text"
                      value={user?.userId || ''}
                      disabled
                      className="input-default bg-border/20 font-mono text-sm"
                    />
                  </div>

                  <div className="pt-6 border-t border-border">
                    <button
                      onClick={signOut}
                      className="flex items-center space-x-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-300"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'subscription' && (
              <div>
                <h2 className="text-xl font-semibold text-text mb-6">Subscription Plan</h2>
                <div className="space-y-6">
                  {subscriptionPlans.map((plan) => (
                    <div
                      key={plan.id}
                      className={`border-2 rounded-lg p-6 relative transition-colors duration-300 ${
                        plan.current
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      {plan.popular && (
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                          <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                            Most Popular
                          </span>
                        </div>
                      )}
                      
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                        <div className="mb-4 sm:mb-0">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-lg font-semibold text-text">{plan.name}</h3>
                            {plan.current && (
                              <span className="bg-primary text-white px-2 py-1 rounded text-xs font-medium">
                                Current
                              </span>
                            )}
                          </div>
                          <div className="mb-3">
                            <span className="text-2xl font-bold text-text">{plan.price}</span>
                            <span className="text-text/60">{plan.period}</span>
                          </div>
                          <ul className="space-y-1">
                            {plan.features.map((feature, index) => (
                              <li key={index} className="flex items-center space-x-2 text-sm text-text/80">
                                <Check className="w-4 h-4 text-primary flex-shrink-0" />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div className="flex-shrink-0">
                          {plan.current ? (
                            <span className="inline-flex items-center px-4 py-2 bg-primary/20 text-primary rounded-lg font-medium">
                              Current Plan
                            </span>
                          ) : (
                            <button
                              onClick={() => handleSubscriptionChange(plan.id)}
                              className="btn-primary"
                            >
                              {plan.id === 'free' ? 'Downgrade' : 'Upgrade'}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div>
                <h2 className="text-xl font-semibold text-text mb-6">Notification Preferences</h2>
                <div className="space-y-6">
                  <div className="flex items-center justify-between py-4 border-b border-border">
                    <div>
                      <h4 className="font-medium text-text">Round-up Notifications</h4>
                      <p className="text-sm text-text/60">Get notified when round-ups are invested</p>
                    </div>
                    <button
                      onClick={() => handleNotificationChange('roundUps')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                        notifications.roundUps ? 'bg-primary' : 'bg-border'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          notifications.roundUps ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between py-4 border-b border-border">
                    <div>
                      <h4 className="font-medium text-text">Weekly Reports</h4>
                      <p className="text-sm text-text/60">Receive weekly portfolio summaries</p>
                    </div>
                    <button
                      onClick={() => handleNotificationChange('weeklyReports')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                        notifications.weeklyReports ? 'bg-primary' : 'bg-border'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          notifications.weeklyReports ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between py-4 border-b border-border">
                    <div>
                      <h4 className="font-medium text-text">Market Updates</h4>
                      <p className="text-sm text-text/60">News and insights about crypto markets</p>
                    </div>
                    <button
                      onClick={() => handleNotificationChange('marketUpdates')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                        notifications.marketUpdates ? 'bg-primary' : 'bg-border'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          notifications.marketUpdates ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between py-4">
                    <div>
                      <h4 className="font-medium text-text">Security Alerts</h4>
                      <p className="text-sm text-text/60">Important security and account notifications</p>
                    </div>
                    <button
                      onClick={() => handleNotificationChange('securityAlerts')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                        notifications.securityAlerts ? 'bg-primary' : 'bg-border'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          notifications.securityAlerts ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div>
                <h2 className="text-xl font-semibold text-text mb-6">Security Settings</h2>
                <div className="space-y-6">
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <Check className="w-5 h-5 text-green-600" />
                      <h4 className="font-medium text-green-800">Account Secured</h4>
                    </div>
                    <p className="text-sm text-green-700">Your account is protected with industry-standard security measures</p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between py-4 border-b border-border">
                      <div>
                        <h4 className="font-medium text-text">Two-Factor Authentication</h4>
                        <p className="text-sm text-text/60">Add an extra layer of security to your account</p>
                      </div>
                      <button className="btn-outline">
                        Enable 2FA
                      </button>
                    </div>

                    <div className="flex items-center justify-between py-4 border-b border-border">
                      <div>
                        <h4 className="font-medium text-text">Password</h4>
                        <p className="text-sm text-text/60">Change your account password</p>
                      </div>
                      <button className="btn-outline">
                        Change Password
                      </button>
                    </div>

                    <div className="flex items-center justify-between py-4 border-b border-border">
                      <div>
                        <h4 className="font-medium text-text">Connected Accounts</h4>
                        <p className="text-sm text-text/60">Manage linked bank accounts and cards</p>
                      </div>
                      <button className="btn-outline">
                        Manage
                      </button>
                    </div>

                    <div className="flex items-center justify-between py-4">
                      <div>
                        <h4 className="font-medium text-text">Delete Account</h4>
                        <p className="text-sm text-text/60">Permanently delete your account and data</p>
                      </div>
                      <button className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-300">
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'help' && (
              <div>
                <h2 className="text-xl font-semibold text-text mb-6">Help & Support</h2>
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-6 border border-border rounded-lg hover:bg-border/20 transition-colors duration-300">
                      <h4 className="font-semibold text-text mb-2">FAQ</h4>
                      <p className="text-sm text-text/60 mb-4">Find answers to commonly asked questions</p>
                      <button className="btn-outline w-full">View FAQ</button>
                    </div>

                    <div className="p-6 border border-border rounded-lg hover:bg-border/20 transition-colors duration-300">
                      <h4 className="font-semibold text-text mb-2">Contact Support</h4>
                      <p className="text-sm text-text/60 mb-4">Get help from our support team</p>
                      <button className="btn-outline w-full">Contact Us</button>
                    </div>

                    <div className="p-6 border border-border rounded-lg hover:bg-border/20 transition-colors duration-300">
                      <h4 className="font-semibold text-text mb-2">User Guide</h4>
                      <p className="text-sm text-text/60 mb-4">Learn how to use RoundUp Crypto</p>
                      <button className="btn-outline w-full">Read Guide</button>
                    </div>

                    <div className="p-6 border border-border rounded-lg hover:bg-border/20 transition-colors duration-300">
                      <h4 className="font-semibold text-text mb-2">Privacy Policy</h4>
                      <p className="text-sm text-text/60 mb-4">Review our privacy and data policies</p>
                      <button className="btn-outline w-full">Read Policy</button>
                    </div>
                  </div>

                  <div className="p-6 bg-primary/10 border border-primary/20 rounded-lg">
                    <h4 className="font-semibold text-text mb-2">Need immediate help?</h4>
                    <p className="text-text/80 mb-4">Our support team is available 24/7 for premium subscribers</p>
                    <button className="btn-primary">Start Live Chat</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}