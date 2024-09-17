import React, { useEffect, useState } from 'react';
import { marketService } from '@/services/marketService';
import { formatCompact, formatPercent } from '@/lib/format';

interface GlobalData {
  active_cryptocurrencies: number;
  markets: number;
  total_market_cap: { usd: number };
  total_volume: { usd: number };
  market_cap_percentage: { btc: number; eth: number };
  market_cap_change_percentage_24h_usd: number;
}

const Stat: React.FC<{ label: string; value: string; accent?: 'up' | 'down' }> = ({ label, value, accent }) => (
  <div className="flex flex-col items-center px-4 py-2">
    <span className="text-xs text-gray-500 uppercase tracking-wide">{label}</span>
    <span
      className={`text-base font-semibold ${
        accent === 'up' ? 'text-green-600' : accent === 'down' ? 'text-red-600' : ''
      }`}
    >
      {value}
    </span>
  </div>
);

const GlobalStats = () => {
  const [data, setData] = useState<GlobalData | null>(null);

  useEffect(() => {
    marketService
      .global()
      .then((res) => setData(res.data))
      .catch((err) => console.error('Error fetching global stats:', err));
  }, []);

  if (!data) return null;

  const change = data.market_cap_change_percentage_24h_usd;

  return (
    <div className="mx-auto my-6 flex flex-wrap items-center justify-center gap-2 divide-x divide-gray-200 rounded-lg border border-gray-100 bg-white px-4 py-3 shadow-sm max-w-5xl">
      <Stat label="Coins" value={data.active_cryptocurrencies.toLocaleString()} />
      <Stat label="Markets" value={data.markets.toLocaleString()} />
      <Stat label="Market Cap" value={`$${formatCompact(data.total_market_cap.usd)}`} />
      <Stat
        label="24h"
        value={formatPercent(change)}
        accent={change >= 0 ? 'up' : 'down'}
      />
      <Stat label="24h Volume" value={`$${formatCompact(data.total_volume.usd)}`} />
      <Stat label="BTC Dominance" value={`${data.market_cap_percentage.btc.toFixed(1)}%`} />
    </div>
  );
};

export default GlobalStats;
