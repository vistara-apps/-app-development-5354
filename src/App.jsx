import React, { useState } from 'react';
import AppShell from './components/AppShell';
import Dashboard from './pages/Dashboard';
import ClipTool from './pages/ClipTool';
import Insurance from './pages/Insurance';
import DAO from './pages/DAO';
import Marketplace from './pages/Marketplace';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'clip':
        return <ClipTool />;
      case 'insurance':
        return <Insurance />;
      case 'dao':
        return <DAO />;
      case 'marketplace':
        return <Marketplace />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppShell activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </AppShell>
  );
}

export default App;