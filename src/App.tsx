import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { Portfolio } from './components/Portfolio';
import { Settings } from './components/Settings';
import { Onboarding } from './components/Onboarding';
import { AppProvider } from './context/AppContext';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);

  useEffect(() => {
    // Check for existing session
    const authData = localStorage.getItem('roundup-auth');
    const onboardingData = localStorage.getItem('roundup-onboarding');
    
    if (authData) {
      setIsAuthenticated(true);
    }
    
    if (onboardingData) {
      setHasCompletedOnboarding(true);
    }
  }, []);

  if (!isAuthenticated || !hasCompletedOnboarding) {
    return (
      <AppProvider>
        <div className="min-h-screen bg-bg">
          <Onboarding 
            onComplete={() => {
              setIsAuthenticated(true);
              setHasCompletedOnboarding(true);
              localStorage.setItem('roundup-auth', 'true');
              localStorage.setItem('roundup-onboarding', 'true');
            }}
          />
        </div>
      </AppProvider>
    );
  }

  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-bg">
          <Header />
          <main className="pt-16">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;