import { apiClient } from './apiClient';
import type { MarketCoin } from '../types';

export interface MarketListQuery {
  vsCurrency?: string;
  category?: string;
  perPage?: number;
  page?: number;
}

export const marketService = {
  async list(query: MarketListQuery = {}): Promise<MarketCoin[]> {
    const { data } = await apiClient.get<MarketCoin[]>('/market/coins', { params: query });
    return data;
  },

  async coin(id: string): Promise<any> {
    const { data } = await apiClient.get(`/market/coins/${encodeURIComponent(id)}`);
    return data;
  },

  async chart(id: string, days = 7, vsCurrency = 'usd'): Promise<{ prices: [number, number][] }> {
    const { data } = await apiClient.get(`/market/coins/${encodeURIComponent(id)}/chart`, {
      params: { days, vsCurrency },
    });
    return data;
  },

  async trending(): Promise<any> {
    const { data } = await apiClient.get('/market/trending');
    return data;
  },

  async global(): Promise<any> {
    const { data } = await apiClient.get('/market/global');
    return data;
  },

  async search(query: string): Promise<any> {
    const { data } = await apiClient.get('/market/search', { params: { query } });
    return data;
  },
};
