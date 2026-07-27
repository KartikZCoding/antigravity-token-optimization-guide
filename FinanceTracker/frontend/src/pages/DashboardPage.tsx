import React from 'react';
import { useDashboardSummary } from '../api/dashboard';
import { formatCurrency } from '../utils/formatCurrency';
import { TransactionType, WalletType } from '../types';

const DashboardPage: React.FC = () => {
  const userId = "00000000-0000-0000-0000-000000000001";
  const { data: summary, isLoading, isError, error } = useDashboardSummary(userId);

  if (isLoading) {
    return (
      <div className="p-6 max-w-7xl mx-auto space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-24 bg-gray-200 dark:bg-gray-800 rounded-xl animate-pulse" />
          ))}
        </div>
        <div className="h-64 bg-gray-200 dark:bg-gray-800 rounded-xl animate-pulse mt-8" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-6 max-w-7xl mx-auto">
        <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-200">
          Failed to load dashboard data: {error?.message || 'Unknown error'}
        </div>
      </div>
    );
  }

  if (!summary) return null;

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
      
      {/* Summary Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Total Income */}
        <div className="rounded-xl border p-4 bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-900">
          <p className="text-sm text-green-700 dark:text-green-400">Total Income</p>
          <p className="text-2xl font-bold mt-1 text-green-800 dark:text-green-300">
            {formatCurrency(summary.totalIncome)}
          </p>
        </div>

        {/* Total Expenses */}
        <div className="rounded-xl border p-4 bg-red-50 border-red-200 dark:bg-red-950 dark:border-red-900">
          <p className="text-sm text-red-700 dark:text-red-400">Total Expenses</p>
          <p className="text-2xl font-bold mt-1 text-red-800 dark:text-red-300">
            {formatCurrency(summary.totalExpenses)}
          </p>
        </div>

        {/* Online Balance */}
        <div className="rounded-xl border p-4 bg-blue-50 border-blue-200 dark:bg-blue-950 dark:border-blue-900">
          <p className="text-sm text-blue-700 dark:text-blue-400">Online Balance</p>
          <p className="text-2xl font-bold mt-1 text-blue-800 dark:text-blue-300">
            {formatCurrency(summary.onlineWalletBalance)}
          </p>
        </div>

        {/* Offline Balance */}
        <div className="rounded-xl border p-4 bg-purple-50 border-purple-200 dark:bg-purple-950 dark:border-purple-900">
          <p className="text-sm text-purple-700 dark:text-purple-400">Offline Balance</p>
          <p className="text-2xl font-bold mt-1 text-purple-800 dark:text-purple-300">
            {formatCurrency(summary.offlineWalletBalance)}
          </p>
        </div>

        {/* Net Worth */}
        <div className="rounded-xl border p-4 bg-gray-900 border-gray-800 text-white shadow-lg">
          <p className="text-sm text-gray-300">Net Worth</p>
          <p className="text-3xl font-bold mt-1 text-white">
            {formatCurrency(summary.netWorth)}
          </p>
        </div>
      </div>

      {/* Recent Transactions Section */}
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
        <div className="p-5 border-b border-gray-200 dark:border-gray-800">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Transactions</h2>
        </div>
        
        {summary.recentTransactions.length === 0 ? (
          <div className="p-8 text-center text-gray-500 dark:text-gray-400">
            No transactions found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-800/50">
                  <th className="p-4 text-sm font-medium text-gray-500 dark:text-gray-400">Date</th>
                  <th className="p-4 text-sm font-medium text-gray-500 dark:text-gray-400">Description</th>
                  <th className="p-4 text-sm font-medium text-gray-500 dark:text-gray-400">Type</th>
                  <th className="p-4 text-sm font-medium text-gray-500 dark:text-gray-400">Wallet</th>
                  <th className="p-4 text-sm font-medium text-gray-500 dark:text-gray-400 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                {summary.recentTransactions.map((tx) => (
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
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
