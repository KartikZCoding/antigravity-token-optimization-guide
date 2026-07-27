import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { WalletType } from '../../types';
import { useCreateLiquidityTransfer } from '../../api/liquidityTransfers';
import { useQueryClient } from '@tanstack/react-query';
import { queryKeys } from '../../utils/queryKeys';

const schema = z.object({
  sourceWallet: z.nativeEnum(WalletType),
  destinationWallet: z.nativeEnum(WalletType),
  amount: z.number().positive('Amount must be positive'),
  notes: z.string().min(1, 'Notes are required').max(500),
}).refine((data) => data.sourceWallet !== data.destinationWallet, {
  message: "Source and destination wallets must be different",
  path: ["destinationWallet"]
});

type FormData = z.infer<typeof schema>;

interface Props {
  isOpen: boolean;
  onClose: () => void;
  userId: string;
}

export const TransferForm: React.FC<Props> = ({ isOpen, onClose, userId }) => {
  const queryClient = useQueryClient();
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      sourceWallet: WalletType.Online,
      destinationWallet: WalletType.Offline,
    }
  });

  const { mutate: createTransfer, isPending } = useCreateLiquidityTransfer();

  if (!isOpen) return null;

  const onSubmit = (data: FormData) => {
    createTransfer(
      { ...data, userId },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: [queryKeys.LIQUIDITY_TRANSFERS] });
          queryClient.invalidateQueries({ queryKey: [queryKeys.DASHBOARD] });
          reset();
          onClose();
        },
      }
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="p-5 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">New Liquidity Transfer</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
            &times;
          </button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Source Wallet</label>
            <select
              {...register('sourceWallet', { valueAsNumber: true })}
              className="w-full rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white"
            >
              <option value={WalletType.Online}>Online</option>
              <option value={WalletType.Offline}>Offline</option>
            </select>
            {errors.sourceWallet && <p className="text-red-500 text-xs mt-1">{errors.sourceWallet.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Destination Wallet</label>
            <select
              {...register('destinationWallet', { valueAsNumber: true })}
              className="w-full rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white"
            >
              <option value={WalletType.Online}>Online</option>
              <option value={WalletType.Offline}>Offline</option>
            </select>
            {errors.destinationWallet && <p className="text-red-500 text-xs mt-1">{errors.destinationWallet.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Amount</label>
            <input
              type="number"
              step="0.01"
              {...register('amount', { valueAsNumber: true })}
              className="w-full rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white"
              placeholder="0.00"
            />
            {errors.amount && <p className="text-red-500 text-xs mt-1">{errors.amount.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Notes</label>
            <textarea
              {...register('notes')}
              className="w-full rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3 py-2 text-gray-900 dark:text-white"
              placeholder="Reason for transfer"
              rows={3}
            />
            {errors.notes && <p className="text-red-500 text-xs mt-1">{errors.notes.message}</p>}
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-md"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md disabled:opacity-50"
            >
              {isPending ? 'Transferring...' : 'Transfer Funds'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
