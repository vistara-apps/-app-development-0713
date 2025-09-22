import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { TrendingUp, Home, PieChart, Settings } from 'lucide-react';

export const Header: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: Home, label: 'Dashboard' },
    { path: '/portfolio', icon: PieChart, label: 'Portfolio' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 bg-surface border-b border-border z-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <span className="text-headline font-bold hidden sm:block">RoundUp Crypto</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-1">
            {navItems.map(({ path, icon: Icon, label }) => (
              <Link
                key={path}
                to={path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === path
                    ? 'bg-primary text-white'
                    : 'text-text hover:text-primary hover:bg-primary/10'
                }`}
              >
                <span className="flex items-center space-x-2">
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </span>
              </Link>
            ))}
          </nav>

          {/* Mobile Navigation */}
          <nav className="flex md:hidden space-x-1">
            {navItems.map(({ path, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={`p-2 rounded-md transition-colors ${
                  location.pathname === path
                    ? 'bg-primary text-white'
                    : 'text-text hover:text-primary hover:bg-primary/10'
                }`}
              >
                <Icon className="w-5 h-5" />
              </Link>
            ))}
          </nav>

          {/* Wallet Connection */}
          <div className="hidden sm:block">
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
};