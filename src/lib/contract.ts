/**
 * Smart Contract Interaction Functions
 * Handles all interactions with the Proof of Effort contract
 */

import {
  openContractCall,
  ContractCallOptions,
} from '@stacks/connect';
import {
  callReadOnlyFunction,
  cvToJSON,
  uintCV,
  principalCV,
  ClarityValue,
} from '@stacks/transactions';
import {
  userSession,
  network,
  CONTRACT_ADDRESS,
  CONTRACT_NAME,
  stxToMicroStx,
} from './wallet';

// ============================================
// TYPE DEFINITIONS
// ============================================

export interface Challenge {
  stakeAmount: number;
  startBlock: number;
  durationDays: number;
  checkIns: number;
  lastCheckInDay: number;
  isActive: boolean;
  isFinalized: boolean;
}

export interface NftMetadata {
  owner: string;
  completedAt: number;
  durationDays: number;
  checkIns: number;
}

// ============================================
// READ-ONLY FUNCTIONS
// ============================================

/**
 * Get challenge details for a user
 */
export async function getChallenge(userAddress: string): Promise<Challenge | null> {
  try {
    const result = await callReadOnlyFunction({
      contractAddress: CONTRACT_ADDRESS,
      contractName: CONTRACT_NAME,
      functionName: 'get-challenge',
      functionArgs: [principalCV(userAddress)],
      network,
      senderAddress: userAddress,
    });

    const json = cvToJSON(result);
    
    if (json.value === null) return null;

    const data = json.value;
    return {
      stakeAmount: parseInt(data['stake-amount'].value),
      startBlock: parseInt(data['start-block'].value),
      durationDays: parseInt(data['duration-days'].value),
      checkIns: parseInt(data['check-ins'].value),
      lastCheckInDay: parseInt(data['last-check-in-day'].value),
      isActive: data['is-active'].value,
      isFinalized: data['is-finalized'].value,
    };
  } catch (error) {
    console.error('Error fetching challenge:', error);
    return null;
  }
}

/**
 * Get current day of user's challenge
 */
export async function getCurrentDay(userAddress: string): Promise<number> {
  try {
    const result = await callReadOnlyFunction({
      contractAddress: CONTRACT_ADDRESS,
      contractName: CONTRACT_NAME,
      functionName: 'get-current-day',
      functionArgs: [principalCV(userAddress)],
      network,
      senderAddress: userAddress,
    });

    const json = cvToJSON(result);
    return parseInt(json.value);
  } catch (error) {
    console.error('Error fetching current day:', error);
    return 0;
  }
}

/**
 * Check if user can check-in today
 */
export async function canCheckIn(userAddress: string): Promise<boolean> {
  try {
    const result = await callReadOnlyFunction({
      contractAddress: CONTRACT_ADDRESS,
      contractName: CONTRACT_NAME,
      functionName: 'can-check-in',
      functionArgs: [principalCV(userAddress)],
      network,
      senderAddress: userAddress,
    });

    const json = cvToJSON(result);
    return json.value === true;
  } catch (error) {
    console.error('Error checking can-check-in:', error);
    return false;
  }
}

/**
 * Check if challenge has ended
 */
export async function isChallengeEnded(userAddress: string): Promise<boolean> {
  try {
    const result = await callReadOnlyFunction({
      contractAddress: CONTRACT_ADDRESS,
      contractName: CONTRACT_NAME,
      functionName: 'is-challenge-ended',
      functionArgs: [principalCV(userAddress)],
      network,
      senderAddress: userAddress,
    });

    const json = cvToJSON(result);
    return json.value === true;
  } catch (error) {
    console.error('Error checking challenge ended:', error);
    return false;
  }
}

/**
 * Check if challenge was successful
 */
export async function isChallengeSuccessful(userAddress: string): Promise<boolean> {
  try {
    const result = await callReadOnlyFunction({
      contractAddress: CONTRACT_ADDRESS,
      contractName: CONTRACT_NAME,
      functionName: 'is-challenge-successful',
      functionArgs: [principalCV(userAddress)],
      network,
      senderAddress: userAddress,
    });

    const json = cvToJSON(result);
    return json.value === true;
  } catch (error) {
    console.error('Error checking challenge success:', error);
    return false;
  }
}

/**
 * Get current block height
 */
