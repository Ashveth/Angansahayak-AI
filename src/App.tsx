/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import AuthPage from './components/AuthPage';
import MainApp from './components/MainApp';
import { UserRole } from './types';

export default function App() {
  // Simple custom SPA routing state: 'landing' | 'auth' | 'app'
  const [screen, setScreen] = useState<'landing' | 'auth' | 'app'>('landing');
  const [userRole, setUserRole] = useState<UserRole>('Worker');
  const [language, setLanguage] = useState<'en' | 'hi' | 'mr'>('en');

  const handleLoginSuccess = (role: UserRole) => {
    setUserRole(role);
    setScreen('app');
  };

  const handleOnboardingStart = () => {
    setScreen('auth');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800" id="main-application-router">
      {screen === 'landing' && (
        <LandingPage 
          onGetStarted={handleOnboardingStart} 
          onGoToLogin={() => setScreen('auth')} 
        />
      )}

      {screen === 'auth' && (
        <AuthPage 
          onLoginSuccess={handleLoginSuccess} 
          onBackToHome={() => setScreen('landing')} 
        />
      )}

      {screen === 'app' && (
        <MainApp 
          userRole={userRole} 
          onLogout={() => setScreen('landing')}
          language={language}
          setLanguage={setLanguage}
        />
      )}
    </div>
  );
}

