import React, { useCallback, useEffect, useState } from 'react';
import { portfolioService } from '@/services/portfolioService';
import { marketService } from '@/services/marketService';
import { formatCurrency, formatPercent } from '@/lib/format';
import type { PortfolioResponse } from '@/types';

interface SearchResult {
  id: string;
  symbol: string;
  name: string;
  thumb: string;
}

const PortfolioView = () => {
  const [data, setData] = useState<PortfolioResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // add-holding form state
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [selected, setSelected] = useState<SearchResult | null>(null);
  const [amount, setAmount] = useState('');
  const [buyPrice, setBuyPrice] = useState('');
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setData(await portfolioService.get());
      setError(null);
    } catch {
      setError('Could not load your portfolio.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // debounce coin search
  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      return;
    }
    const t = setTimeout(async () => {
      try {
        const res = await marketService.search(query.trim());
        setResults((res.coins ?? []).slice(0, 6));
      } catch {
        setResults([]);
      }
    }, 300);
    return () => clearTimeout(t);
  }, [query]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected || !amount || !buyPrice) return;
    setSaving(true);
    try {
      await portfolioService.add({
        coinId: selected.id,
        symbol: selected.symbol,
        name: selected.name,
        image: selected.thumb,
        amount: Number(amount),
        buyPrice: Number(buyPrice),
      });
      setSelected(null);
      setQuery('');
      setAmount('');
      setBuyPrice('');
      setResults([]);
      await load();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    await portfolioService.remove(id);
    await load();
  };

  const summary = data?.summary;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-semibold">Portfolio</h1>

      {/* Summary cards */}
      {summary && (
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Value</p>
            <p className="text-2xl font-semibold">{formatCurrency(summary.totalValue)}</p>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Cost</p>
            <p className="text-2xl font-semibold">{formatCurrency(summary.totalCost)}</p>
          </div>
          <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total P/L</p>
            <p className={`text-2xl font-semibold ${summary.totalProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatCurrency(summary.totalProfit)} ({formatPercent(summary.totalProfitPct)})
            </p>
          </div>
        </div>
      )}

      {/* Add holding */}
      <form onSubmit={handleAdd} className="mb-8 rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold">Add a holding</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
          <div className="relative sm:col-span-2">
            <input
              value={selected ? `${selected.name} (${selected.symbol.toUpperCase()})` : query}
              onChange={(e) => {
                setSelected(null);
                setQuery(e.target.value);
              }}
              placeholder="Search coin…"
              className="w-full rounded-md border border-gray-200 px-3 py-2 focus:border-black focus:outline-none"
            />
            {results.length > 0 && !selected && (
              <ul className="absolute z-20 mt-1 max-h-60 w-full overflow-auto rounded-md border border-gray-100 bg-white shadow-lg">
                {results.map((r) => (
                  <li
                    key={r.id}
                    onClick={() => {
                      setSelected(r);
                      setResults([]);
                    }}
                    className="flex cursor-pointer items-center gap-2 px-3 py-2 hover:bg-gray-50"
                  >
                    <img src={r.thumb} alt={r.name} className="h-5 w-5" />
                    <span className="text-sm">{r.name}</span>
                    <span className="text-xs uppercase text-gray-400">{r.symbol}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <input
            type="number"
            step="any"
            min="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount"
            className="rounded-md border border-gray-200 px-3 py-2 focus:border-black focus:outline-none"
          />
          <input
            type="number"
            step="any"
            min="0"
            value={buyPrice}
            onChange={(e) => setBuyPrice(e.target.value)}
            placeholder="Buy price (USD)"
            className="rounded-md border border-gray-200 px-3 py-2 focus:border-black focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={saving || !selected || !amount || !buyPrice}
          className="mt-4 rounded-md bg-black px-5 py-2 font-semibold text-white transition hover:bg-gray-800 disabled:opacity-50"
        >
          {saving ? 'Adding…' : 'Add holding'}
        </button>
      </form>

      {/* Holdings table */}
      {loading ? (
        <p className="text-gray-500">Loading…</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : data && data.holdings.length > 0 ? (
        <div className="overflow-x-auto rounded-xl border border-gray-100 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-gray-100 text-gray-500">
              <tr>
                <th className="px-4 py-3">Coin</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3">Buy Price</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Value</th>
                <th className="px-4 py-3">P/L</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {data.holdings.map((h) => (
                <tr key={h.id} className="border-b border-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {h.image && <img src={h.image} alt={h.name} className="h-6 w-6" />}
                      <span className="font-semibold">{h.name}</span>
                      <span className="text-xs uppercase text-gray-400">{h.symbol}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">{h.amount}</td>
                  <td className="px-4 py-3">{formatCurrency(h.buyPrice)}</td>
                  <td className="px-4 py-3">{formatCurrency(h.currentPrice)}</td>
                  <td className="px-4 py-3">{formatCurrency(h.currentValue)}</td>
                  <td className={`px-4 py-3 font-semibold ${h.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {formatCurrency(h.profit)} ({formatPercent(h.profitPct)})
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleDelete(h.id)}
                      className="text-xs text-red-500 hover:underline"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-gray-500">No holdings yet. Add your first one above.</p>
      )}
    </div>
  );
};

export default PortfolioView;
