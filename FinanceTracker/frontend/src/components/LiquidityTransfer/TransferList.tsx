import React from 'react';
import { TransferStatus, WalletType } from '../../types';
import type { LiquidityTransfer } from '../../types';
import { formatCurrency } from '../../utils/formatCurrency';
import { useUpdateTransferStatus } from '../../api/liquidityTransfers';

interface Props {
  transfers: LiquidityTransfer[];
  isLoading: boolean;
  isError: boolean;
}

export const TransferList: React.FC<Props> = ({ transfers, isLoading, isError }) => {
  const { mutate: updateStatus, isPending: isUpdating } = useUpdateTransferStatus();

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
        Failed to load liquidity transfers.
      </div>
    );
  }

  if (transfers.length === 0) {
    return (
      <div className="p-8 text-center text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
        No transfers found.
      </div>
    );
  }

  const getStatusColor = (status: TransferStatus) => {
    switch (status) {
      case TransferStatus.Completed: return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case TransferStatus.Cancelled: return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      case TransferStatus.Pending: return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: TransferStatus) => {
    switch (status) {
      case TransferStatus.Completed: return 'Completed';
      case TransferStatus.Cancelled: return 'Cancelled';
      case TransferStatus.Pending: return 'Pending';
      default: return 'Unknown';
    }
  };

  const getWalletText = (wallet: WalletType) => wallet === WalletType.Online ? 'Online' : 'Offline';

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-800/50">
              <th className="p-4 text-sm font-medium text-gray-500 dark:text-gray-400">Date</th>
              <th className="p-4 text-sm font-medium text-gray-500 dark:text-gray-400">Direction</th>
              <th className="p-4 text-sm font-medium text-gray-500 dark:text-gray-400">Notes</th>
              <th className="p-4 text-sm font-medium text-gray-500 dark:text-gray-400 text-right">Amount</th>
              <th className="p-4 text-sm font-medium text-gray-500 dark:text-gray-400 text-center">Status</th>
              <th className="p-4 text-sm font-medium text-gray-500 dark:text-gray-400 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
            {transfers.map((tf) => (
              <tr key={tf.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/25">
                <td className="p-4 text-sm text-gray-900 dark:text-gray-300">
                  {new Date(tf.createdAt).toLocaleDateString('en-IN')}
                </td>
                <td className="p-4 text-sm text-gray-900 dark:text-gray-300">
                  <span className="font-medium text-gray-600 dark:text-gray-400">{getWalletText(tf.sourceWallet)}</span>
                  <span className="mx-2 text-gray-400">→</span>
                  <span className="font-medium text-gray-600 dark:text-gray-400">{getWalletText(tf.destinationWallet)}</span>
                </td>
                <td className="p-4 text-sm text-gray-900 dark:text-gray-300 max-w-xs truncate">
                  {tf.notes}
                </td>
                <td className="p-4 text-sm font-semibold text-right text-gray-900 dark:text-gray-200">
                  {formatCurrency(tf.amount)}
                </td>
                <td className="p-4 text-sm text-center">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getStatusColor(tf.status)}`}>
                    {getStatusText(tf.status)}
                  </span>
                </td>
                <td className="p-4 text-sm text-center">
                  {tf.status === TransferStatus.Pending && (
                    <div className="flex justify-center gap-2">
                      <button 
                        onClick={() => updateStatus({ id: tf.id, status: TransferStatus.Completed })}
                        disabled={isUpdating}
                        className="text-green-600 hover:text-green-800 dark:text-green-500 dark:hover:text-green-400 disabled:opacity-50 text-xs font-medium"
                      >
                        Complete
                      </button>
                      <button 
                        onClick={() => updateStatus({ id: tf.id, status: TransferStatus.Cancelled })}
                        disabled={isUpdating}
                        className="text-red-600 hover:text-red-800 dark:text-red-500 dark:hover:text-red-400 disabled:opacity-50 text-xs font-medium"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
