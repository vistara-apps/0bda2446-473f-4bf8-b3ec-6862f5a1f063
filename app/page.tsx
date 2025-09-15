'use client';

import { useState, useEffect } from 'react';
import { AppShell } from '@/components/AppShell';
import { LotteryGrid } from '@/components/LotteryGrid';
import { CreateLotteryModal } from '@/components/CreateLotteryModal';
import { Sidebar } from '@/components/Sidebar';
import { UserProfile } from '@/components/UserProfile';
import { AuthModal } from '@/components/AuthModal';
import { TransactionStatus } from '@/components/TransactionStatus';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { useWallet } from '@/hooks/useWallet';
import { useAuth } from '@/hooks/useAuth';
import { useLottery } from '@/hooks/useLottery';
import { useTransactionStatus } from '@/components/TransactionStatus';
import { showSuccess, showError } from '@/lib/notifications';
import { Plus, Wallet } from 'lucide-react';

export default function HomePage() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('trending');

  const { isConnected, connect, error: walletError } = useWallet();
  const { user, isAuthenticated, signIn, error: authError } = useAuth();
  const { createNewLottery, error: lotteryError } = useLottery();
  const { transactions, addTransaction } = useTransactionStatus();

  // Auto-connect wallet on page load
  useEffect(() => {
    if (!isConnected && !walletError) {
      connect();
    }
  }, [isConnected, connect, walletError]);

  // Auto-authenticate when wallet is connected
  useEffect(() => {
    if (isConnected && !isAuthenticated && !authError) {
      signIn();
    }
  }, [isConnected, isAuthenticated, signIn, authError]);

  const handleCreateLottery = async (lotteryData: any) => {
    try {
      if (!isAuthenticated) {
        setIsAuthModalOpen(true);
        return;
      }

      // Add transaction to status tracking
      const txId = addTransaction('creating', 'pending', '', 'Creating lottery...');

      const result = await createNewLottery(lotteryData);

      // Update transaction status
      addTransaction(txId, 'confirmed', result.hash, 'Lottery created successfully!');

      showSuccess('Lottery Created!', 'Your lottery has been deployed to the blockchain.');
      setIsCreateModalOpen(false);
    } catch (error) {
      console.error('Error creating lottery:', error);
      showError('Creation Failed', 'Failed to create lottery. Please try again.');
    }
  };

  return (
    <ErrorBoundary>
      <AppShell>
        <div className="flex min-h-screen">
          {/* Sidebar */}
          <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

          {/* Main Content */}
          <main className="flex-1 p-4 lg:p-6">
            <div className="max-w-6xl mx-auto">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="text-2xl font-semibold text-white mb-2">
                    {activeTab === 'trending' && 'Trending Lotteries'}
                    {activeTab === 'categories' && 'Browse Categories'}
                    {activeTab === 'my-lotteries' && 'My Lotteries'}
                    {activeTab === 'themes' && 'Popular Themes'}
                  </h1>
                  <p className="text-white/70">
                    Discover and join blockchain-verified themed lotteries
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  {/* User Profile */}
                  <UserProfile user={user} />

                  {/* Create Lottery Button */}
                  <button
                    onClick={() => {
                      if (!isAuthenticated) {
                        setIsAuthModalOpen(true);
                      } else {
                        setIsCreateModalOpen(true);
                      }
                    }}
                    className="btn-primary flex items-center gap-2"
                  >
                    <Plus size={20} />
                    Create Lottery
                  </button>
                </div>
              </div>

              {/* Lottery Grid */}
              <LotteryGrid activeTab={activeTab} />
            </div>
          </main>
        </div>

        {/* Create Lottery Modal */}
        <CreateLotteryModal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          onCreateLottery={handleCreateLottery}
        />

        {/* Auth Modal */}
        <AuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          onSuccess={() => {
            setIsAuthModalOpen(false);
            setIsCreateModalOpen(true);
          }}
        />

        {/* Transaction Status Notifications */}
        {transactions.map(([id, tx]) => (
          <TransactionStatus
            key={id}
            status={tx.status}
            txHash={tx.txHash}
            message={tx.message}
            onClose={() => {}}
          />
        ))}
      </AppShell>
    </ErrorBoundary>
  );
}
