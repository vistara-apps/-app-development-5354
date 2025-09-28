import React from 'react';
import { Vote, Clock, CheckCircle, XCircle, Users } from 'lucide-react';
import { clsx } from 'clsx';

export default function DAOProposalCard({ proposal, variant = 'open', onVote }) {
  const isOpen = variant === 'open';
  const timeRemaining = proposal?.votingDeadline ? 
    Math.max(0, Math.ceil((new Date(proposal.votingDeadline) - new Date()) / (1000 * 60 * 60 * 24))) : 0;
  
  const totalVotes = (proposal?.votesFor || 0) + (proposal?.votesAgainst || 0);
  const forPercentage = totalVotes > 0 ? (proposal?.votesFor || 0) / totalVotes * 100 : 0;

  return (
    <div className="card">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Vote className="w-5 h-5 text-accent" />
            <span className={clsx(
              'text-xs px-2 py-1 rounded-full',
              isOpen ? 'bg-accent/20 text-accent' : 'bg-muted text-text-secondary'
            )}>
              {isOpen ? 'Active' : 'Closed'}
            </span>
          </div>
          <h3 className="text-heading text-text-primary mb-1">
            {proposal?.title || 'Dispute Resolution for Claim #12345'}
          </h3>
          <p className="text-sm text-text-secondary">
            {proposal?.description || 'Review DMCA dispute claim and determine validity based on provided evidence.'}
          </p>
        </div>
      </div>

      {/* Voting Progress */}
      <div className="mb-4">
        <div className="flex justify-between text-sm text-text-secondary mb-2">
          <span>Voting Progress</span>
          <span>{totalVotes} votes cast</span>
        </div>
        
        {/* Vote Bar */}
        <div className="relative w-full bg-muted rounded-full h-3 mb-2">
          <div 
            className="bg-accent h-3 rounded-full transition-all duration-500"
            style={{ width: `${forPercentage}%` }}
          />
          {totalVotes > 0 && (
            <div 
              className="absolute top-0 right-0 bg-red-500 h-3 rounded-r-full"
              style={{ width: `${100 - forPercentage}%` }}
            />
          )}
        </div>

        {/* Vote Counts */}
        <div className="flex justify-between text-sm">
          <span className="text-accent">
            For: {proposal?.votesFor || 0} ({forPercentage.toFixed(1)}%)
          </span>
          <span className="text-red-500">
            Against: {proposal?.votesAgainst || 0} ({(100 - forPercentage).toFixed(1)}%)
          </span>
        </div>
      </div>

      {/* Metadata */}
      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
        <div>
          <p className="text-text-secondary">Proposal Type</p>
          <p className="text-text-primary font-medium">
            {proposal?.type || 'Claim Review'}
          </p>
        </div>
        <div>
          <p className="text-text-secondary">Quorum Required</p>
          <p className="text-text-primary font-medium">
            {proposal?.quorumRequired || '100'} votes
          </p>
        </div>
      </div>

      {/* Time Remaining */}
      {isOpen && (
        <div className="flex items-center gap-2 mb-4 p-3 bg-muted/50 rounded-md">
          <Clock className="w-4 h-4 text-yellow-500" />
          <span className="text-sm text-text-secondary">
            {timeRemaining > 0 ? `${timeRemaining} days remaining` : 'Voting ended'}
          </span>
        </div>
      )}

      {/* Evidence Links */}
      {proposal?.evidenceLinks && proposal.evidenceLinks.length > 0 && (
        <div className="mb-4">
          <p className="text-sm text-text-secondary mb-2">Evidence</p>
          <div className="space-y-1">
            {proposal.evidenceLinks.map((link, index) => (
              <a 
                key={index}
                href={link.url}
                className="text-sm text-accent hover:text-accent/80 block truncate"
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.title || `Evidence ${index + 1}`}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Voting Actions */}
      {isOpen && timeRemaining > 0 ? (
        <div className="flex gap-2">
          <button 
            onClick={() => onVote?.('for', proposal)}
            className="btn-primary flex-1 flex items-center justify-center gap-2 text-sm"
          >
            <CheckCircle className="w-4 h-4" />
            Vote For
          </button>
          <button 
            onClick={() => onVote?.('against', proposal)}
            className="btn-secondary flex-1 flex items-center justify-center gap-2 text-sm"
          >
            <XCircle className="w-4 h-4" />
            Vote Against
          </button>
        </div>
      ) : (
        <div className="text-center py-3 text-text-secondary">
          <Users className="w-5 h-5 mx-auto mb-1" />
          <p className="text-sm">
            {variant === 'closed' ? 'Voting has ended' : 'Proposal resolved'}
          </p>
        </div>
      )}
    </div>
  );
}