// Error handling utilities

export interface AppError {
  code: string;
  message: string;
  details?: any;
  timestamp: Date;
}

export class FairDrawError extends Error {
  code: string;
  details?: any;

  constructor(code: string, message: string, details?: any) {
    super(message);
    this.code = code;
    this.details = details;
    this.name = 'FairDrawError';
  }
}

// Error codes
export const ERROR_CODES = {
  // Wallet errors
  WALLET_NOT_CONNECTED: 'WALLET_NOT_CONNECTED',
  WALLET_CONNECTION_FAILED: 'WALLET_CONNECTION_FAILED',
  SIGNATURE_FAILED: 'SIGNATURE_FAILED',
  INSUFFICIENT_BALANCE: 'INSUFFICIENT_BALANCE',

  // Contract errors
  CONTRACT_CALL_FAILED: 'CONTRACT_CALL_FAILED',
  TRANSACTION_FAILED: 'TRANSACTION_FAILED',
  GAS_ESTIMATION_FAILED: 'GAS_ESTIMATION_FAILED',

  // Lottery errors
  LOTTERY_NOT_FOUND: 'LOTTERY_NOT_FOUND',
  LOTTERY_NOT_ACTIVE: 'LOTTERY_NOT_ACTIVE',
  LOTTERY_FULL: 'LOTTERY_FULL',
  ALREADY_JOINED: 'ALREADY_JOINED',
  UNAUTHORIZED: 'UNAUTHORIZED',

  // API errors
  API_REQUEST_FAILED: 'API_REQUEST_FAILED',
  VALIDATION_FAILED: 'VALIDATION_FAILED',

  // Network errors
  NETWORK_ERROR: 'NETWORK_ERROR',
  RPC_ERROR: 'RPC_ERROR',
} as const;

// Error messages
export const ERROR_MESSAGES = {
  [ERROR_CODES.WALLET_NOT_CONNECTED]: 'Please connect your wallet to continue',
  [ERROR_CODES.WALLET_CONNECTION_FAILED]: 'Failed to connect wallet. Please try again',
  [ERROR_CODES.SIGNATURE_FAILED]: 'Failed to sign message. Please try again',
  [ERROR_CODES.INSUFFICIENT_BALANCE]: 'Insufficient balance to complete this transaction',

  [ERROR_CODES.CONTRACT_CALL_FAILED]: 'Smart contract call failed',
  [ERROR_CODES.TRANSACTION_FAILED]: 'Transaction failed. Please try again',
  [ERROR_CODES.GAS_ESTIMATION_FAILED]: 'Failed to estimate gas costs',

  [ERROR_CODES.LOTTERY_NOT_FOUND]: 'Lottery not found',
  [ERROR_CODES.LOTTERY_NOT_ACTIVE]: 'Lottery is not active',
  [ERROR_CODES.LOTTERY_FULL]: 'Lottery is full',
  [ERROR_CODES.ALREADY_JOINED]: 'You have already joined this lottery',
  [ERROR_CODES.UNAUTHORIZED]: 'You are not authorized to perform this action',

  [ERROR_CODES.API_REQUEST_FAILED]: 'Request failed. Please try again',
  [ERROR_CODES.VALIDATION_FAILED]: 'Invalid input data',

  [ERROR_CODES.NETWORK_ERROR]: 'Network error. Please check your connection',
  [ERROR_CODES.RPC_ERROR]: 'Blockchain network error. Please try again',
} as const;

/**
 * Create a standardized error
 */
export function createError(code: string, details?: any): FairDrawError {
  const message = ERROR_MESSAGES[code as keyof typeof ERROR_MESSAGES] || 'An unexpected error occurred';
  return new FairDrawError(code, message, details);
}

/**
 * Handle and log errors
 */
export function handleError(error: any, context?: string): AppError {
  console.error(`Error in ${context || 'unknown context'}:`, error);

  let appError: AppError;

  if (error instanceof FairDrawError) {
    appError = {
      code: error.code,
      message: error.message,
      details: error.details,
      timestamp: new Date(),
    };
  } else if (error?.code) {
    // Handle ethers.js errors
    const code = mapEthersError(error.code);
    appError = {
      code,
      message: ERROR_MESSAGES[code as keyof typeof ERROR_MESSAGES] || error.message,
      details: error,
      timestamp: new Date(),
    };
  } else {
    appError = {
      code: ERROR_CODES.API_REQUEST_FAILED,
      message: error?.message || 'An unexpected error occurred',
      details: error,
      timestamp: new Date(),
    };
  }

  return appError;
}

/**
 * Map ethers.js error codes to our error codes
 */
function mapEthersError(ethersCode: string | number): string {
  const codeMap: { [key: string]: string } = {
    'ACTION_REJECTED': ERROR_CODES.TRANSACTION_FAILED,
    'INSUFFICIENT_FUNDS': ERROR_CODES.INSUFFICIENT_BALANCE,
    'NETWORK_ERROR': ERROR_CODES.NETWORK_ERROR,
    'TIMEOUT': ERROR_CODES.RPC_ERROR,
  };

  return codeMap[ethersCode.toString()] || ERROR_CODES.CONTRACT_CALL_FAILED;
}

/**
 * Retry a function with exponential backoff
 */
export async function retryWithBackoff<T>(
  fn: () => Promise<T>,
  maxRetries: number = 3,
  baseDelay: number = 1000
): Promise<T> {
  let lastError: any;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;

      if (attempt === maxRetries) {
        break;
      }

      // Exponential backoff
      const delay = baseDelay * Math.pow(2, attempt);
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }

  throw lastError;
}

/**
 * Validate transaction parameters
 */
export function validateTransactionParams(params: any): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!params.to) {
    errors.push('Recipient address is required');
  }

  if (params.value && isNaN(Number(params.value))) {
    errors.push('Invalid transaction value');
  }

  if (params.gasLimit && isNaN(Number(params.gasLimit))) {
    errors.push('Invalid gas limit');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

/**
 * Format error for user display
 */
export function formatErrorForUser(error: AppError): string {
  // Add user-friendly formatting
  return `${error.message}${error.details ? ` (${JSON.stringify(error.details)})` : ''}`;
}

