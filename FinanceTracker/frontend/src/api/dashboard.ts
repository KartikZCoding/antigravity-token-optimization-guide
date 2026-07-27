import { useQuery } from '@tanstack/react-query';
import apiClient from './apiClient';
import { queryKeys } from '../utils/queryKeys';
import type { DashboardSummary } from '../types';

export const useDashboardSummary = (userId?: string) => {
  return useQuery({
    queryKey: [queryKeys.DASHBOARD, userId],
    queryFn: async () => {
      const { data } = await apiClient.get<DashboardSummary>(`/dashboard/summary?userId=${userId}`);
      return data;
    },
    enabled: !!userId,
  });
};
