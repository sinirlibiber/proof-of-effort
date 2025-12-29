'use client';

/**
 * Header Component
 * Navigation bar with wallet connection
 */

import React from 'react';
import Link from 'next/link';
import { useWallet } from '@/context/WalletContext';

export default function Header() {
  const { isConnected, displayAddress, connect, disconnect, isLoading } = useWallet();

  return (
    <header className="header">
      <div className="header-content">
        {/* Logo */}
        <Link href="/" className="logo">
          <span className="logo-icon">⚡</span>
          <span className="logo-text">Proof of Effort</span>
        </Link>

        {/* Navigation */}
        <nav className="nav">
          <Link href="/" className="nav-link">
            Home
          </Link>
          {isConnected && (
            <>
              <Link href="/create" className="nav-link">
                Create Challenge
              </Link>
              <Link href="/dashboard" className="nav-link">
                Dashboard
              </Link>
            </>
          )}
        </nav>

        {/* Wallet Button */}
        <div className="wallet-section">
          {isLoading ? (
            <button className="btn btn-secondary" disabled>
              Loading...
            </button>
          ) : isConnected ? (
            <div className="wallet-connected">
              <span className="wallet-address">{displayAddress}</span>
              <button onClick={disconnect} className="btn btn-secondary">
                Disconnect
              </button>
            </div>
          ) : (
            <button onClick={connect} className="btn btn-primary">
              Connect Wallet
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

