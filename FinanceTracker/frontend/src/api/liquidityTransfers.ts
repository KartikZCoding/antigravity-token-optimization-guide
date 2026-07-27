import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import apiClient from './apiClient';
import { queryKeys } from '../utils/queryKeys';
import { TransferStatus } from '../types';
import type { LiquidityTransfer, CreateLiquidityTransferDto } from '../types';

export const useLiquidityTransfers = (userId?: string) => {
  return useQuery({
    queryKey: [queryKeys.LIQUIDITY_TRANSFERS, userId],
    queryFn: async () => {
      const { data } = await apiClient.get<LiquidityTransfer[]>(`/liquidity-transfers${userId ? `?userId=${userId}` : ''}`);
      return data;
    },
    enabled: !!userId,
  });
};

export const useCreateLiquidityTransfer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (dto: CreateLiquidityTransferDto) => {
      const { data } = await apiClient.post<LiquidityTransfer>('/liquidity-transfers', dto);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.LIQUIDITY_TRANSFERS] });
    },
  });
};

export const useUpdateTransferStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: TransferStatus }) => {
      const { data } = await apiClient.patch(`/liquidity-transfers/${id}/status`, { id, status });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.LIQUIDITY_TRANSFERS] });
    },
  });
};
