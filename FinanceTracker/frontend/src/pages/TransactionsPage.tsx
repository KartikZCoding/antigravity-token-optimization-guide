import React, { useState } from 'react';
import { TransactionType, WalletType } from '../types';
import { useTransactions } from '../api/transactions';
import { TransactionList } from '../components/Transactions/TransactionList';
import { AddTransactionModal } from '../components/Transactions/AddTransactionModal';

const TransactionsPage: React.FC = () => {
  const userId = "00000000-0000-0000-0000-000000000001";
  
  const [typeFilter, setTypeFilter] = useState<TransactionType | undefined>();
  const [walletFilter, setWalletFilter] = useState<WalletType | undefined>();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: transactions, isLoading, isError } = useTransactions(userId, typeFilter, walletFilter);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Transactions</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md shadow-sm"
        >
          Add Transaction
        </button>
      </div>

      <div className="flex gap-4 items-center bg-white dark:bg-gray-900 p-4 rounded-xl border border-gray-200 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Type:</label>
          <select 
            value={typeFilter === undefined ? '' : typeFilter}
            onChange={(e) => setTypeFilter(e.target.value === '' ? undefined : Number(e.target.value) as TransactionType)}
            className="rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-1.5 text-sm text-gray-900 dark:text-white"
          >
            <option value="">All Types</option>
            <option value={TransactionType.Income}>Income</option>
            <option value={TransactionType.Expense}>Expense</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Wallet:</label>
          <select 
            value={walletFilter === undefined ? '' : walletFilter}
            onChange={(e) => setWalletFilter(e.target.value === '' ? undefined : Number(e.target.value) as WalletType)}
            className="rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-1.5 text-sm text-gray-900 dark:text-white"
          >
            <option value="">All Wallets</option>
            <option value={WalletType.Online}>Online</option>
            <option value={WalletType.Offline}>Offline</option>
          </select>
        </div>
      </div>

      <TransactionList 
        transactions={transactions || []} 
        isLoading={isLoading} 
        isError={isError} 
      />

      <AddTransactionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        userId={userId} 
      />
    </div>
  );
};

export default TransactionsPage;
