'use client';

/**
 * Dashboard Page
 * Shows user's active challenge, progress, and actions
 */

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useWallet } from '@/context/WalletContext';
import { formatStx } from '@/lib/wallet';
import {
  getChallenge,
  getCurrentDay,
  canCheckIn,
  isChallengeEnded,
  isChallengeSuccessful,
  checkIn,
  finalizeChallenge,
  cancelChallenge,
  Challenge,
} from '@/lib/contract';

export default function DashboardPage() {
  const { isConnected, address, connect, isLoading: walletLoading } = useWallet();
  
  // State
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [currentDay, setCurrentDay] = useState<number>(0);
  const [canDoCheckIn, setCanDoCheckIn] = useState<boolean>(false);
  const [hasEnded, setHasEnded] = useState<boolean>(false);
  const [isSuccessful, setIsSuccessful] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [txId, setTxId] = useState<string | null>(null);
  const [txType, setTxType] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  // Fetch challenge data
  const fetchChallengeData = useCallback(async () => {
    if (!address) return;
    
    setIsLoading(true);
    setError(null);

    try {
      // Fetch all data in parallel
      const [challengeData, day, canCheck, ended, successful] = await Promise.all([
        getChallenge(address),
        getCurrentDay(address),
        canCheckIn(address),
        isChallengeEnded(address),
        isChallengeSuccessful(address),
      ]);

      setChallenge(challengeData);
      setCurrentDay(day);
      setCanDoCheckIn(canCheck);
      setHasEnded(ended);
      setIsSuccessful(successful);
    } catch (err) {
      console.error('Error fetching challenge data:', err);
      setError('Failed to load challenge data. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [address]);

  // Load data on mount and when address changes
  useEffect(() => {
    if (isConnected && address) {
      fetchChallengeData();
    } else {
      setIsLoading(false);
    }
  }, [isConnected, address, fetchChallengeData]);

  // Handle check-in
  const handleCheckIn = () => {
    setTxId(null);
    setError(null);
    
    checkIn(
      (id) => {
        setTxId(id);
        setTxType('check-in');
      },
      () => {
        setError('Check-in cancelled');
      }
    );
  };

  // Handle finalize
  const handleFinalize = () => {
    setTxId(null);
    setError(null);
    
    finalizeChallenge(
      (id) => {
        setTxId(id);
        setTxType('finalize');
      },
      () => {
        setError('Finalization cancelled');
      }
    );
  };

  // Handle cancel
  const handleCancel = () => {
    if (!confirm('Are you sure you want to cancel? You will lose your staked STX.')) {
      return;
    }
    
    setTxId(null);
    setError(null);
    
    cancelChallenge(
      (id) => {
        setTxId(id);
        setTxType('cancel');
      },
      () => {
        setError('Cancellation cancelled');
      }
    );
  };

  // Loading state
  if (walletLoading || isLoading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  // Not connected state
  if (!isConnected) {
    return (
      <div className="dashboard">
        <div className="empty-state">
          <span className="empty-icon">🔗</span>
          <h2 className="empty-title">Wallet Not Connected</h2>
          <p className="empty-desc">
            Connect your Leather wallet to view your dashboard.
          </p>
          <button onClick={connect} className="btn btn-primary btn-lg">
            Connect Wallet
          </button>
        </div>
      </div>
    );
  }

  // No active challenge state
  if (!challenge || (!challenge.isActive && challenge.isFinalized)) {
    return (
      <div className="dashboard">
        <div className="dashboard-header">
          <h1 className="dashboard-title">Your Dashboard</h1>
          <p className="dashboard-subtitle">Connected: {address}</p>
        </div>

        {/* Show completed challenge info if exists */}
        {challenge && challenge.isFinalized && (
          <div className="card mb-xl">
            <div className="card-header">
              <h2 className="card-title">Previous Challenge</h2>
              <span className={`challenge-status ${challenge.checkIns >= challenge.durationDays ? 'status-completed' : 'status-ended'}`}>
                {challenge.checkIns >= challenge.durationDays ? '✅ Completed' : '❌ Failed'}
              </span>
            </div>
            
            <div className="challenge-stats">
              <div className="stat-item">
                <div className="stat-value">{challenge.durationDays}</div>
                <div className="stat-label">Days</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">{challenge.checkIns}</div>
                <div className="stat-label">Check-ins</div>
              </div>
              <div className="stat-item">
                <div className="stat-value">{formatStx(challenge.stakeAmount)}</div>
                <div className="stat-label">STX Staked</div>
              </div>
            </div>
            
            {challenge.checkIns >= challenge.durationDays && (
              <div className="nft-badge">
                <span className="nft-icon">🏆</span>
                <h3 className="nft-title">Proof of Effort Badge Earned!</h3>
                <p className="nft-details">
                  You completed {challenge.durationDays} day{challenge.durationDays !== 1 ? 's' : ''} with {challenge.checkIns} check-in{challenge.checkIns !== 1 ? 's' : ''}
                </p>
              </div>
            )}
          </div>
        )}

        <div className="empty-state">
          <span className="empty-icon">🎯</span>
          <h2 className="empty-title">No Active Challenge</h2>
          <p className="empty-desc">
            Ready to commit to a new goal? Create a challenge and stake your STX!
          </p>
          <Link href="/create" className="btn btn-accent btn-lg">
            Create a Challenge
          </Link>
        </div>
      </div>
    );
  }

  // Calculate progress
  const progressPercent = Math.min(
    Math.round((challenge.checkIns / challenge.durationDays) * 100),
    100
  );

  // Determine challenge status
  const getStatusInfo = () => {
    if (!challenge.isActive) {
      return { label: 'Ended', className: 'status-ended' };
    }
    if (hasEnded) {
      return { label: 'Awaiting Finalization', className: 'status-ended' };
    }
    return { label: 'Active', className: 'status-active' };
  };

  const statusInfo = getStatusInfo();

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <h1 className="dashboard-title">Your Dashboard</h1>
        <p className="dashboard-subtitle">Track your progress and check-in daily</p>
      </div>

      {/* Transaction Status */}
      {txId && (
        <div className="tx-status tx-success mb-xl">
          <span>✅</span>
          <div>
            <strong>{txType === 'check-in' ? 'Check-in' : txType === 'finalize' ? 'Finalization' : 'Cancellation'} submitted!</strong>
            <br />
            <a
              href={`https://explorer.stacks.co/txid/${txId}?chain=testnet`}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'inherit', textDecoration: 'underline' }}
            >
              View on Explorer →
            </a>
          </div>
        </div>
      )}

      {/* Error Status */}
      {error && (
        <div className="tx-status tx-error mb-xl">
          <span>❌</span>
          <span>{error}</span>
        </div>
      )}

      {/* Active Challenge Card */}
      <div className="challenge-card">
        {/* Header */}
        <div className="challenge-header">
          <div>
            <h2 className="card-title">Your Challenge</h2>
            <p className="card-subtitle">Day {currentDay} of {challenge.durationDays}</p>
          </div>
          <span className={`challenge-status ${statusInfo.className}`}>
            {statusInfo.label}
          </span>
        </div>

        {/* Stats */}
        <div className="challenge-stats">
          <div className="stat-item">
            <div className="stat-value">{formatStx(challenge.stakeAmount)}</div>
            <div className="stat-label">STX Staked</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">{challenge.checkIns}</div>
            <div className="stat-label">Check-ins</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">{challenge.durationDays - challenge.checkIns}</div>
            <div className="stat-label">Remaining</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">{currentDay}</div>
            <div className="stat-label">Current Day</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="progress-section">
          <div className="progress-header">
            <span>Progress</span>
            <span>{challenge.checkIns} / {challenge.durationDays} check-ins ({progressPercent}%)</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Calendar View */}
        <div style={{ marginBottom: 'var(--space-xl)' }}>
          <h4 style={{ marginBottom: 'var(--space-md)' }}>Check-in Calendar</h4>
          <div className="checkin-calendar">
            {Array.from({ length: challenge.durationDays }, (_, i) => {
              const dayNum = i + 1;
              const isChecked = dayNum <= challenge.checkIns;
              const isToday = dayNum === currentDay;
              const isFuture = dayNum > currentDay;
              const isMissed = dayNum < currentDay && dayNum > challenge.checkIns;
              
              let className = 'calendar-day';
              if (isChecked) className += ' checked';
              if (isMissed) className += ' missed';
              if (isToday) className += ' today';
              if (isFuture) className += ' future';
              
              return (
                <div key={dayNum} className={className} title={`Day ${dayNum}`}>
                  {dayNum}
                </div>
              );
            })}
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-lg)', justifyContent: 'center', marginTop: 'var(--space-md)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
              <span style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'var(--color-success)' }}></span>
              Checked
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
              <span style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'var(--color-error)', opacity: 0.5 }}></span>
              Missed
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-xs)', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
              <span style={{ width: '12px', height: '12px', borderRadius: '3px', border: '2px solid var(--color-accent)' }}></span>
              Today
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="challenge-actions">
          {/* Check-in Button */}
          {challenge.isActive && !hasEnded && (
            <button 
              onClick={handleCheckIn}
              className="btn btn-success btn-lg"
              disabled={!canDoCheckIn}
            >
              {canDoCheckIn ? '✅ Check-in Now' : '⏳ Already checked in today'}
            </button>
          )}

          {/* Finalize Button */}
          {hasEnded && challenge.isActive && (
            <button 
              onClick={handleFinalize}
              className={`btn btn-lg ${isSuccessful ? 'btn-accent' : 'btn-secondary'}`}
            >
              {isSuccessful ? '🏆 Claim Reward & NFT' : '📋 Finalize Challenge'}
            </button>
          )}

          {/* Cancel Button */}
          {challenge.isActive && !hasEnded && (
            <button 
              onClick={handleCancel}
              className="btn btn-danger"
            >
              ❌ Cancel Challenge
            </button>
          )}

          {/* Refresh Button */}
          <button 
            onClick={fetchChallengeData}
            className="btn btn-secondary"
          >
            🔄 Refresh
          </button>
        </div>

        {/* Status Messages */}
        {hasEnded && challenge.isActive && (
          <div className={`tx-status mt-lg ${isSuccessful ? 'tx-success' : 'tx-error'}`}>
            <span>{isSuccessful ? '🎉' : '😔'}</span>
            <span>
              {isSuccessful 
                ? 'Congratulations! You completed the challenge. Finalize to claim your stake and NFT!'
                : `Challenge ended. You completed ${challenge.checkIns} of ${challenge.durationDays} check-ins. Finalize to close the challenge.`
              }
            </span>
          </div>
        )}
      </div>

      {/* Info Card */}
      <div className="card">
        <h3 className="card-title">📚 Quick Guide</h3>
        <div style={{ color: 'var(--color-text-secondary)', lineHeight: 1.8 }}>
          <p><strong>Check-in:</strong> Click the check-in button once per day (~144 blocks on Stacks). You can only check-in when the current day advances.</p>
          <p className="mt-md"><strong>Finalize:</strong> After your challenge duration ends, finalize to either claim your reward (if successful) or close the challenge (if failed).</p>
          <p className="mt-md"><strong>Cancel:</strong> You can cancel anytime, but you&apos;ll forfeit your staked STX.</p>
        </div>
      </div>
    </div>
  );
}

