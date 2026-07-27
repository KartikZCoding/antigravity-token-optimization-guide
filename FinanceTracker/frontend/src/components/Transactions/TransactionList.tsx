import React from 'react';
import { TransactionType, WalletType } from '../../types';
import type { Transaction } from '../../types';
import { formatCurrency } from '../../utils/formatCurrency';
import { useDeleteTransaction } from '../../api/transactions';

interface Props {
  transactions: Transaction[];
  isLoading: boolean;
  isError: boolean;
}

export const TransactionList: React.FC<Props> = ({ transactions, isLoading, isError }) => {
  const { mutate: deleteTransaction, isPending: isDeleting } = useDeleteTransaction();

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-16 bg-gray-200 dark:bg-gray-800 rounded-lg animate-pulse" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-200">
        Failed to load transactions.
      </div>
    );
  }

  if (transactions.length === 0) {
    return (
      <div className="p-8 text-center text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
        No transactions found.
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-800/50">
              <th className="p-4 text-sm font-medium text-gray-500 dark:text-gray-400">Date</th>
              <th className="p-4 text-sm font-medium text-gray-500 dark:text-gray-400">Description</th>
              <th className="p-4 text-sm font-medium text-gray-500 dark:text-gray-400">Type</th>
              <th className="p-4 text-sm font-medium text-gray-500 dark:text-gray-400">Wallet</th>
              <th className="p-4 text-sm font-medium text-gray-500 dark:text-gray-400 text-right">Amount</th>
              <th className="p-4 text-sm font-medium text-gray-500 dark:text-gray-400 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
            {transactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/25">
                <td className="p-4 text-sm text-gray-900 dark:text-gray-300">
                  {new Date(tx.createdAt).toLocaleDateString('en-IN')}
                </td>
                <td className="p-4 text-sm text-gray-900 dark:text-gray-300">
                  {tx.description}
                </td>
                <td className="p-4 text-sm">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                    tx.type === TransactionType.Income 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' 
                      : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
                  }`}>
                    {tx.type === TransactionType.Income ? 'Income' : 'Expense'}
                  </span>
                </td>
                <td className="p-4 text-sm">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                    tx.walletType === WalletType.Online 
                      ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300' 
                      : 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300'
                  }`}>
                    {tx.walletType === WalletType.Online ? 'Online' : 'Offline'}
                  </span>
                </td>
                <td className={`p-4 text-sm font-semibold text-right ${
                  tx.type === TransactionType.Income 
                    ? 'text-green-600 dark:text-green-400' 
                    : 'text-red-600 dark:text-red-400'
                }`}>
                  {tx.type === TransactionType.Income ? '+' : '-'}
                  {formatCurrency(tx.amount)}
                </td>
                <td className="p-4 text-sm text-center">
                  <button 
                    onClick={() => {
                      if (window.confirm('Are you sure you want to delete this transaction?')) {
                        deleteTransaction(tx.id);
                      }
                    }}
                    disabled={isDeleting}
                    className="text-red-500 hover:text-red-700 disabled:opacity-50"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
