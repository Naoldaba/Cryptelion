import React, { useCallback, useEffect, useState } from 'react';
import { alertsService } from '@/services/alertsService';
import { marketService } from '@/services/marketService';
import { formatCurrency } from '@/lib/format';
import type { AlertDirection, PriceAlert } from '@/types';

interface SearchResult {
  id: string;
  symbol: string;
  name: string;
  thumb: string;
}

const AlertsView = () => {
  const [alerts, setAlerts] = useState<PriceAlert[]>([]);
  const [loading, setLoading] = useState(true);

  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [selected, setSelected] = useState<SearchResult | null>(null);
  const [target, setTarget] = useState('');
  const [direction, setDirection] = useState<AlertDirection>('above');
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setAlerts(await alertsService.list());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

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

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected || !target) return;
    setSaving(true);
    try {
      await alertsService.create({
        coinId: selected.id,
        symbol: selected.symbol,
        target: Number(target),
        direction,
      });
      setSelected(null);
      setQuery('');
      setTarget('');
      setResults([]);
      await load();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    await alertsService.remove(id);
    await load();
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="mb-2 text-3xl font-semibold">Price Alerts</h1>
      <p className="mb-6 text-sm text-gray-500">
        Get notified when a coin crosses your target. Alerts are checked on the server every minute.
      </p>

      <form onSubmit={handleCreate} className="mb-8 rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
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
          <select
            value={direction}
            onChange={(e) => setDirection(e.target.value as AlertDirection)}
            className="rounded-md border border-gray-200 px-3 py-2 focus:border-black focus:outline-none"
          >
            <option value="above">Rises above</option>
            <option value="below">Falls below</option>
          </select>
          <input
            type="number"
            step="any"
            min="0"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            placeholder="Target (USD)"
            className="rounded-md border border-gray-200 px-3 py-2 focus:border-black focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={saving || !selected || !target}
          className="mt-4 rounded-md bg-black px-5 py-2 font-semibold text-white transition hover:bg-gray-800 disabled:opacity-50"
        >
          {saving ? 'Creating…' : 'Create alert'}
        </button>
      </form>

      {loading ? (
        <p className="text-gray-500">Loading…</p>
      ) : alerts.length === 0 ? (
        <p className="text-gray-500">No alerts yet.</p>
      ) : (
        <ul className="space-y-3">
          {alerts.map((a) => (
            <li
              key={a.id}
              className="flex items-center justify-between rounded-xl border border-gray-100 bg-white px-5 py-4 shadow-sm"
            >
              <div>
                <p className="font-semibold uppercase">{a.symbol}</p>
                <p className="text-sm text-gray-500">
                  When price {a.direction === 'above' ? 'rises above' : 'falls below'}{' '}
                  {formatCurrency(a.target)}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    a.triggered ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}
                >
                  {a.triggered ? 'Triggered' : 'Active'}
                </span>
                <button onClick={() => handleDelete(a.id)} className="text-xs text-red-500 hover:underline">
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AlertsView;
