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
}

export interface AuthUser {
  id: string;
  email: string;
  name: string | null;
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

export interface WatchlistItem {
  id: string;
  coinId: string;
  symbol: string;
  name: string;
  image: string | null;
  createdAt: string;
}

export interface Holding {
  id: string;
  coinId: string;
  symbol: string;
  name: string;
  image: string | null;
  amount: number;
  buyPrice: number;
  currentPrice: number;
  currentValue: number;
  cost: number;
  profit: number;
  profitPct: number;
}

export interface PortfolioResponse {
  holdings: Holding[];
  summary: {
    totalValue: number;
    totalCost: number;
    totalProfit: number;
    totalProfitPct: number;
  };
}

export type AlertDirection = 'above' | 'below';

export interface PriceAlert {
  id: string;
  coinId: string;
  symbol: string;
  target: number;
  direction: AlertDirection;
  triggered: boolean;
  createdAt: string;
}
