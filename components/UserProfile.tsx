'use client';

import { useState, useEffect } from 'react';
import { useWallet } from '@/hooks/useWallet';
import { User } from '@/lib/types';
import { truncateAddress, formatEth } from '@/lib/utils';
import { LogOut, User as UserIcon, Trophy, Calendar, Wallet } from 'lucide-react';
import { cn } from '@/lib/utils';

interface UserProfileProps {
  user?: User;
  onSignOut?: () => void;
  className?: string;
}

export function UserProfile({ user, onSignOut, className }: UserProfileProps) {
  const { address, balance, disconnect, isConnected } = useWallet();
  const [isExpanded, setIsExpanded] = useState(false);

  if (!isConnected || !address) {
    return null;
  }

  return (
    <div className={cn('relative', className)}>
      {/* Profile Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-3 p-3 bg-white/10 backdrop-blur-sm rounded-lg hover:bg-white/20 transition-all duration-200"
      >
        <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
          <UserIcon className="w-4 h-4 text-white" />
        </div>

        <div className="text-left">
          <div className="text-white font-medium text-sm">
            {truncateAddress(address)}
          </div>
          {balance && (
            <div className="text-white/70 text-xs">
              {formatEth(balance)} ETH
            </div>
          )}
        </div>
      </button>

      {/* Expanded Profile Menu */}
      {isExpanded && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsExpanded(false)}
          />

          {/* Profile Card */}
          <div className="absolute top-full right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-200 z-50">
            <div className="p-4">
              {/* Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                  <UserIcon className="w-6 h-6 text-white" />
                </div>

                <div>
                  <div className="font-semibold text-gray-900">
                    {truncateAddress(address)}
                  </div>
                  <div className="text-sm text-gray-500">
                    Connected Wallet
                  </div>
                </div>
              </div>

              {/* Balance */}
              <div className="bg-gray-50 rounded-lg p-3 mb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Wallet className="w-4 h-4 text-gray-500" />
                    <span className="text-sm font-medium text-gray-700">Balance</span>
                  </div>
                  <span className="font-semibold text-gray-900">
                    {balance ? formatEth(balance) : '0'} ETH
                  </span>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-blue-50 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Trophy className="w-4 h-4 text-blue-600" />
                    <span className="text-xs font-medium text-blue-600">Lotteries Won</span>
                  </div>
                  <div className="text-lg font-bold text-blue-700">
                    {user?.stats?.lotteriesWon || 0}
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Calendar className="w-4 h-4 text-green-600" />
                    <span className="text-xs font-medium text-green-600">Entries</span>
                  </div>
                  <div className="text-lg font-bold text-green-700">
                    {user?.stats?.totalEntries || 0}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-2">
                <button
                  onClick={() => {
                    disconnect();
                    onSignOut?.();
                    setIsExpanded(false);
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="text-sm font-medium">Disconnect Wallet</span>
                </button>
              </div>
            </div>

            {/* Footer */}
            <div className="px-4 py-3 bg-gray-50 rounded-b-lg border-t">
              <div className="text-xs text-gray-500 text-center">
                Connected to Base Network
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// Mini profile for compact displays
export function MiniUserProfile({ className }: { className?: string }) {
  const { address, balance, isConnected } = useWallet();

  if (!isConnected || !address) {
    return null;
  }

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
        <UserIcon className="w-3 h-3 text-white" />
      </div>

      <div className="text-white">
        <div className="text-sm font-medium">
          {truncateAddress(address)}
        </div>
        {balance && (
          <div className="text-xs text-white/70">
            {formatEth(balance)} ETH
          </div>
        )}
      </div>
    </div>
  );
}

