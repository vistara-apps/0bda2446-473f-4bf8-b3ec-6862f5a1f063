export interface User {
  userId: string;
  farcasterId?: string;
  ethAddress: string;
  createdAt: Date;
}

export interface Lottery {
  lotteryId: string;
  creatorId: string;
  themeName: string;
  themeDescription: string;
  rules: LotteryRules;
  prizeStructure: PrizeStructure;
  startDate: Date;
  endDate: Date;
  status: 'open' | 'in_progress' | 'completed';
  contractAddress?: string;
  blockchainTxHash?: string;
  entryCount: number;
  maxEntries?: number;
}

export interface LotteryRules {
  entryFee: string; // in ETH
  maxParticipants?: number;
  minParticipants?: number;
  drawMechanism: 'random' | 'weighted';
}

export interface PrizeStructure {
  type: 'eth' | 'nft' | 'custom';
  amount?: string; // for ETH prizes
  nftContract?: string; // for NFT prizes
  nftTokenId?: string;
  description: string;
}

export interface Entry {
  entryId: string;
  lotteryId: string;
  userId: string;
  entryTimestamp: Date;
  ticketId?: string;
}

export interface LotteryTheme {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  popularity: number;
}
