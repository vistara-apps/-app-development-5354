import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Shield, Menu, X } from 'lucide-react';

export default function AppShell({ children, activeTab, setActiveTab }) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navigation = [
    { name: 'Dashboard', id: 'dashboard' },
    { name: 'Clip', id: 'clip' },
    { name: 'Insurance', id: 'insurance' },
    { name: 'DAO', id: 'dao' },
    { name: 'Marketplace', id: 'marketplace' }
  ];

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="border-b border-muted bg-surface/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-accent/20 rounded-md">
                <Shield className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-text-primary">ClipGuard DAO</h1>
                <p className="text-xs text-text-muted">Decentralized Insurance for Live Streamers</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-6">
              {navigation.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    activeTab === item.id
                      ? 'bg-accent/20 text-accent'
                      : 'text-text-secondary hover:text-text-primary hover:bg-muted/50'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </nav>

            {/* Connect Button & Mobile Menu */}
            <div className="flex items-center space-x-4">
              <div className="hidden sm:block">
                <ConnectButton />
              </div>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-text-secondary hover:text-text-primary"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-muted bg-surface">
              <div className="px-2 pt-2 pb-3 space-y-1">
                {navigation.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`block w-full text-left px-3 py-2 text-base font-medium rounded-md transition-colors ${
                      activeTab === item.id
                        ? 'bg-accent/20 text-accent'
                        : 'text-text-secondary hover:text-text-primary hover:bg-muted/50'
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
                <div className="pt-2 border-t border-muted mt-3">
                  <ConnectButton />
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}