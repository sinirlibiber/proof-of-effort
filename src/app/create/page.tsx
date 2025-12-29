'use client';

/**
 * Create Challenge Page
 * Form to create a new challenge with stake
 */

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useWallet } from '@/context/WalletContext';
import { createChallenge } from '@/lib/contract';

export default function CreateChallengePage() {
  const router = useRouter();
  const { isConnected, connect, isLoading } = useWallet();
  
  // Form state
  const [duration, setDuration] = useState<number>(7);
  const [stakeAmount, setStakeAmount] = useState<number>(10);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [txId, setTxId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    // Validate inputs
    if (duration < 1 || duration > 30) {
      setError('Duration must be between 1 and 30 days');
      setIsSubmitting(false);
      return;
    }

    if (stakeAmount < 1) {
      setError('Stake amount must be at least 1 STX');
      setIsSubmitting(false);
      return;
    }

    // Call contract
    createChallenge(
      duration,
      stakeAmount,
      (txId) => {
        setTxId(txId);
        setIsSubmitting(false);
      },
      () => {
        setIsSubmitting(false);
        setError('Transaction cancelled');
      }
    );
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
      </div>
    );
  }

  // Not connected state
  if (!isConnected) {
    return (
      <div className="create-page">
        <div className="empty-state">
          <span className="empty-icon">🔗</span>
          <h2 className="empty-title">Wallet Not Connected</h2>
          <p className="empty-desc">
            Connect your Leather wallet to create a challenge.
          </p>
          <button onClick={connect} className="btn btn-primary btn-lg">
            Connect Wallet
          </button>
        </div>
      </div>
    );
  }

  // Transaction submitted state
  if (txId) {
    return (
      <div className="create-page">
        <div className="card" style={{ textAlign: 'center' }}>
          <span style={{ fontSize: '4rem', display: 'block', marginBottom: '1rem' }}>🎉</span>
          <h2 className="card-title">Challenge Created!</h2>
          <p className="card-subtitle mb-lg">
            Your transaction has been submitted to the blockchain.
          </p>
          
          <div className="tx-status tx-pending">
            <span>⏳</span>
            <span>Transaction pending confirmation...</span>
          </div>
          
          <p className="text-muted mt-lg" style={{ fontSize: '0.85rem', wordBreak: 'break-all' }}>
            TX ID: {txId}
          </p>
          
          <div className="mt-xl" style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <a
              href={`https://explorer.stacks.co/txid/${txId}?chain=testnet`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              View on Explorer
            </a>
            <Link href="/dashboard" className="btn btn-primary">
              Go to Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="create-page">
      {/* Header */}
      <div className="create-header">
        <h1 className="create-title">Create a Challenge</h1>
        <p className="create-subtitle">
          Stake STX tokens and commit to daily check-ins. Complete your challenge to get your stake back plus an NFT badge!
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="card">
        {/* Duration Input */}
        <div className="form-group">
          <label className="form-label">Challenge Duration</label>
          <input
            type="number"
            className="form-input"
            value={duration}
            onChange={(e) => setDuration(parseInt(e.target.value) || 1)}
            min={1}
            max={30}
            required
          />
          <p className="form-hint">
            Choose between 1 and 30 days. You must check-in once per day for the entire duration.
          </p>
        </div>

        {/* Stake Amount Input */}
        <div className="form-group">
          <label className="form-label">Stake Amount (STX)</label>
          <input
            type="number"
            className="form-input"
            value={stakeAmount}
            onChange={(e) => setStakeAmount(parseFloat(e.target.value) || 1)}
            min={1}
            step={0.1}
            required
          />
          <p className="form-hint">
            Minimum 1 STX. This amount will be locked until you complete or fail the challenge.
          </p>
        </div>

        {/* Stake Preview */}
        <div className="stake-preview">
          <p className="stake-label">You are staking</p>
          <p>
            <span className="stake-amount">{stakeAmount}</span>
            <span className="stake-unit">STX</span>
          </p>
          <p className="text-muted mt-md">
            for {duration} day{duration !== 1 ? 's' : ''} ({duration} check-in{duration !== 1 ? 's' : ''} required)
          </p>
        </div>

        {/* Rules */}
        <div className="card" style={{ background: 'var(--color-bg-secondary)', marginBottom: 'var(--space-xl)' }}>
          <h4 style={{ marginBottom: 'var(--space-md)' }}>📋 Challenge Rules</h4>
          <ul style={{ color: 'var(--color-text-secondary)', paddingLeft: '1.5rem' }}>
            <li style={{ marginBottom: '0.5rem' }}>Check-in once per day (every ~144 Stacks blocks)</li>
            <li style={{ marginBottom: '0.5rem' }}>Complete all check-ins to succeed</li>
            <li style={{ marginBottom: '0.5rem' }}>Success = Stake returned + NFT badge minted</li>
            <li>Failure = Stake is burned (forfeited)</li>
          </ul>
        </div>

        {/* Error Message */}
        {error && (
          <div className="tx-status tx-error mb-lg">
            <span>❌</span>
            <span>{error}</span>
          </div>
        )}

        {/* Submit Button */}
        <button 
          type="submit" 
          className="btn btn-accent btn-lg" 
          style={{ width: '100%' }}
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Submitting...' : '🚀 Create Challenge'}
        </button>

        <p className="text-center text-muted mt-md" style={{ fontSize: '0.85rem' }}>
          This will open your Leather wallet to confirm the transaction.
        </p>
      </form>
    </div>
  );
}

