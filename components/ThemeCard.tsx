'use client';

import { LotteryTheme } from '../lib/types';
import { cn } from '../lib/utils';
import { TrendingUp } from 'lucide-react';

interface ThemeCardProps {
  theme: LotteryTheme;
}

export function ThemeCard({ theme }: ThemeCardProps) {
  return (
    <div className={cn(
      'rounded-lg p-4 shadow-lg transition-all duration-200 hover:scale-105 cursor-pointer',
      `bg-gradient-to-br ${theme.color}`
    )}>
      <div className="flex items-start justify-between mb-3">
        <div className="text-3xl">{theme.icon}</div>
        <div className="flex items-center gap-1 text-white/80 text-sm">
          <TrendingUp size={14} />
          {theme.popularity}%
        </div>
      </div>

      <h3 className="font-semibold text-lg text-white mb-2">{theme.name}</h3>
      <p className="text-white/80 text-sm mb-4">{theme.description}</p>

      <div className="flex items-center justify-between">
        <div className="text-white/70 text-sm">
          12 active lotteries
        </div>
        <button className="bg-white/20 text-white px-3 py-1 rounded-md text-sm hover:bg-white/30 transition-all duration-200">
          Explore
        </button>
      </div>
    </div>
  );
}
