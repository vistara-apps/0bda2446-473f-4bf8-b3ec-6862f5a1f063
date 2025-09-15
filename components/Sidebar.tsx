'use client';

import { cn } from '../lib/utils';
import { TrendingUp, Grid3X3, User, Palette, Star } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const sidebarItems = [
  { id: 'trending', label: 'Trending', icon: TrendingUp },
  { id: 'categories', label: 'Categories', icon: Grid3X3 },
  { id: 'my-lotteries', label: 'My Lotteries', icon: User },
  { id: 'themes', label: 'Themes', icon: Palette },
];

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  return (
    <aside className="w-64 bg-white/10 backdrop-blur-sm border-r border-white/20 p-4">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <Star className="text-yellow-400" size={24} />
          <h2 className="text-xl font-semibold text-white">FairDraw</h2>
        </div>
        <p className="text-white/70 text-sm">Blockchain Lotteries</p>
      </div>

      <nav className="space-y-2">
        {sidebarItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={cn(
                'w-full flex items-center gap-3 px-3 py-2 rounded-md text-left transition-all duration-200',
                activeTab === item.id
                  ? 'bg-white/20 text-white'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              )}
            >
              <Icon size={20} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="mt-8 p-3 bg-white/10 rounded-md">
        <h3 className="text-white font-medium mb-2">Quick Stats</h3>
        <div className="space-y-1 text-sm text-white/70">
          <div>Active Lotteries: 24</div>
          <div>Total Prize Pool: 12.5 ETH</div>
          <div>Your Entries: 3</div>
        </div>
      </div>
    </aside>
  );
}
