'use client';

/**
 * Wallet Context Provider
 * Manages wallet state across the application
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  userSession,
  connectWallet,
  disconnectWallet,
  isUserSignedIn,
  getUserAddress,
  getUserData,
  truncateAddress,
} from '@/lib/wallet';

// ============================================
// TYPES
// ============================================

interface WalletContextType {
  isConnected: boolean;
  address: string | null;
  displayAddress: string | null;
  userData: any;
  connect: () => void;
  disconnect: () => void;
  isLoading: boolean;
}

// ============================================
// CONTEXT
// ============================================

const WalletContext = createContext<WalletContextType | undefined>(undefined);

// ============================================
// PROVIDER
// ============================================

interface WalletProviderProps {
  children: ReactNode;
}

export function WalletProvider({ children }: WalletProviderProps) {
  const [isConnected, setIsConnected] = useState(false);
  const [address, setAddress] = useState<string | null>(null);
  const [userData, setUserData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check authentication status on mount
  useEffect(() => {
    const checkAuth = () => {
      if (userSession.isSignInPending()) {
        userSession.handlePendingSignIn().then(() => {
          updateWalletState();
        });
      } else {
        updateWalletState();
      }
    };

    checkAuth();
  }, []);

  // Update wallet state
  const updateWalletState = () => {
    const signedIn = isUserSignedIn();
    setIsConnected(signedIn);
    
    if (signedIn) {
      setAddress(getUserAddress());
      setUserData(getUserData());
    } else {
      setAddress(null);
      setUserData(null);
    }
    
    setIsLoading(false);
  };

  // Connect wallet handler
  const connect = () => {
    connectWallet(() => {
      updateWalletState();
    });
  };

  // Disconnect wallet handler
  const disconnect = () => {
    disconnectWallet();
  };

  // Compute display address
  const displayAddress = address ? truncateAddress(address) : null;

  const value: WalletContextType = {
    isConnected,
    address,
    displayAddress,
    userData,
    connect,
    disconnect,
    isLoading,
  };

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
}

// ============================================
// HOOK
// ============================================

export function useWallet(): WalletContextType {
  const context = useContext(WalletContext);
  
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  
  return context;
}

