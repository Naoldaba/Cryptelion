import { apiClient } from './apiClient';
import type { AlertDirection, PriceAlert } from '../types';

export interface AlertInput {
  coinId: string;
  symbol: string;
  target: number;
  direction: AlertDirection;
}

export const alertsService = {
  async list(): Promise<PriceAlert[]> {
    const { data } = await apiClient.get<PriceAlert[]>('/alerts');
    return data;
  },

  async create(input: AlertInput): Promise<PriceAlert> {
    const { data } = await apiClient.post<PriceAlert>('/alerts', input);
    return data;
  },

  async remove(id: string): Promise<void> {
    await apiClient.delete(`/alerts/${id}`);
  },
};
