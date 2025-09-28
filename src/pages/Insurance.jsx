import React, { useState } from 'react';
import { Shield, Plus, DollarSign, Calendar, AlertCircle } from 'lucide-react';
import PolicyTracker from '../components/PolicyTracker';
import { usePaymentContext } from '../hooks/usePaymentContext';

export default function Insurance() {
  const [showNewPolicy, setShowNewPolicy] = useState(false);
  const [policyForm, setPolicyForm] = useState({
    coverageType: 'copyright',
    coverageAmount: 10000,
    duration: 12,
    autoRenew: false
  });
  const [paymentPending, setPaymentPending] = useState(false);
  
  const { createSession, isConnected } = usePaymentContext();

  const mockPolicies = [
    {
      policyID: "POL123456",
      coverageType: "Copyright Protection",
      coverageAmount: 10000,
      premiumAmount: 50.00,
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      claims: []
    },
    {
      policyID: "POL789012",
      coverageType: "DMCA Defense",
      coverageAmount: 5000,
      premiumAmount: 25.00,
      endDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      claims: [
        { type: "False DMCA", status: "approved" }
      ]
    }
  ];

  const calculatePremium = () => {
    const baseRate = 0.005; // 0.5% of coverage amount
    const durationMultiplier = policyForm.duration / 12;
    return (policyForm.coverageAmount * baseRate * durationMultiplier).toFixed(2);
  };

  const handlePurchasePolicy = async () => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    setPaymentPending(true);
    try {
      const premium = calculatePremium();
      await createSession(`$${premium}`);
      alert('Policy purchased successfully!');
      setShowNewPolicy(false);
      setPolicyForm({
        coverageType: 'copyright',
        coverageAmount: 10000,
        duration: 12,
        autoRenew: false
      });
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setPaymentPending(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-display text-text-primary">Insurance Policies</h1>
          <p className="text-text-secondary">
            Protect your content with community-backed insurance
          </p>
        </div>
        <button 
          onClick={() => setShowNewPolicy(true)}
          className="btn-primary flex items-center gap-2 self-start"
        >
          <Plus className="w-5 h-5" />
          New Policy
        </button>
      </div>

      {/* Insurance Overview */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="card text-center">
          <Shield className="w-8 h-8 text-accent mx-auto mb-2" />
          <p className="text-2xl font-bold text-text-primary">2</p>
          <p className="text-sm text-text-secondary">Active Policies</p>
        </div>
        <div className="card text-center">
          <DollarSign className="w-8 h-8 text-primary mx-auto mb-2" />
          <p className="text-2xl font-bold text-text-primary">$15K</p>
          <p className="text-sm text-text-secondary">Total Coverage</p>
        </div>
        <div className="card text-center">
          <Calendar className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
          <p className="text-2xl font-bold text-text-primary">30</p>
          <p className="text-sm text-text-secondary">Days to Renewal</p>
        </div>
      </div>

      {/* New Policy Form */}
      {showNewPolicy && (
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-heading text-text-primary">Purchase New Policy</h2>
            <button 
              onClick={() => setShowNewPolicy(false)}
              className="text-text-muted hover:text-text-secondary"
            >
              ✕
            </button>
          </div>

          <div className="space-y-6">
            {/* Coverage Type */}
            <div>
              <label className="block text-sm text-text-secondary mb-2">Coverage Type</label>
              <select 
                value={policyForm.coverageType}
                onChange={(e) => setPolicyForm({...policyForm, coverageType: e.target.value})}
                className="w-full p-3 bg-muted border border-muted rounded-md text-text-primary focus:border-accent focus:outline-none"
              >
                <option value="copyright">Copyright Protection</option>
                <option value="dmca">DMCA Defense</option>
                <option value="comprehensive">Comprehensive Coverage</option>
              </select>
            </div>

            {/* Coverage Amount */}
            <div>
              <label className="block text-sm text-text-secondary mb-2">Coverage Amount</label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-muted" />
                <input
                  type="number"
                  value={policyForm.coverageAmount}
                  onChange={(e) => setPolicyForm({...policyForm, coverageAmount: parseInt(e.target.value)})}
                  className="w-full pl-10 pr-4 py-3 bg-muted border border-muted rounded-md text-text-primary focus:border-accent focus:outline-none"
                  min="1000"
                  max="100000"
                  step="1000"
                />
              </div>
            </div>

            {/* Duration */}
            <div>
              <label className="block text-sm text-text-secondary mb-2">Duration (months)</label>
              <select 
                value={policyForm.duration}
                onChange={(e) => setPolicyForm({...policyForm, duration: parseInt(e.target.value)})}
                className="w-full p-3 bg-muted border border-muted rounded-md text-text-primary focus:border-accent focus:outline-none"
              >
                <option value="3">3 months</option>
                <option value="6">6 months</option>
                <option value="12">12 months</option>
                <option value="24">24 months</option>
              </select>
            </div>

            {/* Auto Renewal */}
            <div className="flex items-center gap-3">
              <input 
                type="checkbox" 
                id="autoRenew"
                checked={policyForm.autoRenew}
                onChange={(e) => setPolicyForm({...policyForm, autoRenew: e.target.checked})}
                className="w-4 h-4 text-accent"
              />
              <label htmlFor="autoRenew" className="text-text-primary">
                Auto-renew policy
              </label>
            </div>

            {/* Premium Calculation */}
            <div className="p-4 bg-accent/10 border border-accent/20 rounded-md">
              <div className="flex justify-between items-center">
                <span className="text-text-primary font-medium">Premium Cost:</span>
                <span className="text-xl font-bold text-accent">${calculatePremium()}</span>
              </div>
              <p className="text-sm text-text-secondary mt-1">
                Paid via smart contract • Community-backed insurance pool
              </p>
            </div>

            {/* Warning */}
            <div className="flex gap-3 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-md">
              <AlertCircle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-text-primary font-medium">Important Notice</p>
                <p className="text-sm text-text-secondary">
                  Policy claims are reviewed by the DAO. Ensure you have proper evidence and documentation.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <button 
                onClick={handlePurchasePolicy}
                disabled={paymentPending || !isConnected}
                className="btn-primary flex-1 flex items-center justify-center gap-2"
              >
                <Shield className="w-5 h-5" />
                {paymentPending ? 'Processing Payment...' : 'Purchase Policy'}
              </button>
              <button 
                onClick={() => setShowNewPolicy(false)}
                className="btn-secondary px-6"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Current Policies */}
      <div>
        <h2 className="text-heading text-text-primary mb-6">Your Policies</h2>
        <div className="grid lg:grid-cols-2 gap-6">
          {mockPolicies.map((policy, index) => (
            <PolicyTracker 
              key={policy.policyID}
              policy={policy}
              variant={index === 0 ? 'active' : 'expired'}
            />
          ))}
        </div>
      </div>
    </div>
  );
}