'use client';

import { useState } from 'react';
import { X, Calendar, DollarSign, Trophy, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import { LOTTERY_THEMES } from '@/lib/constants';

interface CreateLotteryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateLottery?: (lotteryData: any) => Promise<void>;
}

interface LotteryFormData {
  themeName: string;
  themeDescription: string;
  selectedTheme: string;
  entryFee: string;
  prizeAmount: string;
  prizeType: 'eth' | 'nft';
  maxParticipants: string;
  duration: string;
}

export function CreateLotteryModal({ isOpen, onClose, onCreateLottery }: CreateLotteryModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<LotteryFormData>({
    themeName: '',
    themeDescription: '',
    selectedTheme: '',
    entryFee: '',
    prizeAmount: '',
    prizeType: 'eth',
    maxParticipants: '',
    duration: '7',
  });

  const [isCreating, setIsCreating] = useState(false);

  if (!isOpen) return null;

  const handleInputChange = (field: keyof LotteryFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCreateLottery = async () => {
    if (!onCreateLottery) {
      console.error('onCreateLottery prop is required');
      return;
    }

    setIsCreating(true);
    try {
      const lotteryData = {
        themeName: formData.themeName,
        themeDescription: formData.themeDescription,
        entryFee: formData.entryFee,
        prizeType: formData.prizeType === 'eth' ? 0 : 1, // 0 for ETH, 1 for NFT
        prizeTokenAddress: formData.prizeType === 'nft' ? '0x...' : '', // NFT contract address
        prizeTokenId: formData.prizeType === 'nft' ? '1' : '', // NFT token ID
        prizeAmount: formData.prizeAmount,
        maxParticipants: parseInt(formData.maxParticipants),
        duration: parseInt(formData.duration),
      };

      await onCreateLottery(lotteryData);

      // Reset form and close modal
      setFormData({
        themeName: '',
        themeDescription: '',
        selectedTheme: '',
        entryFee: '',
        prizeAmount: '',
        prizeType: 'eth',
        maxParticipants: '',
        duration: '7',
      });
      setStep(1);
      onClose();
    } catch (error) {
      console.error('Error creating lottery:', error);
      // Error handling is done in the parent component
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold">Create New Lottery</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Progress Steps */}
        <div className="px-6 py-4 border-b">
          <div className="flex items-center gap-4">
            {[1, 2, 3].map((stepNum) => (
              <div key={stepNum} className="flex items-center gap-2">
                <div className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium',
                  step >= stepNum 
                    ? 'bg-primary text-white' 
                    : 'bg-gray-200 text-gray-600'
                )}>
                  {stepNum}
                </div>
                <span className={cn(
                  'text-sm',
                  step >= stepNum ? 'text-textPrimary' : 'text-gray-500'
                )}>
                  {stepNum === 1 && 'Theme'}
                  {stepNum === 2 && 'Rules'}
                  {stepNum === 3 && 'Review'}
                </span>
                {stepNum < 3 && <div className="w-8 h-px bg-gray-300" />}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="p-6">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Lottery Theme
                </label>
                <input
                  type="text"
                  value={formData.themeName}
                  onChange={(e) => handleInputChange('themeName', e.target.value)}
                  placeholder="e.g., Cosmic Treasure Hunt"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Description
                </label>
                <textarea
                  value={formData.themeDescription}
                  onChange={(e) => handleInputChange('themeDescription', e.target.value)}
                  placeholder="Describe your lottery theme and what makes it special..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Choose Theme Category
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {LOTTERY_THEMES.slice(0, 6).map((theme) => (
                    <button
                      key={theme.id}
                      onClick={() => handleInputChange('selectedTheme', theme.id)}
                      className={cn(
                        'p-3 rounded-md border-2 transition-all duration-200 text-left',
                        formData.selectedTheme === theme.id
                          ? 'border-primary bg-primary/10'
                          : 'border-gray-200 hover:border-gray-300'
                      )}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg">{theme.icon}</span>
                        <span className="font-medium text-sm">{theme.name}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    <DollarSign size={16} className="inline mr-1" />
                    Entry Fee (ETH)
                  </label>
                  <input
                    type="number"
                    step="0.001"
                    value={formData.entryFee}
                    onChange={(e) => handleInputChange('entryFee', e.target.value)}
                    placeholder="0.01"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    <Users size={16} className="inline mr-1" />
                    Max Participants
                  </label>
                  <input
                    type="number"
                    value={formData.maxParticipants}
                    onChange={(e) => handleInputChange('maxParticipants', e.target.value)}
                    placeholder="100"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  <Trophy size={16} className="inline mr-1" />
                  Prize Type
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      value="eth"
                      checked={formData.prizeType === 'eth'}
                      onChange={(e) => handleInputChange('prizeType', e.target.value)}
                      className="text-primary"
                    />
                    ETH Prize
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="radio"
                      value="nft"
                      checked={formData.prizeType === 'nft'}
                      onChange={(e) => handleInputChange('prizeType', e.target.value)}
                      className="text-primary"
                    />
                    NFT Prize
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Prize Amount (ETH)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.prizeAmount}
                  onChange={(e) => handleInputChange('prizeAmount', e.target.value)}
                  placeholder="0.5"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  <Calendar size={16} className="inline mr-1" />
                  Duration (days)
                </label>
                <select
                  value={formData.duration}
                  onChange={(e) => handleInputChange('duration', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="1">1 day</option>
                  <option value="3">3 days</option>
                  <option value="7">7 days</option>
                  <option value="14">14 days</option>
                  <option value="30">30 days</option>
                </select>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold">Review Your Lottery</h3>
              
              <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Theme:</span>
                  <span className="font-medium">{formData.themeName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Entry Fee:</span>
                  <span className="font-medium">{formData.entryFee} ETH</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Prize:</span>
                  <span className="font-medium">{formData.prizeAmount} ETH</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Max Participants:</span>
                  <span className="font-medium">{formData.maxParticipants}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Duration:</span>
                  <span className="font-medium">{formData.duration} days</span>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-medium text-blue-900 mb-2">Smart Contract Deployment</h4>
                <p className="text-blue-700 text-sm">
                  Your lottery will be deployed as a smart contract on Base network, 
                  ensuring transparent and verifiable draws.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t bg-gray-50">
          <div className="flex gap-2">
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="btn-secondary"
              >
                Back
              </button>
            )}
          </div>

          <div className="flex gap-2">
            {step < 3 ? (
              <button
                onClick={() => setStep(step + 1)}
                disabled={
                  (step === 1 && (!formData.themeName || !formData.selectedTheme)) ||
                  (step === 2 && (!formData.entryFee || !formData.prizeAmount))
                }
                className="btn-primary disabled:opacity-50"
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleCreateLottery}
                disabled={isCreating}
                className="btn-primary disabled:opacity-50 flex items-center gap-2"
              >
                {isCreating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Creating...
                  </>
                ) : (
                  'Create Lottery'
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
