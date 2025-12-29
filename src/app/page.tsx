'use client';

/**
 * Landing Page
 * Hero section with app introduction and features
 */

import React from 'react';
import Link from 'next/link';
import { useWallet } from '@/context/WalletContext';

export default function LandingPage() {
  const { isConnected, connect } = useWallet();

  return (
    <div className="landing">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content animate-fade-in">
          {/* Badge */}
          <div className="hero-badge">
            <span>⚡</span>
            <span>Built on Stacks</span>
          </div>

          {/* Title */}
          <h1 className="hero-title">
            Stake Your Commitment,<br />
            Earn Your Achievement
          </h1>

          {/* Subtitle */}
          <p className="hero-subtitle">
            Proof of Effort helps you build habits by putting skin in the game. 
            Stake STX, check-in daily, and earn exclusive NFT badges for completing your challenges.
          </p>

          {/* Actions */}
          <div className="hero-actions">
            {isConnected ? (
              <>
                <Link href="/create" className="btn btn-accent btn-lg">
                  🚀 Start a Challenge
                </Link>
                <Link href="/dashboard" className="btn btn-secondary btn-lg">
                  📊 View Dashboard
                </Link>
              </>
            ) : (
              <>
                <button onClick={connect} className="btn btn-accent btn-lg">
                  🔗 Connect Leather Wallet
                </button>
                <a 
                  href="https://leather.io" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-lg"
                >
                  Get Leather Wallet
                </a>
              </>
            )}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="features">
        <h2 className="features-title">How It Works</h2>
        
        <div className="features-grid">
          <div className="card feature-card">
            <span className="feature-icon">💎</span>
            <h3 className="feature-title">1. Stake STX</h3>
            <p className="feature-desc">
              Create a challenge by staking STX tokens. Choose your duration (1-30 days) 
              and put your commitment on the blockchain.
            </p>
          </div>

          <div className="card feature-card">
            <span className="feature-icon">✅</span>
            <h3 className="feature-title">2. Daily Check-ins</h3>
            <p className="feature-desc">
              Check-in once per day to prove your effort. Miss a day? 
              Your progress takes a hit. Stay consistent to succeed.
            </p>
          </div>

          <div className="card feature-card">
            <span className="feature-icon">🏆</span>
            <h3 className="feature-title">3. Earn Rewards</h3>
            <p className="feature-desc">
              Complete all check-ins to get your stake back plus an exclusive 
              Proof of Effort NFT badge. Fail? Your stake is burned.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="features">
        <h2 className="features-title">Why Proof of Effort?</h2>
        
        <div className="features-grid">
          <div className="card feature-card">
            <span className="feature-icon">🔐</span>
            <h3 className="feature-title">Skin in the Game</h3>
            <p className="feature-desc">
              Financial commitment makes you accountable. When real value is at stake, 
              you're more likely to follow through.
            </p>
          </div>

          <div className="card feature-card">
            <span className="feature-icon">⛓️</span>
            <h3 className="feature-title">On-Chain Proof</h3>
            <p className="feature-desc">
              Every challenge and check-in is recorded on the Stacks blockchain. 
              Your achievements are permanent and verifiable.
            </p>
          </div>

          <div className="card feature-card">
            <span className="feature-icon">🎖️</span>
            <h3 className="feature-title">NFT Badges</h3>
            <p className="feature-desc">
              Successful completions earn you unique NFT badges. 
              Build your collection and show off your dedication.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="hero" style={{ paddingTop: '2rem' }}>
        <div className="hero-content">
          <h2 className="hero-title" style={{ fontSize: '2rem' }}>
            Ready to Prove Your Effort?
          </h2>
          <p className="hero-subtitle">
            Join the community of achievers who back their goals with real commitment.
          </p>
          <div className="hero-actions">
            {isConnected ? (
              <Link href="/create" className="btn btn-primary btn-lg">
                Create Your First Challenge
              </Link>
            ) : (
              <button onClick={connect} className="btn btn-primary btn-lg">
                Connect Wallet to Begin
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

