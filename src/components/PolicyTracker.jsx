import React from 'react';
import { Shield, AlertTriangle, CheckCircle, Clock, DollarSign } from 'lucide-react';
import { clsx } from 'clsx';

export default function PolicyTracker({ policy, variant = 'active' }) {
  const getStatusIcon = () => {
    switch (variant) {
      case 'active':
        return <Shield className="w-5 h-5 text-accent" />;
      case 'expired':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case 'underReview':
        return <Clock className="w-5 h-5 text-primary" />;
      default:
        return <Shield className="w-5 h-5 text-text-muted" />;
    }
  };

  const getStatusColor = () => {
    switch (variant) {
      case 'active':
        return 'text-accent';
      case 'expired':
        return 'text-yellow-500';
      case 'underReview':
        return 'text-primary';
      default:
        return 'text-text-muted';
    }
  };

  const getStatusText = () => {
    switch (variant) {
      case 'active':
        return 'Active';
      case 'expired':
        return 'Expired';
      case 'underReview':
        return 'Under Review';
      default:
        return 'Unknown';
    }
  };

  const daysRemaining = policy?.endDate ? 
    Math.max(0, Math.ceil((new Date(policy.endDate) - new Date()) / (1000 * 60 * 60 * 24))) : 0;

  return (
    <div className="card">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          {getStatusIcon()}
          <div>
            <h3 className="text-heading text-text-primary">
              {policy?.coverageType || 'Copyright Protection'}
            </h3>
            <p className={clsx('text-sm', getStatusColor())}>
              {getStatusText()}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-text-secondary">Policy ID</p>
          <p className="text-xs text-text-muted font-mono">
            {policy?.policyID || '#12345678'}
          </p>
        </div>
      </div>

      {/* Coverage Details */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-sm text-text-secondary mb-1">Coverage Amount</p>
          <p className="text-lg font-semibold text-text-primary">
            ${policy?.coverageAmount?.toLocaleString() || '10,000'}
          </p>
        </div>
        <div>
          <p className="text-sm text-text-secondary mb-1">Premium Paid</p>
          <p className="text-lg font-semibold text-text-primary">
            ${policy?.premiumAmount?.toFixed(2) || '50.00'}
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      {variant === 'active' && (
        <div className="mb-4">
          <div className="flex justify-between text-sm text-text-secondary mb-2">
            <span>Coverage Period</span>
            <span>{daysRemaining} days remaining</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-accent h-2 rounded-full transition-all duration-500"
              style={{ 
                width: `${Math.max(10, (daysRemaining / 365) * 100)}%` 
              }}
            />
          </div>
        </div>
      )}

      {/* Claims History */}
      {policy?.claims && policy.claims.length > 0 && (
        <div className="border-t border-muted pt-4">
          <h4 className="text-sm font-semibold text-text-primary mb-2">Recent Claims</h4>
          <div className="space-y-2">
            {policy.claims.slice(0, 2).map((claim, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">
                  {claim.type || 'DMCA Dispute'}
                </span>
                <span className={clsx(
                  'flex items-center gap-1',
                  claim.status === 'approved' ? 'text-accent' :
                  claim.status === 'pending' ? 'text-yellow-500' : 'text-red-500'
                )}>
                  {claim.status === 'approved' && <CheckCircle className="w-3 h-3" />}
                  {claim.status === 'pending' && <Clock className="w-3 h-3" />}
                  {claim.status || 'Pending'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-2 pt-4">
        {variant === 'active' && (
          <>
            <button className="btn-primary flex-1 flex items-center justify-center gap-2 text-sm">
              <DollarSign className="w-4 h-4" />
              File Claim
            </button>
            <button className="btn-secondary px-4 text-sm">
              Extend
            </button>
          </>
        )}
        {variant === 'expired' && (
          <button className="btn-primary w-full text-sm">
            Renew Policy
          </button>
        )}
        {variant === 'underReview' && (
          <button className="btn-secondary w-full text-sm" disabled>
            Review in Progress
          </button>
        )}
      </div>
    </div>
  );
}