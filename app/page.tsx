'use client';

import { useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { LotteryGrid } from '@/components/LotteryGrid';
import { CreateLotteryModal } from '@/components/CreateLotteryModal';
import { Sidebar } from '@/components/Sidebar';
import { Plus } from 'lucide-react';

export default function HomePage() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('trending');

  return (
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
              
              <button
                onClick={() => setIsCreateModalOpen(true)}
                className="btn-primary flex items-center gap-2"
              >
                <Plus size={20} />
                Create Lottery
              </button>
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
      />
    </AppShell>
  );
}
