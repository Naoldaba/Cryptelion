import { apiClient } from './apiClient';
import type { PortfolioResponse } from '../types';

export interface HoldingInput {
  coinId: string;
  symbol: string;
  name: string;
  image?: string;
  amount: number;
  buyPrice: number;
}

export const portfolioService = {
  async get(): Promise<PortfolioResponse> {
    const { data } = await apiClient.get<PortfolioResponse>('/portfolio');
    return data;
  },

  async add(input: HoldingInput) {
    const { data } = await apiClient.post('/portfolio', input);
    return data;
  },

  async update(id: string, patch: { amount?: number; buyPrice?: number }) {
    const { data } = await apiClient.put(`/portfolio/${id}`, patch);
    return data;
  },

  async remove(id: string): Promise<void> {
    await apiClient.delete(`/portfolio/${id}`);
  },
};
