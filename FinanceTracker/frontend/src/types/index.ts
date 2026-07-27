export const TransactionType = {
  Income: 0,
  Expense: 1
} as const;

export type TransactionType = typeof TransactionType[keyof typeof TransactionType];

export const WalletType = {
  Online: 0,
  Offline: 1
} as const;

export type WalletType = typeof WalletType[keyof typeof WalletType];

export const TransferStatus = {
  Pending: 0,
  Completed: 1,
  Cancelled: 2
} as const;

export type TransferStatus = typeof TransferStatus[keyof typeof TransferStatus];

export interface Transaction {
  id: string;
  amount: number;
  description: string;
  type: TransactionType;
  walletType: WalletType;
  userId: string;
  createdAt: string;
}

export interface CreateTransactionDto {
  amount: number;
  description: string;
  type: TransactionType;
  walletType: WalletType;
  userId: string;
}

export interface LiquidityTransfer {
  id: string;
  sourceWallet: WalletType;
  destinationWallet: WalletType;
  amount: number;
  status: TransferStatus;
  notes: string;
  userId: string;
  createdAt: string;
}

export interface CreateLiquidityTransferDto {
  sourceWallet: WalletType;
  destinationWallet: WalletType;
  amount: number;
  notes: string;
  userId: string;
}

export interface DashboardSummary {
  totalIncome: number;
  totalExpenses: number;
  onlineWalletBalance: number;
  offlineWalletBalance: number;
  netWorth: number;
  recentTransactions: Transaction[];
}
