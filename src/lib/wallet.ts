/**
 * Wallet Connection Logic for Leather Wallet
 * Handles connecting, disconnecting, and managing wallet state
 */

import { AppConfig, UserSession, showConnect } from '@stacks/connect';
import { StacksTestnet, StacksMainnet } from '@stacks/network';

// App configuration for Stacks Connect
const appConfig = new AppConfig(['store_write', 'publish_data']);

// User session instance
export const userSession = new UserSession({ appConfig });

// Network configuration (using testnet for development)
export const network = new StacksTestnet();
// For mainnet: export const network = new StacksMainnet();

// Contract address (update this after deploying your contract)
export const CONTRACT_ADDRESS = 'ST1PQHQKV0RJXZFY1DGX8MNSNYVE3VGZJSRTPGZGM';
export const CONTRACT_NAME = 'proof-of-effort';

/**
 * Connect to Leather Wallet
 * Opens the Leather wallet popup for user authentication
 */
export function connectWallet(onFinish?: () => void): void {
  showConnect({
    appDetails: {
      name: 'Proof of Effort',
      icon: '/logo.svg',
    },
    redirectTo: '/',
    onFinish: () => {
      // Callback after successful connection
      if (onFinish) onFinish();
      window.location.reload();
    },
    userSession,
  });
}

/**
 * Disconnect wallet
 * Signs the user out and clears session
 */
export function disconnectWallet(): void {
  userSession.signUserOut();
  window.location.reload();
}

/**
 * Check if user is signed in
 */
export function isUserSignedIn(): boolean {
  return userSession.isUserSignedIn();
}

/**
 * Get user's STX address
 * Returns the testnet address by default
 */
export function getUserAddress(): string | null {
  if (!isUserSignedIn()) return null;
  
  const userData = userSession.loadUserData();
  // Use testnet address for development
  return userData.profile?.stxAddress?.testnet || null;
}

/**
 * Get user's mainnet STX address
 */
export function getUserMainnetAddress(): string | null {
  if (!isUserSignedIn()) return null;
  
  const userData = userSession.loadUserData();
  return userData.profile?.stxAddress?.mainnet || null;
}

/**
 * Get user data
 */
export function getUserData() {
  if (!isUserSignedIn()) return null;
  return userSession.loadUserData();
}

/**
 * Format STX amount from microSTX
 * 1 STX = 1,000,000 microSTX
 */
export function formatStx(microStx: number | bigint): string {
  const stx = Number(microStx) / 1_000_000;
  return stx.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 6,
  });
}

/**
 * Convert STX to microSTX
 */
export function stxToMicroStx(stx: number): number {
  return Math.floor(stx * 1_000_000);
}

/**
 * Truncate address for display
 */
export function truncateAddress(address: string, chars = 4): string {
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`;
}

