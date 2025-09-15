import { ethers } from 'ethers';
import { FairDrawLottery__factory, LotteryFactory__factory } from './contracts';

// Contract ABIs and addresses
export const CONTRACT_ADDRESSES = {
  base: {
    lotteryFactory: process.env.NEXT_PUBLIC_LOTTERY_FACTORY_ADDRESS || '',
    vrfCoordinator: '0x271682DEB8C4E0901D1a1550aD2e64D568E69909',
  },
  baseGoerli: {
    lotteryFactory: process.env.NEXT_PUBLIC_LOTTERY_FACTORY_ADDRESS || '',
    vrfCoordinator: '0x2Ca8E0C643bDe4C2E08ab1fA0da3401AdAD7734D',
  },
};

// Get contract instance
export function getLotteryFactoryContract(provider: ethers.providers.Web3Provider) {
  const network = process.env.NEXT_PUBLIC_NETWORK || 'base';
  const address = CONTRACT_ADDRESSES[network as keyof typeof CONTRACT_ADDRESSES]?.lotteryFactory;

  if (!address) {
    throw new Error('LotteryFactory contract address not configured');
  }

  return LotteryFactory__factory.connect(address, provider.getSigner());
}

export function getLotteryContract(address: string, provider: ethers.providers.Web3Provider) {
  return FairDrawLottery__factory.connect(address, provider.getSigner());
}

// Contract interaction functions
export async function createLotteryContract(provider: ethers.providers.Web3Provider) {
  const factory = getLotteryFactoryContract(provider);
  const tx = await factory.createLotteryContract();
  const receipt = await tx.wait();
  return receipt;
}

export async function createLottery(
  contractAddress: string,
  provider: ethers.providers.Web3Provider,
  params: {
    themeName: string;
    themeDescription: string;
    entryFee: string;
    prizeType: number;
    prizeTokenAddress: string;
    prizeTokenId: string;
    prizeAmount: string;
    maxParticipants: number;
    duration: number;
  }
) {
  const contract = getLotteryContract(contractAddress, provider);
  const signer = provider.getSigner();
  const address = await signer.getAddress();

  // Convert parameters
  const entryFeeWei = ethers.utils.parseEther(params.entryFee);
  const prizeAmountWei = ethers.utils.parseEther(params.prizeAmount);

  let value = ethers.constants.Zero;
  if (params.prizeType === 0) { // ETH prize
    value = prizeAmountWei;
  }

  const tx = await contract.createLottery(
    params.themeName,
    params.themeDescription,
    entryFeeWei,
    params.prizeType,
    params.prizeTokenAddress || ethers.constants.AddressZero,
    params.prizeTokenId || '0',
    prizeAmountWei,
    params.maxParticipants,
    params.duration,
    { value }
  );

  const receipt = await tx.wait();
  return receipt;
}

export async function joinLottery(
  contractAddress: string,
  provider: ethers.providers.Web3Provider,
  lotteryId: number,
  entryFee: string
) {
  const contract = getLotteryContract(contractAddress, provider);
  const entryFeeWei = ethers.utils.parseEther(entryFee);

  const tx = await contract.joinLottery(lotteryId, { value: entryFeeWei });
  const receipt = await tx.wait();
  return receipt;
}

export async function startLotteryDrawing(
  contractAddress: string,
  provider: ethers.providers.Web3Provider,
  lotteryId: number
) {
  const contract = getLotteryContract(contractAddress, provider);

  const tx = await contract.startDrawing(lotteryId);
  const receipt = await tx.wait();
  return receipt;
}

export async function claimPrize(
  contractAddress: string,
  provider: ethers.providers.Web3Provider,
  lotteryId: number
) {
  const contract = getLotteryContract(contractAddress, provider);

  const tx = await contract.claimPrize(lotteryId);
  const receipt = await tx.wait();
  return receipt;
}

// View functions
export async function getLotteryDetails(
  contractAddress: string,
  provider: ethers.providers.Web3Provider,
  lotteryId: number
) {
  const contract = getLotteryContract(contractAddress, provider);
  const lottery = await contract.getLottery(lotteryId);

  return {
    id: lottery.id.toNumber(),
    creator: lottery.creator,
    themeName: lottery.themeName,
    themeDescription: lottery.themeDescription,
    entryFee: ethers.utils.formatEther(lottery.entryFee),
    prizeType: lottery.prizeType,
    prizeTokenAddress: lottery.prizeTokenAddress,
    prizeTokenId: lottery.prizeTokenId.toString(),
    prizeAmount: ethers.utils.formatEther(lottery.prizeAmount),
    maxParticipants: lottery.maxParticipants.toNumber(),
    currentParticipants: lottery.currentParticipants.toNumber(),
    startTime: new Date(lottery.startTime.toNumber() * 1000),
    endTime: new Date(lottery.endTime.toNumber() * 1000),
    state: lottery.state,
    winner: lottery.winner,
    prizeClaimed: lottery.prizeClaimed,
  };
}

export async function getLotteryParticipants(
  contractAddress: string,
  provider: ethers.providers.Web3Provider,
  lotteryId: number
) {
  const contract = getLotteryContract(contractAddress, provider);
  return await contract.getLotteryParticipants(lotteryId);
}

// Utility functions
export function getNetworkConfig() {
  const network = process.env.NEXT_PUBLIC_NETWORK || 'base';
  return CONTRACT_ADDRESSES[network as keyof typeof CONTRACT_ADDRESSES];
}

export async function estimateGas(
  contract: ethers.Contract,
  method: string,
  params: any[],
  value?: ethers.BigNumber
) {
  try {
    const gasEstimate = await contract.estimateGas[method](...params, value ? { value } : {});
    return gasEstimate;
  } catch (error) {
    console.error('Error estimating gas:', error);
    throw error;
  }
}

export async function getGasPrice(provider: ethers.providers.Web3Provider) {
  try {
    return await provider.getGasPrice();
  } catch (error) {
    console.error('Error getting gas price:', error);
    // Fallback to a reasonable gas price
    return ethers.utils.parseUnits('30', 'gwei');
  }
}

