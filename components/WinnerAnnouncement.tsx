'use client';

import { useState, useEffect } from 'react';
import { Lottery, Entry } from '@/lib/types';
import { truncateAddress, formatEth } from '@/lib/utils';
import { Trophy, Crown, Sparkles, ExternalLink, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface WinnerAnnouncementProps {
  lottery: Lottery;
  winner: Entry;
  prizeAmount: string;
  onClaim?: () => void;
  onClose?: () => void;
  isWinner: boolean;
  className?: string;
}

export function WinnerAnnouncement({
  lottery,
  winner,
  prizeAmount,
  onClaim,
  onClose,
  isWinner,
  className,
}: WinnerAnnouncementProps) {
  const [isAnimating, setIsAnimating] = useState(true);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    // Start confetti animation after a short delay
    const timer = setTimeout(() => {
      setShowConfetti(true);
    }, 500);

    // Stop animation after 3 seconds
    const stopTimer = setTimeout(() => {
      setIsAnimating(false);
    }, 3000);

    return () => {
      clearTimeout(timer);
      clearTimeout(stopTimer);
    };
  }, []);

  return (
    <div className={cn('relative overflow-hidden', className)}>
      {/* Confetti Background */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/20 via-pink-500/20 to-purple-600/20 animate-pulse" />
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-yellow-400 rounded-full animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${1 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      )}

      <div className="relative bg-gradient-to-br from-yellow-400 via-pink-500 to-purple-600 rounded-lg p-6 text-white">
        {/* Trophy Icon */}
        <div className="flex justify-center mb-4">
          <div className={cn(
            'w-20 h-20 bg-white/20 rounded-full flex items-center justify-center transition-all duration-500',
            isAnimating && 'animate-bounce'
          )}>
            <Trophy className="w-10 h-10 text-yellow-300" />
          </div>
        </div>

        {/* Winner Title */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold mb-2 flex items-center justify-center gap-2">
            <Crown className="w-6 h-6 text-yellow-300" />
            Lottery Winner!
            <Crown className="w-6 h-6 text-yellow-300" />
          </h2>

          <div className="text-yellow-200 text-lg">
            🎉 {lottery.themeName} 🎉
          </div>
        </div>

        {/* Winner Details */}
        <div className="bg-white/10 rounded-lg p-4 mb-6">
          <div className="text-center">
            <div className="text-sm text-white/80 mb-1">Winner</div>
            <div className="font-mono text-lg font-semibold mb-2">
              {truncateAddress(winner.userId)}
            </div>

            <div className="flex items-center justify-center gap-2 text-yellow-300">
              <Sparkles className="w-4 h-4" />
              <span className="text-xl font-bold">
                {formatEth(prizeAmount)} ETH
              </span>
              <Sparkles className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Lottery Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center">
            <div className="text-2xl font-bold">{lottery.entryCount}</div>
            <div className="text-sm text-white/80">Participants</div>
          </div>

          <div className="text-center">
            <div className="text-2xl font-bold">{formatEth(lottery.rules.entryFee)}</div>
            <div className="text-sm text-white/80">Entry Fee</div>
          </div>

          <div className="text-center">
            <div className="text-2xl font-bold">{formatEth(prizeAmount)}</div>
            <div className="text-sm text-white/80">Prize Pool</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          {isWinner ? (
            <button
              onClick={onClaim}
              className="flex-1 bg-white text-purple-600 py-3 px-4 rounded-md font-semibold hover:bg-white/90 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <CheckCircle className="w-5 h-5" />
              Claim Prize
            </button>
          ) : (
            <button
              onClick={onClose}
              className="flex-1 bg-white/20 text-white py-3 px-4 rounded-md font-semibold hover:bg-white/30 transition-all duration-200"
            >
              Close
            </button>
          )}

          <a
            href={`https://basescan.org/tx/${lottery.blockchainTxHash}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white/20 text-white py-3 px-4 rounded-md font-semibold hover:bg-white/30 transition-all duration-200 flex items-center gap-2"
          >
            <ExternalLink className="w-4 h-4" />
            View TX
          </a>
        </div>

        {/* Congratulations Message */}
        {isWinner && (
          <div className="mt-4 text-center">
            <div className="text-yellow-200 text-sm">
              🎊 Congratulations! You've won the lottery! 🎊
            </div>
            <div className="text-white/80 text-xs mt-1">
              Your prize will be transferred to your wallet once claimed
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Mini winner announcement for notifications
export function MiniWinnerAnnouncement({
  lotteryName,
  prizeAmount,
  winnerAddress,
  className,
}: {
  lotteryName: string;
  prizeAmount: string;
  winnerAddress: string;
  className?: string;
}) {
  return (
    <div className={cn(
      'bg-gradient-to-r from-yellow-400 to-pink-500 rounded-lg p-4 text-white',
      className
    )}>
      <div className="flex items-center gap-3">
        <Trophy className="w-6 h-6 text-yellow-300 flex-shrink-0" />

        <div className="flex-1 min-w-0">
          <div className="font-semibold text-sm truncate">
            {lotteryName}
          </div>
          <div className="text-xs text-white/90">
            Winner: {truncateAddress(winnerAddress)}
          </div>
        </div>

        <div className="text-right">
          <div className="font-bold text-lg">
            {formatEth(prizeAmount)}
          </div>
          <div className="text-xs text-white/90">ETH</div>
        </div>
      </div>
    </div>
  );
}

