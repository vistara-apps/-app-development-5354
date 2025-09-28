import React from 'react';
import { TrendingUp, Shield, DollarSign, Users, Plus, Eye } from 'lucide-react';
import ClipCard from '../components/ClipCard';
import PolicyTracker from '../components/PolicyTracker';

export default function Dashboard() {
  // Mock data
  const stats = {
    totalClips: 42,
    activePolicy: 1,
    monthlyRevenue: 1250.00,
    daoVotingPower: 2.4
  };

  const recentClips = [
    {
      id: 1,
      title: "Epic Gaming Moment #1",
      streamerUsername: "streamer1",
      createdAt: new Date().toISOString(),
      thumbnailURL: null,
      startTime: 120,
      endTime: 180,
      isLicensed: true,
      isInsured: true,
      category: "Gaming",
      views: 1234,
      revenue: 45.60
    },
    {
      id: 2,
      title: "Funny Reaction Compilation",
      streamerUsername: "streamer1",
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      thumbnailURL: null,
      startTime: 60,
      endTime: 120,
      isLicensed: false,
      isInsured: true,
      category: "Entertainment",
      views: 856,
      revenue: 0
    }
  ];

  const activePolicy = {
    policyID: "POL123456",
    coverageType: "Copyright Protection",
    coverageAmount: 10000,
    premiumAmount: 50.00,
    endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    claims: []
  };

  const handleClipAction = (action, clip) => {
    console.log(`${action} action for clip:`, clip.id);
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <h1 className="text-display text-text-primary">
          Welcome to ClipGuard DAO
        </h1>
        <p className="text-lg text-text-secondary max-w-2xl mx-auto">
          Protect your stream, monetize your clips, insured by the community.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card text-center">
          <Eye className="w-8 h-8 text-accent mx-auto mb-2" />
          <p className="text-2xl font-bold text-text-primary">{stats.totalClips}</p>
          <p className="text-sm text-text-secondary">Total Clips</p>
        </div>
        <div className="card text-center">
          <Shield className="w-8 h-8 text-primary mx-auto mb-2" />
          <p className="text-2xl font-bold text-text-primary">{stats.activePolicy}</p>
          <p className="text-sm text-text-secondary">Active Policy</p>
        </div>
        <div className="card text-center">
          <DollarSign className="w-8 h-8 text-accent mx-auto mb-2" />
          <p className="text-2xl font-bold text-text-primary">${stats.monthlyRevenue}</p>
          <p className="text-sm text-text-secondary">Monthly Revenue</p>
        </div>
        <div className="card text-center">
          <Users className="w-8 h-8 text-primary mx-auto mb-2" />
          <p className="text-2xl font-bold text-text-primary">{stats.daoVotingPower}%</p>
          <p className="text-sm text-text-secondary">DAO Voting Power</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-heading text-text-primary mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <button className="btn-primary flex items-center justify-center gap-2 text-sm">
            <Plus className="w-4 h-4" />
            Create Clip
          </button>
          <button className="btn-secondary flex items-center justify-center gap-2 text-sm">
            <Shield className="w-4 h-4" />
            Buy Insurance
          </button>
          <button className="btn-secondary flex items-center justify-center gap-2 text-sm">
            <Users className="w-4 h-4" />
            Vote on Proposal
          </button>
          <button className="btn-secondary flex items-center justify-center gap-2 text-sm">
            <TrendingUp className="w-4 h-4" />
            View Analytics
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Recent Clips */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-heading text-text-primary">Recent Clips</h2>
            <button className="text-accent hover:text-accent/80 text-sm">
              View All
            </button>
          </div>
          <div className="grid gap-4">
            {recentClips.map((clip) => (
              <ClipCard 
                key={clip.id} 
                clip={clip} 
                onAction={handleClipAction}
              />
            ))}
          </div>
        </div>

        {/* Insurance Status */}
        <div className="space-y-6">
          <h2 className="text-heading text-text-primary">Insurance Status</h2>
          <PolicyTracker policy={activePolicy} variant="active" />
        </div>
      </div>
    </div>
  );
}