'use client';

import { useState } from 'react';
import { useWallet } from '@/hooks/useWallet';
import { X, Wallet, AlertCircle, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const { connect, isConnecting, error, isConnected } = useWallet();
  const [step, setStep] = useState<'connect' | 'success' | 'error'>('connect');

  const handleConnect = async () => {
    try {
      await connect();
      setStep('success');
      onSuccess?.();
    } catch (err) {
      setStep('error');
    }
  };

  const handleClose = () => {
    setStep('connect');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-md w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold">
            {step === 'connect' && 'Connect Wallet'}
            {step === 'success' && 'Wallet Connected!'}
            {step === 'error' && 'Connection Failed'}
          </h2>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {step === 'connect' && (
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wallet className="w-8 h-8 text-blue-600" />
              </div>

              <h3 className="text-lg font-semibold mb-2">
                Connect Your Wallet
              </h3>

              <p className="text-gray-600 mb-6">
                Connect your wallet to create and join blockchain-verified lotteries on FairDraw.
              </p>

              <div className="space-y-3">
                <div className="bg-gray-50 rounded-lg p-4 text-left">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm">Secure & Private</div>
                      <div className="text-xs text-gray-500">Your funds stay in your control</div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 text-left">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm">Blockchain Verified</div>
                      <div className="text-xs text-gray-500">Provably fair lottery draws</div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 text-left">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-4 h-4 text-purple-600" />
                    </div>
                    <div>
                      <div className="font-medium text-sm">Multi-Network Support</div>
                      <div className="text-xs text-gray-500">Works on Base and other networks</div>
                    </div>
                  </div>
                </div>
              </div>

              {error && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600" />
                    <span className="text-sm text-red-700">{error}</span>
                  </div>
                </div>
              )}

              <button
                onClick={handleConnect}
                disabled={isConnecting}
                className="w-full mt-6 bg-primary text-white py-3 px-4 rounded-md hover:opacity-90 transition-all duration-200 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isConnecting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Connecting...
                  </>
                ) : (
                  <>
                    <Wallet className="w-5 h-5" />
                    Connect Wallet
                  </>
                )}
              </button>
            </div>
          )}

          {step === 'success' && (
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>

              <h3 className="text-lg font-semibold mb-2 text-green-700">
                Successfully Connected!
              </h3>

              <p className="text-gray-600 mb-6">
                Your wallet is now connected to FairDraw. You can now create and join lotteries.
              </p>

              <button
                onClick={handleClose}
                className="w-full bg-primary text-white py-3 px-4 rounded-md hover:opacity-90 transition-all duration-200"
              >
                Get Started
              </button>
            </div>
          )}

          {step === 'error' && (
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="w-8 h-8 text-red-600" />
              </div>

              <h3 className="text-lg font-semibold mb-2 text-red-700">
                Connection Failed
              </h3>

              <p className="text-gray-600 mb-6">
                We couldn't connect to your wallet. Please try again or check your wallet extension.
              </p>

              {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
                  <div className="text-sm text-red-700">{error}</div>
                </div>
              )}

              <div className="space-y-3">
                <button
                  onClick={() => {
                    setStep('connect');
                    handleConnect();
                  }}
                  className="w-full bg-primary text-white py-3 px-4 rounded-md hover:opacity-90 transition-all duration-200"
                >
                  Try Again
                </button>

                <button
                  onClick={handleClose}
                  className="w-full bg-gray-200 text-gray-800 py-3 px-4 rounded-md hover:bg-gray-300 transition-all duration-200"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Wallet connection button component
export function WalletConnectButton({
  className,
  onConnect,
}: {
  className?: string;
  onConnect?: () => void;
}) {
  const { isConnected, address, connect, isConnecting } = useWallet();
  const [showModal, setShowModal] = useState(false);

  const handleConnect = async () => {
    if (isConnected) {
      onConnect?.();
    } else {
      setShowModal(true);
    }
  };

  if (isConnected && address) {
    return (
      <div className={cn('flex items-center gap-2', className)}>
        <div className="w-2 h-2 bg-green-500 rounded-full" />
        <span className="text-sm font-medium">
          {address.slice(0, 6)}...{address.slice(-4)}
        </span>
      </div>
    );
  }

  return (
    <>
      <button
        onClick={handleConnect}
        disabled={isConnecting}
        className={cn(
          'bg-primary text-white px-4 py-2 rounded-md hover:opacity-90 transition-all duration-200 disabled:opacity-50 flex items-center gap-2',
          className
        )}
      >
        {isConnecting ? (
          <>
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Connecting...
          </>
        ) : (
          <>
            <Wallet className="w-4 h-4" />
            Connect Wallet
          </>
        )}
      </button>

      <AuthModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSuccess={() => {
          setShowModal(false);
          onConnect?.();
        }}
      />
    </>
  );
}

