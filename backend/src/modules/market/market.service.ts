import { cached } from '../../lib/cache';
import { cgGet } from '../../lib/coingecko';

export interface MarketCoin {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  total_volume: number;
  high_24h: number;
  low_24h: number;
  price_change_percentage_24h: number;
  sparkline_in_7d?: { price: number[] };
}

export interface MarketListParams {
  vsCurrency: string;
  category?: string;
  order: string;
  perPage: number;
  page: number;
  sparkline: boolean;
}

export const marketService = {
  list(params: MarketListParams) {
    const key = `markets:${JSON.stringify(params)}`;
    return cached(key, () =>
      cgGet<MarketCoin[]>('/coins/markets', {
        vs_currency: params.vsCurrency,
        category: params.category,
        order: params.order,
        per_page: params.perPage,
        page: params.page,
        sparkline: params.sparkline,
        price_change_percentage: '24h',
      }),
    );
  },

  coin(id: string) {
    return cached(`coin:${id}`, () =>
      cgGet(`/coins/${encodeURIComponent(id)}`, {
        localization: false,
        tickers: false,
        community_data: false,
        developer_data: false,
      }),
    );
  },

  chart(id: string, vsCurrency: string, days: number) {
    return cached(`chart:${id}:${vsCurrency}:${days}`, () =>
      cgGet(`/coins/${encodeURIComponent(id)}/market_chart`, {
        vs_currency: vsCurrency,
        days,
      }),
    );
  },

  trending() {
    return cached('trending', () => cgGet('/search/trending'), 120);
  },

  global() {
    return cached('global', () => cgGet('/global'), 120);
  },

  search(query: string) {
    return cached(`search:${query.toLowerCase()}`, () => cgGet('/search', { query }));
  },

  /** Lightweight price lookup used by portfolio & alerts. Returns { coinId: usdPrice }. */
  async prices(ids: string[], vsCurrency = 'usd'): Promise<Record<string, number>> {
    if (ids.length === 0) return {};
    const key = `prices:${vsCurrency}:${[...ids].sort().join(',')}`;
    const data = await cached(
      key,
      () =>
        cgGet<Record<string, Record<string, number>>>('/simple/price', {
          ids: ids.join(','),
          vs_currencies: vsCurrency,
        }),
      30,
    );
    const out: Record<string, number> = {};
    for (const id of ids) out[id] = data[id]?.[vsCurrency] ?? 0;
    return out;
  },
};
