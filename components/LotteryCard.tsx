'use client';

import { useState } from 'react';
import { Lottery } from '../lib/types';
import { formatEth, formatTimeRemaining, cn } from '../lib/utils';
import { Clock, Users, Trophy, Zap } from 'lucide-react';

interface LotteryCardProps {
  lottery: Lottery;
  variant?: 'active' | 'completed';
}

export function LotteryCard({ lottery, variant = 'active' }: LotteryCardProps) {
  const [isJoining, setIsJoining] = useState(false);

  const handleJoinLottery = async () => {
    setIsJoining(true);
    try {
      // Simulate joining lottery
      await new Promise(resolve => setTimeout(resolve, 1000));
      // Here you would integrate with smart contract
      console.log('Joining lottery:', lottery.lotteryId);
    } catch (error) {
      console.error('Error joining lottery:', error);
    } finally {
      setIsJoining(false);
    }
  };

  const progressPercentage = lottery.maxEntries 
    ? (lottery.entryCount / lottery.maxEntries) * 100 
    : 0;

  return (
    <div className={cn(
      'rounded-lg p-4 shadow-lg transition-all duration-200 hover:scale-105',
      variant === 'active' 
        ? 'lottery-card' 
        : 'lottery-card-completed'
    )}>
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-lg mb-1">{lottery.themeName}</h3>
          <p className="text-white/80 text-sm line-clamp-2">
            {lottery.themeDescription}
          </p>
        </div>
        <div className="ml-2">
          <Trophy className="text-yellow-300" size={20} />
        </div>
      </div>

      {/* Prize Info */}
      <div className="bg-white/20 rounded-md p-3 mb-3">
        <div className="flex items-center justify-between">
          <span className="text-white/80 text-sm">Prize Pool</span>
          <span className="font-semibold">
            {formatEth(lottery.prizeStructure.amount || '0')}
          </span>
        </div>
        <div className="text-xs text-white/70 mt-1">
          {lottery.prizeStructure.description}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="flex items-center gap-2 text-sm">
          <Users size={16} className="text-white/70" />
          <span>{lottery.entryCount}/{lottery.maxEntries || '∞'}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Clock size={16} className="text-white/70" />
          <span>{formatTimeRemaining(lottery.endDate)}</span>
        </div>
      </div>

      {/* Progress Bar */}
      {lottery.maxEntries && (
        <div className="mb-4">
          <div className="bg-white/20 rounded-full h-2">
            <div 
              className="bg-white rounded-full h-2 transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <div className="text-xs text-white/70 mt-1">
            {progressPercentage.toFixed(0)}% filled
          </div>
        </div>
      )}

      {/* Entry Fee & Action */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs text-white/70">Entry Fee</div>
          <div className="font-semibold">{formatEth(lottery.rules.entryFee)}</div>
        </div>
        
        {variant === 'active' ? (
          <button
            onClick={handleJoinLottery}
            disabled={isJoining}
            className="bg-white text-purple-600 px-4 py-2 rounded-md font-medium hover:bg-white/90 transition-all duration-200 disabled:opacity-50 flex items-center gap-2"
          >
            {isJoining ? (
              <>
                <div className="w-4 h-4 border-2 border-purple-600 border-t-transparent rounded-full animate-spin" />
                Joining...
              </>
            ) : (
              <>
                <Zap size={16} />
                Join Now
              </>
            )}
          </button>
        ) : (
          <div className="text-white/70 text-sm">Completed</div>
        )}
      </div>
    </div>
  );
}
