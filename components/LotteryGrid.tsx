'use client';

import { SAMPLE_LOTTERIES, LOTTERY_THEMES } from '../lib/constants';
import { LotteryCard } from './LotteryCard';
import { ThemeCard } from './ThemeCard';

interface LotteryGridProps {
  activeTab: string;
}

export function LotteryGrid({ activeTab }: LotteryGridProps) {
  if (activeTab === 'themes') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {LOTTERY_THEMES.map((theme) => (
          <ThemeCard key={theme.id} theme={theme} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {SAMPLE_LOTTERIES.map((lottery) => (
        <LotteryCard key={lottery.lotteryId} lottery={lottery} />
      ))}
    </div>
  );
}
