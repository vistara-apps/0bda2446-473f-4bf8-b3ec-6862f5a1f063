'use client';

import { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Clock, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';

export type TransactionStatus = 'pending' | 'confirmed' | 'failed' | 'cancelled';

interface TransactionStatusProps {
  status: TransactionStatus;
  txHash?: string;
  network?: string;
  message?: string;
  onClose?: () => void;
  className?: string;
}

export function TransactionStatus({
  status,
  txHash,
  network = 'base',
  message,
  onClose,
  className,
}: TransactionStatusProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (status === 'confirmed' || status === 'failed') {
      // Auto-hide after 5 seconds for final states
      const timer = setTimeout(() => {
        setIsVisible(false);
        onClose?.();
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [status, onClose]);

  if (!isVisible) return null;

  const getStatusConfig = () => {
    switch (status) {
      case 'pending':
        return {
          icon: Clock,
          color: 'text-yellow-500',
          bgColor: 'bg-yellow-50',
          borderColor: 'border-yellow-200',
          title: 'Transaction Pending',
          description: message || 'Your transaction is being processed...',
        };
      case 'confirmed':
        return {
          icon: CheckCircle,
          color: 'text-green-500',
          bgColor: 'bg-green-50',
          borderColor: 'border-green-200',
          title: 'Transaction Confirmed',
          description: message || 'Your transaction has been successfully confirmed!',
        };
      case 'failed':
        return {
          icon: XCircle,
          color: 'text-red-500',
          bgColor: 'bg-red-50',
          borderColor: 'border-red-200',
          title: 'Transaction Failed',
          description: message || 'Your transaction could not be completed.',
        };
      case 'cancelled':
        return {
          icon: XCircle,
          color: 'text-gray-500',
          bgColor: 'bg-gray-50',
          borderColor: 'border-gray-200',
          title: 'Transaction Cancelled',
          description: message || 'Your transaction was cancelled.',
        };
      default:
        return {
          icon: Clock,
          color: 'text-blue-500',
          bgColor: 'bg-blue-50',
          borderColor: 'border-blue-200',
          title: 'Processing',
          description: 'Please wait...',
        };
    }
  };

  const config = getStatusConfig();
  const Icon = config.icon;

  const getExplorerUrl = (hash: string) => {
    const baseUrls = {
      base: 'https://basescan.org',
      'base-goerli': 'https://goerli.basescan.org',
    };
    return `${baseUrls[network as keyof typeof baseUrls] || baseUrls.base}/tx/${hash}`;
  };

  return (
    <div
      className={cn(
        'fixed top-4 right-4 z-50 max-w-sm w-full',
        className
      )}
    >
      <div
        className={cn(
          'rounded-lg border p-4 shadow-lg transition-all duration-300',
          config.bgColor,
          config.borderColor
        )}
      >
        <div className="flex items-start gap-3">
          <Icon className={cn('w-5 h-5 mt-0.5', config.color)} />

          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 text-sm">
              {config.title}
            </h3>

            <p className="text-gray-600 text-sm mt-1">
              {config.description}
            </p>

            {txHash && (
              <div className="mt-3">
                <a
                  href={getExplorerUrl(txHash)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800 transition-colors"
                >
                  <span>View on Explorer</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            )}

            {status === 'pending' && (
              <div className="mt-3">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-yellow-500 border-t-transparent rounded-full animate-spin" />
                  <span className="text-xs text-gray-500">Confirming...</span>
                </div>
              </div>
            )}
          </div>

          {onClose && (
            <button
              onClick={() => {
                setIsVisible(false);
                onClose();
              }}
              className="p-1 hover:bg-black/10 rounded transition-colors"
            >
              <XCircle className="w-4 h-4 text-gray-400" />
            </button>
          )}
        </div>

        {/* Progress bar for pending transactions */}
        {status === 'pending' && (
          <div className="mt-3">
            <div className="w-full bg-gray-200 rounded-full h-1">
              <div className="bg-yellow-500 h-1 rounded-full animate-pulse w-1/3" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Hook for managing transaction status
export function useTransactionStatus() {
  const [transactions, setTransactions] = useState<Map<string, TransactionStatusProps>>(new Map());

  const addTransaction = (id: string, status: TransactionStatus, txHash?: string, message?: string) => {
    setTransactions(prev => new Map(prev.set(id, {
      status,
      txHash,
      message,
      onClose: () => removeTransaction(id),
    })));
  };

  const updateTransaction = (id: string, updates: Partial<TransactionStatusProps>) => {
    setTransactions(prev => {
      const current = prev.get(id);
      if (!current) return prev;

      return new Map(prev.set(id, { ...current, ...updates }));
    });
  };

  const removeTransaction = (id: string) => {
    setTransactions(prev => {
      const newMap = new Map(prev);
      newMap.delete(id);
      return newMap;
    });
  };

  const clearAll = () => {
    setTransactions(new Map());
  };

  return {
    transactions: Array.from(transactions.entries()),
    addTransaction,
    updateTransaction,
    removeTransaction,
    clearAll,
  };
}

