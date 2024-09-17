import { apiClient } from './apiClient';
import type { WatchlistItem } from '../types';

export interface WatchInput {
  coinId: string;
  symbol: string;
  name: string;
  image?: string;
}

export const watchlistService = {
  async list(): Promise<WatchlistItem[]> {
    const { data } = await apiClient.get<WatchlistItem[]>('/watchlist');
    return data;
  },

  async add(input: WatchInput): Promise<WatchlistItem> {
    const { data } = await apiClient.post<WatchlistItem>('/watchlist', input);
    return data;
  },

  async remove(coinId: string): Promise<void> {
    await apiClient.delete(`/watchlist/${encodeURIComponent(coinId)}`);
  },
};
