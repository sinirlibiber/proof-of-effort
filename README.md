# ⚡ Proof of Effort

<div align="center">

![Proof of Effort Banner](https://img.shields.io/badge/🏆_Proof_of_Effort-Stake._Commit._Achieve.-7c3aed?style=for-the-badge)

**A Web3 habit-building dApp on Stacks blockchain**

*Stake STX tokens on your goals, check-in daily, and earn NFT badges for completing challenges*

[![Built on Stacks](https://img.shields.io/badge/Built%20on-Stacks-5546FF?style=flat-square&logo=data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDI0QzE4LjYyNzQgMjQgMjQgMTguNjI3NCAyNCAxMkMyNCA1LjM3MjU4IDE4LjYyNzQgMCAxMiAwQzUuMzcyNTggMCAwIDUuMzcyNTggMCAxMkMwIDE4LjYyNzQgNS4zNzI1OCAyNCAxMiAyNFoiIGZpbGw9IiM1NTQ2RkYiLz4KPC9zdmc+)](https://stacks.co)
[![Next.js 14](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.4-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Clarity](https://img.shields.io/badge/Clarity-Smart%20Contract-FF5500?style=flat-square)](https://clarity-lang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

[Demo](#-demo) • [Features](#-features) • [Quick Start](#-quick-start) • [Smart Contract](#-smart-contract) • [Architecture](#-architecture) • [Contributing](#-contributing)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Demo](#-demo)
- [Tech Stack](#-tech-stack)
- [Quick Start](#-quick-start)
- [Smart Contract](#-smart-contract)
- [Frontend Pages](#-frontend-pages)
- [Architecture](#-architecture)
- [API Reference](#-api-reference)
- [Configuration](#-configuration)
- [Testing](#-testing)
- [Deployment](#-deployment)
- [Security](#-security-considerations)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 Overview

**Proof of Effort** is a decentralized application that helps users build habits through financial commitment. By staking STX tokens on personal challenges, users create real accountability for their goals.

### The Problem

Traditional habit apps lack real consequences. Without skin in the game, it's easy to quit when motivation fades.

### The Solution

Proof of Effort introduces **financial accountability**:
- 💰 Stake your STX tokens on a challenge
- ✅ Check-in daily to prove your effort
- 🏆 Complete all check-ins → Get stake back + Earn NFT badge
- ❌ Miss check-ins → Lose your stake

All recorded immutably on the Stacks blockchain.

---

## ✨ Features

<table>
<tr>
<td width="50%">

### 💎 STX Staking
Create challenges by locking STX tokens. Choose duration (1-30 days) and stake amount. Your commitment is secured on-chain.

### ✅ Daily Check-ins
Prove your effort by checking in once per day (~144 Stacks blocks). The smart contract tracks your consistency.

</td>
<td width="50%">

### 🏆 NFT Rewards
Complete all check-ins to earn an exclusive **Proof of Effort Badge** NFT. Build your collection of achievements.

### 🔐 On-Chain Proof
Every challenge, check-in, and completion is recorded on the Stacks blockchain. Your achievements are permanent and verifiable.

</td>
</tr>
</table>

### Additional Features

- 🦊 **Leather Wallet Integration** - Seamless Web3 experience
- 📊 **Visual Dashboard** - Track progress with calendar and stats
- 🎨 **Modern UI** - Beautiful dark theme with smooth animations
- 📱 **Responsive Design** - Works on desktop and mobile
- ⚡ **Real-time Updates** - Live blockchain data

---

## 🎬 Demo

### Screenshots

<details>
<summary>📸 Click to view screenshots</summary>

#### Landing Page
```
┌─────────────────────────────────────────────────┐
│  ⚡ Proof of Effort                    [Connect] │
├─────────────────────────────────────────────────┤
│                                                 │
│         Stake Your Commitment,                  │
│         Earn Your Achievement                   │
│                                                 │
│   Proof of Effort helps you build habits by    │
│   putting skin in the game.                    │
│                                                 │
│        [🚀 Start a Challenge]                   │
│                                                 │
└─────────────────────────────────────────────────┘
```

#### Create Challenge
```
┌─────────────────────────────────────────────────┐
│  Create a Challenge                             │
├─────────────────────────────────────────────────┤
│                                                 │
│  Duration: [    7    ] days                     │
│                                                 │
│  Stake:    [   10    ] STX                      │
│                                                 │
│  ┌─────────────────────────────────┐            │
│  │  You are staking                │            │
│  │       10 STX                    │            │
│  │  for 7 days (7 check-ins)       │            │
│  └─────────────────────────────────┘            │
│                                                 │
│        [🚀 Create Challenge]                    │
│                                                 │
└─────────────────────────────────────────────────┘
```

#### Dashboard
```
┌─────────────────────────────────────────────────┐
│  Your Dashboard                        [Active] │
├─────────────────────────────────────────────────┤
│                                                 │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐           │
│  │  10  │ │  5   │ │  2   │ │  5   │           │
│  │ STX  │ │Check │ │ Left │ │ Day  │           │
│  └──────┘ └──────┘ └──────┘ └──────┘           │
│                                                 │
│  Progress: ████████████░░░░░░░░░ 71%           │
│                                                 │
│  Calendar:                                      │
│  [✓][✓][✓][✓][✓][◉][ ]                         │
│                                                 │
│  [✅ Check-in Now]  [❌ Cancel]  [🔄 Refresh]   │
│                                                 │
└─────────────────────────────────────────────────┘
```

</details>

### User Flow

```mermaid
graph LR
    A[Connect Wallet] --> B[Create Challenge]
    B --> C[Stake STX]
    C --> D[Daily Check-ins]
    D --> E{All Check-ins?}
    E -->|Yes| F[🏆 Get Stake + NFT]
    E -->|No| G[❌ Stake Burned]
```

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| **Frontend** | Next.js 14 (App Router) | React framework with server components |
| **Language** | TypeScript | Type-safe JavaScript |
| **Styling** | CSS Variables | Modern theming with custom properties |
| **Blockchain** | Stacks | Bitcoin L2 with smart contracts |
| **Smart Contract** | Clarity | Decidable smart contract language |
| **Wallet** | Leather Wallet | Stacks wallet integration |
| **Libraries** | @stacks/connect, @stacks/transactions | Blockchain interactions |

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ ([Download](https://nodejs.org))
- **Leather Wallet** browser extension ([Install](https://leather.io))
- **Testnet STX** tokens ([Faucet](https://explorer.stacks.co/sandbox/faucet?chain=testnet))

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/proof-of-effort.git
cd proof-of-effort

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
open http://localhost:3000
```

### Quick Test

1. ✅ Install Leather Wallet extension
2. ✅ Switch to Testnet in Leather settings
3. ✅ Get testnet STX from faucet
4. ✅ Connect wallet on the app
5. ✅ Create a 1-day challenge with 1 STX
6. ✅ Check-in and finalize

---

## 📜 Smart Contract

### Contract Overview

The Clarity smart contract (`contracts/proof-of-effort.clar`) manages all on-chain logic:

```clarity
;; Core Data Structure
(define-map challenges principal {
  stake-amount: uint,        ;; STX staked (in microSTX)
  start-block: uint,         ;; Block when challenge started
  duration-days: uint,       ;; Challenge duration (1-30)
  check-ins: uint,           ;; Completed check-ins
  last-check-in-day: uint,   ;; Last check-in day
  is-active: bool,           ;; Challenge status
  is-finalized: bool         ;; Finalization status
})

;; NFT Definition
(define-non-fungible-token proof-of-effort-badge uint)
```

### Public Functions

| Function | Description | Parameters |
|----------|-------------|------------|
| `create-challenge-with-stake` | Create a new challenge | `duration-days: uint`, `stake-amount: uint` |
| `check-in` | Daily check-in | None |
| `finalize-challenge` | End challenge & distribute rewards | None |
| `cancel-challenge` | Cancel and forfeit stake | None |

### Read-Only Functions

| Function | Returns | Description |
|----------|---------|-------------|
| `get-challenge` | Challenge data | Get user's challenge details |
| `get-current-day` | uint | Current day of challenge |
| `can-check-in` | bool | Check if user can check-in |
| `is-challenge-ended` | bool | Check if duration completed |
| `is-challenge-successful` | bool | Check if all check-ins done |
| `get-total-nfts` | uint | Total NFT badges minted |

### Error Codes

| Code | Constant | Description |
|------|----------|-------------|
| `u100` | `ERR_NOT_AUTHORIZED` | Caller not authorized |
| `u101` | `ERR_CHALLENGE_NOT_FOUND` | No challenge exists |
| `u102` | `ERR_CHALLENGE_ALREADY_EXISTS` | User already has challenge |
| `u103` | `ERR_CHALLENGE_NOT_ACTIVE` | Challenge not active |
| `u104` | `ERR_ALREADY_CHECKED_IN_TODAY` | Already checked in today |
| `u105` | `ERR_CHALLENGE_NOT_ENDED` | Challenge still in progress |
| `u106` | `ERR_CHALLENGE_ALREADY_FINALIZED` | Already finalized |
| `u107` | `ERR_INVALID_DURATION` | Duration not 1-30 days |
| `u108` | `ERR_INSUFFICIENT_STAKE` | Below minimum stake |
| `u109` | `ERR_TRANSFER_FAILED` | STX transfer failed |

### Deploying the Contract

#### Option 1: Stacks Explorer Sandbox (Recommended for Testnet)

1. Go to [Stacks Explorer Sandbox](https://explorer.stacks.co/sandbox/deploy?chain=testnet)
2. Connect your Leather Wallet
3. Copy contents of `contracts/proof-of-effort.clar`
4. Click "Deploy"
5. Copy deployed contract address

#### Option 2: Clarinet CLI

```bash
# Install Clarinet
brew install clarinet  # macOS
# or download from https://github.com/hirosystems/clarinet/releases

# Initialize project
clarinet new proof-of-effort
cp contracts/proof-of-effort.clar contracts/

# Test locally
clarinet test

# Deploy to testnet
clarinet deployments apply -p deployments/default.testnet.yaml
```

---

## 🎨 Frontend Pages

### Page Structure

```
src/app/
├── layout.tsx          # Root layout with WalletProvider
├── page.tsx            # Landing page (/)
├── globals.css         # Global styles & theme
├── create/
│   └── page.tsx        # Create challenge (/create)
└── dashboard/
    └── page.tsx        # User dashboard (/dashboard)
```

### Landing Page (`/`)

- Hero section with value proposition
- Feature cards explaining the process
- Call-to-action buttons
- Wallet connection

### Create Challenge (`/create`)

- Duration input (1-30 days)
- Stake amount input (min 1 STX)
- Challenge preview
- Rules explanation
- Transaction submission

### Dashboard (`/dashboard`)

- Challenge statistics
- Progress bar
- Check-in calendar visualization
- Action buttons (Check-in, Finalize, Cancel)
- Transaction status
- Previous challenge history

---

## 🏗️ Architecture

### Project Structure

```
proof-of-effort/
├── contracts/
│   └── proof-of-effort.clar    # Clarity smart contract
├── public/
│   └── logo.svg                # App logo
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Landing page
│   │   ├── globals.css         # Global styles
│   │   ├── create/
│   │   │   └── page.tsx        # Create challenge
│   │   └── dashboard/
│   │       └── page.tsx        # Dashboard
│   ├── components/
│   │   └── Header.tsx          # Navigation header
│   ├── context/
│   │   └── WalletContext.tsx   # Wallet state management
│   └── lib/
│       ├── wallet.ts           # Wallet utilities
│       └── contract.ts         # Contract interactions
├── package.json
├── tsconfig.json
├── next.config.js
└── README.md
```

### Component Diagram

```
┌─────────────────────────────────────────────────────────┐
│                      App Layout                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │              WalletProvider                      │   │
│  │  ┌─────────────────────────────────────────┐    │   │
│  │  │              Header                      │    │   │
│  │  │  [Logo] [Nav Links] [Wallet Button]     │    │   │
│  │  └─────────────────────────────────────────┘    │   │
│  │  ┌─────────────────────────────────────────┐    │   │
│  │  │              Page Content                │    │   │
│  │  │  - Landing / Create / Dashboard          │    │   │
│  │  └─────────────────────────────────────────┘    │   │
│  │  ┌─────────────────────────────────────────┐    │   │
│  │  │              Footer                      │    │   │
│  │  └─────────────────────────────────────────┘    │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

### Data Flow

```
┌─────────┐     ┌──────────────┐     ┌─────────────────┐
│  User   │────▶│   Frontend   │────▶│  Leather Wallet │
└─────────┘     └──────────────┘     └─────────────────┘
                       │                      │
                       │                      ▼
                       │              ┌───────────────┐
                       └─────────────▶│ Stacks Node   │
                                      └───────────────┘
                                             │
                                             ▼
                                      ┌───────────────┐
                                      │Smart Contract │
                                      │ (Clarity)     │
                                      └───────────────┘
```

---

## 📚 API Reference

### Wallet Functions (`src/lib/wallet.ts`)

```typescript
// Connect to Leather Wallet
connectWallet(onFinish?: () => void): void

// Disconnect wallet
disconnectWallet(): void

// Check authentication status
isUserSignedIn(): boolean

// Get user's STX address (testnet)
getUserAddress(): string | null

// Format microSTX to STX
formatStx(microStx: number | bigint): string

// Convert STX to microSTX
stxToMicroStx(stx: number): number

// Truncate address for display
truncateAddress(address: string, chars?: number): string
```

### Contract Functions (`src/lib/contract.ts`)

```typescript
// Read-only functions
getChallenge(userAddress: string): Promise<Challenge | null>
getCurrentDay(userAddress: string): Promise<number>
canCheckIn(userAddress: string): Promise<boolean>
isChallengeEnded(userAddress: string): Promise<boolean>
isChallengeSuccessful(userAddress: string): Promise<boolean>

// Write functions (opens Leather Wallet)
createChallenge(
  durationDays: number,
  stakeAmountStx: number,
  onFinish?: (txId: string) => void,
  onCancel?: () => void
): void

checkIn(
  onFinish?: (txId: string) => void,
  onCancel?: () => void
): void

finalizeChallenge(
  onFinish?: (txId: string) => void,
  onCancel?: () => void
): void

cancelChallenge(
  onFinish?: (txId: string) => void,
  onCancel?: () => void
): void
```

### Context Hook (`src/context/WalletContext.tsx`)

```typescript
const {
  isConnected,      // boolean - wallet connection status
  address,          // string | null - full STX address
  displayAddress,   // string | null - truncated address
  userData,         // object - Stacks user data
  connect,          // () => void - connect wallet
  disconnect,       // () => void - disconnect wallet
  isLoading,        // boolean - loading state
} = useWallet();
```

---

## ⚙️ Configuration

### Environment Variables

Create `.env.local` for custom configuration:

```env
# Network (testnet | mainnet)
NEXT_PUBLIC_NETWORK=testnet

# Contract address (update after deployment)
NEXT_PUBLIC_CONTRACT_ADDRESS=ST1PQHQKV0RJXZFY1DGX8MNSNYVE3VGZJSRTPGZGM
NEXT_PUBLIC_CONTRACT_NAME=proof-of-effort
```

### Network Configuration

```typescript
// src/lib/wallet.ts

// For Testnet (default)
import { StacksTestnet } from '@stacks/network';
export const network = new StacksTestnet();

// For Mainnet (production)
import { StacksMainnet } from '@stacks/network';
export const network = new StacksMainnet();
```

### Contract Address

Update after deploying your contract:

```typescript
// src/lib/wallet.ts
export const CONTRACT_ADDRESS = 'YOUR_DEPLOYED_CONTRACT_ADDRESS';
export const CONTRACT_NAME = 'proof-of-effort';
```

---

## 🧪 Testing

### Smart Contract Testing

```bash
# Using Clarinet
cd contracts
clarinet test

# Run specific tests
clarinet test tests/proof-of-effort_test.ts
```

### Example Test Cases

```clarity
;; Test: Create challenge
(define-public (test-create-challenge)
  (begin
    (try! (contract-call? .proof-of-effort create-challenge-with-stake u7 u5000000))
    (ok true)
  )
)

;; Test: Check-in
(define-public (test-check-in)
  (begin
    (try! (contract-call? .proof-of-effort check-in))
    (ok true)
  )
)
```

### Frontend Testing

```bash
# Run in development
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

### Manual Testing Flow

1. **Setup**
   - Install Leather Wallet
   - Switch to Testnet
   - Get STX from faucet

2. **Create Challenge**
   - Connect wallet
   - Navigate to /create
   - Enter duration and stake
   - Confirm transaction

3. **Daily Check-in**
   - Navigate to /dashboard
   - Click "Check-in Now"
   - Confirm transaction

4. **Finalize**
   - Wait for duration to end
   - Click "Claim Reward" or "Finalize"
   - Verify stake returned / NFT minted

---

## 🚢 Deployment

### Frontend Deployment (Vercel)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Alternative: Manual Deployment

```bash
# Build
npm run build

# Export static files
npm run export

# Deploy 'out' folder to your hosting
```

### Smart Contract Deployment

#### Testnet

```bash
# Using Clarinet
clarinet deployments apply -p deployments/default.testnet.yaml

# Or use Stacks Explorer Sandbox
# https://explorer.stacks.co/sandbox/deploy?chain=testnet
```

#### Mainnet

```bash
# ⚠️ Audit contract before mainnet deployment!
clarinet deployments apply -p deployments/default.mainnet.yaml
```

---

## 🔒 Security Considerations

### Smart Contract

| Risk | Mitigation |
|------|------------|
| Reentrancy | Clarity is not susceptible to reentrancy |
| Integer Overflow | Clarity has built-in overflow protection |
| Block Timing | ~144 blocks/day is approximate |
| Admin Keys | Contract owner can withdraw forfeited stakes |

### Frontend

| Risk | Mitigation |
|------|------------|
| XSS | React's built-in escaping |
| CSRF | Wallet signatures required |
| Private Keys | Never handled by frontend |

### ⚠️ Disclaimer

- This contract is **NOT AUDITED**
- Use at your own risk
- Always test on testnet first
- Start with small stake amounts

---

## 🗺️ Roadmap

### Phase 1: MVP ✅
- [x] Clarity smart contract
- [x] Challenge creation
- [x] Daily check-ins
- [x] NFT minting
- [x] Frontend pages
- [x] Leather Wallet integration

### Phase 2: Enhancements
- [ ] Multiple concurrent challenges
- [ ] Challenge categories
- [ ] Leaderboards
- [ ] Social sharing
- [ ] Mobile app

### Phase 3: Advanced Features
- [ ] Group challenges
- [ ] Penalty pool redistribution
- [ ] Custom NFT artwork
- [ ] Challenge templates
- [ ] API for integrations

### Phase 4: Ecosystem
- [ ] DAO governance
- [ ] Token rewards
- [ ] Partner integrations
- [ ] Mainnet launch

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** changes (`git commit -m 'Add amazing feature'`)
4. **Push** to branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Use meaningful commit messages
- Add comments for complex logic
- Test on testnet before PR
- Update README if needed

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2024 Proof of Effort

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

<div align="center">

**Built with ❤️ on Stacks**

[⬆ Back to Top](#-proof-of-effort)

</div>
