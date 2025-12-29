import type { Metadata } from 'next';
import { WalletProvider } from '@/context/WalletContext';
import Header from '@/components/Header';
import './globals.css';

export const metadata: Metadata = {
  title: 'Proof of Effort - Stake STX, Build Habits, Earn NFTs',
  description: 'A dApp on Stacks where users stake STX on challenges, check-in daily, and earn NFT badges for completing their goals.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <WalletProvider>
          <div className="app-container">
            <Header />
            <main className="main-content">
              {children}
            </main>
            <footer className="footer">
              <p>Built on Stacks • Proof of Effort © 2024</p>
            </footer>
          </div>
        </WalletProvider>
      </body>
    </html>
  );
}