export async function getCurrentBlock(userAddress: string): Promise<number> {
  try {
    const result = await callReadOnlyFunction({
      contractAddress: CONTRACT_ADDRESS,
      contractName: CONTRACT_NAME,
      functionName: 'get-current-block',
      functionArgs: [],
      network,
      senderAddress: userAddress,
    });

    const json = cvToJSON(result);
    return parseInt(json.value);
  } catch (error) {
    console.error('Error fetching current block:', error);
    return 0;
  }
}

/**
 * Get total NFTs minted
 */
export async function getTotalNfts(userAddress: string): Promise<number> {
  try {
    const result = await callReadOnlyFunction({
      contractAddress: CONTRACT_ADDRESS,
      contractName: CONTRACT_NAME,
      functionName: 'get-total-nfts',
      functionArgs: [],
      network,
      senderAddress: userAddress,
    });

    const json = cvToJSON(result);
    return parseInt(json.value);
  } catch (error) {
    console.error('Error fetching total NFTs:', error);
    return 0;
  }
}

// ============================================
// WRITE FUNCTIONS (Contract Calls)
// ============================================

/**
 * Create a new challenge with stake
 */
export function createChallenge(
  durationDays: number,
  stakeAmountStx: number,
  onFinish?: (txId: string) => void,
  onCancel?: () => void
): void {
  const stakeAmountMicro = stxToMicroStx(stakeAmountStx);

  const options: ContractCallOptions = {
    contractAddress: CONTRACT_ADDRESS,
    contractName: CONTRACT_NAME,
    functionName: 'create-challenge-with-stake',
    functionArgs: [
      uintCV(durationDays),
      uintCV(stakeAmountMicro),
    ],
    network,
    appDetails: {
      name: 'Proof of Effort',
      icon: '/logo.svg',
    },
    onFinish: (data) => {
      console.log('Transaction submitted:', data.txId);
      if (onFinish) onFinish(data.txId);
    },
    onCancel: () => {
      console.log('Transaction cancelled');
      if (onCancel) onCancel();
    },
  };

  openContractCall(options);
}

/**
 * Daily check-in
 */
export function checkIn(
  onFinish?: (txId: string) => void,
  onCancel?: () => void
): void {
  const options: ContractCallOptions = {
    contractAddress: CONTRACT_ADDRESS,
    contractName: CONTRACT_NAME,
    functionName: 'check-in',
    functionArgs: [],
    network,
    appDetails: {
      name: 'Proof of Effort',
      icon: '/logo.svg',
    },
    onFinish: (data) => {
      console.log('Check-in submitted:', data.txId);
      if (onFinish) onFinish(data.txId);
    },
    onCancel: () => {
      console.log('Check-in cancelled');
      if (onCancel) onCancel();
    },
  };

  openContractCall(options);
}

/**
 * Finalize challenge after it ends
 */
export function finalizeChallenge(
  onFinish?: (txId: string) => void,
  onCancel?: () => void
): void {
  const options: ContractCallOptions = {
    contractAddress: CONTRACT_ADDRESS,
    contractName: CONTRACT_NAME,
    functionName: 'finalize-challenge',
    functionArgs: [],
    network,
    appDetails: {
      name: 'Proof of Effort',
      icon: '/logo.svg',
    },
    onFinish: (data) => {
      console.log('Finalize submitted:', data.txId);
      if (onFinish) onFinish(data.txId);
    },
    onCancel: () => {
      console.log('Finalize cancelled');
      if (onCancel) onCancel();
    },
  };

  openContractCall(options);
}

/**
 * Cancel an active challenge (forfeit stake)
 */
export function cancelChallenge(
  onFinish?: (txId: string) => void,
  onCancel?: () => void
): void {
  const options: ContractCallOptions = {
    contractAddress: CONTRACT_ADDRESS,
    contractName: CONTRACT_NAME,
    functionName: 'cancel-challenge',
    functionArgs: [],
    network,
    appDetails: {
      name: 'Proof of Effort',
      icon: '/logo.svg',
    },
    onFinish: (data) => {
      console.log('Cancel submitted:', data.txId);
      if (onFinish) onFinish(data.txId);
    },
    onCancel: () => {
      console.log('Cancel cancelled');
      if (onCancel) onCancel();
    },
  };

  openContractCall(options);
}

