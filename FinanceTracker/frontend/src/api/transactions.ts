import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from './apiClient';
import { queryKeys } from '../utils/queryKeys';
import { TransactionType, WalletType } from '../types';
import type { Transaction, CreateTransactionDto } from '../types';

export const useTransactions = (userId?: string, type?: TransactionType, walletType?: WalletType) => {
  return useQuery({
    queryKey: [queryKeys.TRANSACTIONS, userId, type, walletType],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (userId) params.append('userId', userId);
      if (type !== undefined) params.append('type', type.toString());
      if (walletType !== undefined) params.append('walletType', walletType.toString());
      
      const { data } = await apiClient.get<Transaction[]>(`/transactions?${params.toString()}`);
      return data;
    },
    enabled: !!userId,
  });
};

export const useCreateTransaction = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (dto: CreateTransactionDto) => {
      const { data } = await apiClient.post<Transaction>('/transactions', dto);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.TRANSACTIONS] });
      queryClient.invalidateQueries({ queryKey: [queryKeys.DASHBOARD] });
      queryClient.invalidateQueries({ queryKey: [queryKeys.WALLET_SUMMARY] });
    },
  });
};

export const useDeleteTransaction = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await apiClient.delete(`/transactions/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.TRANSACTIONS] });
      queryClient.invalidateQueries({ queryKey: [queryKeys.DASHBOARD] });
      queryClient.invalidateQueries({ queryKey: [queryKeys.WALLET_SUMMARY] });
    },
  });
};
