import React, { useState } from 'react';
import { Vote, Plus, Users, TrendingUp, Clock } from 'lucide-react';
import DAOProposalCard from '../components/DAOProposalCard';
import { usePaymentContext } from '../hooks/usePaymentContext';

export default function DAO() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [showNewProposal, setShowNewProposal] = useState(false);
  const { isConnected } = usePaymentContext();

  const mockProposals = [
    {
      id: 1,
      title: "Dispute Resolution for Claim #12345",
      description: "Review DMCA dispute claim and determine validity based on provided evidence. Claimant alleges false copyright strike.",
      type: "Claim Review",
      votesFor: 850,
      votesAgainst: 120,
      votingDeadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
      quorumRequired: 1000,
      evidenceLinks: [
        { title: "Original Stream VOD", url: "#" },
        { title: "DMCA Notice", url: "#" },
        { title: "Creator Response", url: "#" }
      ]
    },
    {
      id: 2,
      title: "Increase Insurance Pool Rewards",
      description: "Proposal to increase staking rewards for insurance pool participants from 5% to 7% APY to incentivize more participation.",
      type: "Protocol Update",
      votesFor: 2100,
      votesAgainst: 450,
      votingDeadline: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
      quorumRequired: 2000,
      evidenceLinks: []
    },
    {
      id: 3,
      title: "New Coverage Type: Platform Bans",
      description: "Add coverage for unfair platform bans and suspensions to the insurance offerings.",
      type: "Feature Request",
      votesFor: 1200,
      votesAgainst: 800,
      votingDeadline: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      quorumRequired: 1500,
      evidenceLinks: []
    }
  ];

  const daoStats = {
    totalProposals: 47,
    activeVotes: 3,
    totalMembers: 5420,
    myVotingPower: 2.4
  };

  const handleVote = async (vote, proposal) => {
    if (!isConnected) {
      alert('Please connect your wallet to vote');
      return;
    }
    
    console.log(`Voting ${vote} on proposal:`, proposal.id);
    alert(`Vote "${vote}" submitted for proposal: ${proposal.title}`);
  };

  const filteredProposals = mockProposals.filter(proposal => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'active') return new Date(proposal.votingDeadline) > new Date();
    if (activeFilter === 'closed') return new Date(proposal.votingDeadline) <= new Date();
    return true;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-display text-text-primary">DAO Governance</h1>
          <p className="text-text-secondary">
            Community-driven decision making for ClipGuard Protocol
          </p>
        </div>
        <button 
          onClick={() => setShowNewProposal(true)}
          className="btn-primary flex items-center gap-2 self-start"
        >
          <Plus className="w-5 h-5" />
          New Proposal
        </button>
      </div>

      {/* DAO Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card text-center">
          <Vote className="w-8 h-8 text-accent mx-auto mb-2" />
          <p className="text-2xl font-bold text-text-primary">{daoStats.totalProposals}</p>
          <p className="text-sm text-text-secondary">Total Proposals</p>
        </div>
        <div className="card text-center">
          <Clock className="w-8 h-8 text-primary mx-auto mb-2" />
          <p className="text-2xl font-bold text-text-primary">{daoStats.activeVotes}</p>
          <p className="text-sm text-text-secondary">Active Votes</p>
        </div>
        <div className="card text-center">
          <Users className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
          <p className="text-2xl font-bold text-text-primary">{daoStats.totalMembers.toLocaleString()}</p>
          <p className="text-sm text-text-secondary">DAO Members</p>
        </div>
        <div className="card text-center">
          <TrendingUp className="w-8 h-8 text-accent mx-auto mb-2" />
          <p className="text-2xl font-bold text-text-primary">{daoStats.myVotingPower}%</p>
          <p className="text-sm text-text-secondary">My Voting Power</p>
        </div>
      </div>

      {/* Voting Power Info */}
      <div className="card">
        <h2 className="text-heading text-text-primary mb-4">Your Voting Power</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <p className="text-sm text-text-secondary mb-2">Tokens Staked</p>
            <p className="text-xl font-bold text-accent">2,400 CGD</p>
          </div>
          <div>
            <p className="text-sm text-text-secondary mb-2">Voting Weight</p>
            <p className="text-xl font-bold text-text-primary">2.4%</p>
          </div>
        </div>
        <p className="text-sm text-text-secondary mt-4">
          Stake more CGD tokens to increase your voting power and earn governance rewards.
        </p>
        <button className="btn-secondary mt-4">
          Stake More Tokens
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto">
        {[
          { id: 'all', label: 'All Proposals' },
          { id: 'active', label: 'Active Voting' },
          { id: 'closed', label: 'Closed' }
        ].map((filter) => (
          <button
            key={filter.id}
            onClick={() => setActiveFilter(filter.id)}
            className={`px-4 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors ${
              activeFilter === filter.id
                ? 'bg-accent text-black'
                : 'bg-muted text-text-secondary hover:text-text-primary'
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Proposals */}
      <div className="space-y-6">
        {filteredProposals.map((proposal) => (
          <DAOProposalCard
            key={proposal.id}
            proposal={proposal}
            variant={new Date(proposal.votingDeadline) > new Date() ? 'open' : 'closed'}
            onVote={handleVote}
          />
        ))}
      </div>

      {/* New Proposal Modal */}
      {showNewProposal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="card max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-heading text-text-primary">Create New Proposal</h2>
              <button 
                onClick={() => setShowNewProposal(false)}
                className="text-text-muted hover:text-text-secondary"
              >
                ✕
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm text-text-secondary mb-2">Proposal Title</label>
                <input
                  type="text"
                  placeholder="Enter a clear, descriptive title..."
                  className="w-full p-3 bg-muted border border-muted rounded-md text-text-primary placeholder-text-muted focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm text-text-secondary mb-2">Proposal Type</label>
                <select className="w-full p-3 bg-muted border border-muted rounded-md text-text-primary focus:border-accent focus:outline-none">
                  <option>Claim Review</option>
                  <option>Protocol Update</option>
                  <option>Feature Request</option>
                  <option>Treasury Management</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-text-secondary mb-2">Description</label>
                <textarea
                  rows="6"
                  placeholder="Provide detailed information about your proposal..."
                  className="w-full p-3 bg-muted border border-muted rounded-md text-text-primary placeholder-text-muted focus:border-accent focus:outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-sm text-text-secondary mb-2">Supporting Evidence (Optional)</label>
                <input
                  type="url"
                  placeholder="Link to relevant documents, data, or evidence..."
                  className="w-full p-3 bg-muted border border-muted rounded-md text-text-primary placeholder-text-muted focus:border-accent focus:outline-none"
                />
              </div>

              <div className="flex gap-4">
                <button className="btn-primary flex-1">
                  Submit Proposal
                </button>
                <button 
                  onClick={() => setShowNewProposal(false)}
                  className="btn-secondary px-6"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}