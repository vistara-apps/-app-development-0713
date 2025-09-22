import React, { useState } from 'react'
import { ArrowRight, Shield, TrendingUp, Smartphone, CheckCircle } from 'lucide-react'
import { useUser } from '../context/UserContext'

export default function LandingPage() {
  const [isSignUp, setIsSignUp] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { signUp, signIn } = useUser()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      if (isSignUp) {
        await signUp(email, password)
      } else {
        await signIn(email, password)
      }
    } catch (error) {
      console.error('Auth error:', error)
    } finally {
      setLoading(false)
    }
  }

  const features = [
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: "Automated Round-Ups",
      description: "Every purchase rounds up to the nearest dollar, investing your spare change automatically."
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Diversified Crypto Portfolio",
      description: "Invest in a balanced basket of top cryptocurrencies or customize your own allocation."
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Secure & Compliant",
      description: "Bank-level security with transparent tax reporting and regulatory compliance."
    }
  ]

  const pricingTiers = [
    {
      name: "Free",
      price: "$0",
      period: "/month",
      features: ["Limited round-ups", "Basic portfolio", "Standard support"],
      popular: false
    },
    {
      name: "Plus",
      price: "$5",
      period: "/month",
      features: ["Unlimited round-ups", "Custom portfolios", "Advanced analytics", "Priority support"],
      popular: true
    },
    {
      name: "Premium",
      price: "$15",
      period: "/month",
      features: ["All Plus features", "Automated rebalancing", "Tax reporting tools", "Premium support"],
      popular: false
    }
  ]

  return (
    <div className="min-h-screen bg-bg">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-20 lg:py-32">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-text mb-6 animate-fade-in">
              Turn spare change into a <span className="text-primary">crypto portfolio</span>
            </h1>
            <p className="text-lg text-text/80 mb-8 max-w-2xl mx-auto animate-slide-up">
              Effortlessly invest your everyday purchases into cryptocurrency. 
              Round up every transaction and build wealth automatically.
            </p>
          </div>

          {/* Auth Form */}
          <div className="max-w-md mx-auto bg-surface rounded-lg shadow-card border border-border p-6">
            <div className="flex mb-6">
              <button
                onClick={() => setIsSignUp(true)}
                className={`flex-1 py-2 px-4 text-sm font-medium rounded-l-lg transition-colors duration-300 ${
                  isSignUp 
                    ? 'bg-primary text-white' 
                    : 'bg-border/20 text-text hover:bg-border/30'
                }`}
              >
                Sign Up
              </button>
              <button
                onClick={() => setIsSignUp(false)}
                className={`flex-1 py-2 px-4 text-sm font-medium rounded-r-lg transition-colors duration-300 ${
                  !isSignUp 
                    ? 'bg-primary text-white' 
                    : 'bg-border/20 text-text hover:bg-border/30'
                }`}
              >
                Sign In
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-default"
                  required
                />
              </div>
              <div>
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-default"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary flex items-center justify-center space-x-2"
              >
                <span>{loading ? 'Loading...' : isSignUp ? 'Get Started' : 'Sign In'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-semibold text-text mb-4">How it works</h2>
          <p className="text-lg text-text/80">Simple, automated investing for everyone</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card text-center animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4 text-primary">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-text mb-2">{feature.title}</h3>
              <p className="text-text/80">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing Section */}
      <div className="bg-surface/50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold text-text mb-4">Choose your plan</h2>
            <p className="text-lg text-text/80">Start free, upgrade when you're ready</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <div
                key={index}
                className={`card relative ${tier.popular ? 'ring-2 ring-primary' : ''}`}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center">
                  <h3 className="text-xl font-semibold text-text mb-2">{tier.name}</h3>
                  <div className="mb-6">
                    <span className="text-3xl font-bold text-text">{tier.price}</span>
                    <span className="text-text/60">{tier.period}</span>
                  </div>
                  
                  <ul className="space-y-3 mb-8">
                    {tier.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-sm text-text">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <button className={tier.popular ? 'btn-primary w-full' : 'btn-outline w-full'}>
                    Get Started
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-text text-surface py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">RC</span>
            </div>
            <span className="text-lg font-semibold">RoundUp Crypto</span>
          </div>
          <p className="text-surface/80 text-sm">
            © 2024 RoundUp Crypto. Turn spare change into crypto wealth.
          </p>
        </div>
      </footer>
    </div>
  )
}