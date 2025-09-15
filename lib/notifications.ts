// Notification system for user feedback

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  timestamp: Date;
  duration?: number; // in milliseconds
  action?: {
    label: string;
    onClick: () => void;
  };
}

class NotificationManager {
  private listeners: ((notifications: Notification[]) => void)[] = [];
  private notifications: Notification[] = [];
  private nextId = 1;

  // Subscribe to notification updates
  subscribe(listener: (notifications: Notification[]) => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  // Notify all listeners
  private notify() {
    this.listeners.forEach(listener => listener([...this.notifications]));
  }

  // Add a new notification
  add(notification: Omit<Notification, 'id' | 'timestamp'>) {
    const newNotification: Notification = {
      ...notification,
      id: `notification_${this.nextId++}`,
      timestamp: new Date(),
    };

    this.notifications.unshift(newNotification);
    this.notify();

    // Auto-remove after duration
    if (notification.duration !== 0) {
      const duration = notification.duration || 5000; // Default 5 seconds
      setTimeout(() => {
        this.remove(newNotification.id);
      }, duration);
    }

    return newNotification.id;
  }

  // Remove a notification
  remove(id: string) {
    this.notifications = this.notifications.filter(n => n.id !== id);
    this.notify();
  }

  // Clear all notifications
  clear() {
    this.notifications = [];
    this.notify();
  }

  // Get current notifications
  getNotifications() {
    return [...this.notifications];
  }
}

// Global notification manager instance
export const notificationManager = new NotificationManager();

// Convenience functions for different notification types
export function showSuccess(title: string, message: string, duration?: number) {
  return notificationManager.add({
    type: 'success',
    title,
    message,
    duration,
  });
}

export function showError(title: string, message: string, duration?: number) {
  return notificationManager.add({
    type: 'error',
    title,
    message,
    duration,
  });
}

export function showWarning(title: string, message: string, duration?: number) {
  return notificationManager.add({
    type: 'warning',
    title,
    message,
    duration,
  });
}

export function showInfo(title: string, message: string, duration?: number) {
  return notificationManager.add({
    type: 'info',
    title,
    message,
    duration,
  });
}

// Transaction-specific notifications
export function showTransactionPending(txHash: string) {
  return showInfo(
    'Transaction Pending',
    `Transaction submitted. Waiting for confirmation...`,
    0 // Don't auto-remove
  );
}

export function showTransactionSuccess(txHash: string, action: string) {
  return showSuccess(
    'Transaction Successful',
    `${action} completed successfully!`,
    5000
  );
}

export function showTransactionError(error: string) {
  return showError(
    'Transaction Failed',
    `Transaction failed: ${error}`,
    7000
  );
}

// Lottery-specific notifications
export function showLotteryCreated(themeName: string) {
  return showSuccess(
    'Lottery Created!',
    `Your "${themeName}" lottery has been created successfully.`,
    5000
  );
}

export function showLotteryJoined(themeName: string) {
  return showSuccess(
    'Joined Lottery!',
    `You have successfully joined the "${themeName}" lottery.`,
    5000
  );
}

export function showLotteryWon(amount: string, themeName: string) {
  return showSuccess(
    'Congratulations! 🎉',
    `You won ${amount} ETH from the "${themeName}" lottery!`,
    0 // Don't auto-remove
  );
}

export function showLotteryEnded(themeName: string) {
  return showInfo(
    'Lottery Ended',
    `The "${themeName}" lottery has ended. Check for winners soon!`,
    5000
  );
}

// Wallet-specific notifications
export function showWalletConnected(address: string) {
  const shortAddress = `${address.slice(0, 6)}...${address.slice(-4)}`;
  return showSuccess(
    'Wallet Connected',
    `Connected to ${shortAddress}`,
    3000
  );
}

export function showWalletDisconnected() {
  return showInfo(
    'Wallet Disconnected',
    'Your wallet has been disconnected.',
    3000
  );
}

// Export the manager for advanced usage
export { NotificationManager };

