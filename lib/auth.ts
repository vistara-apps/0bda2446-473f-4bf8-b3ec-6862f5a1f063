import { ethers } from 'ethers';

/**
 * Verify a signature against a message
 */
export async function verifySignature(message: string, signature: string): Promise<string | null> {
  try {
    // Recover the address from the signature
    const recoveredAddress = ethers.utils.verifyMessage(message, signature);

    // Verify the signature is valid
    const signer = ethers.utils.verifyMessage(message, signature);

    return signer;
  } catch (error) {
    console.error('Error verifying signature:', error);
    return null;
  }
}

/**
 * Generate a message for signing
 */
export function generateAuthMessage(address: string, action: string): string {
  const timestamp = Math.floor(Date.now() / 1000);
  return `FairDraw Authentication\n\nAddress: ${address}\nAction: ${action}\nTimestamp: ${timestamp}\n\nPlease sign this message to authenticate with FairDraw.`;
}

/**
 * Verify if an address is a valid Ethereum address
 */
export function isValidAddress(address: string): boolean {
  try {
    ethers.utils.getAddress(address);
    return true;
  } catch {
    return false;
  }
}

/**
 * Get checksummed address
 */
export function getChecksumAddress(address: string): string {
  return ethers.utils.getAddress(address);
}

