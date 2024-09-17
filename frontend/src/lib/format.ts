export function formatCurrency(value: number, currency = 'usd'): string {
  const symbol = currency.toLowerCase() === 'eur' ? '€' : '$';
  return `${symbol}${value.toLocaleString(undefined, { maximumFractionDigits: 8 })}`;
}

export function formatCompact(value: number): string {
  return new Intl.NumberFormat(undefined, {
    notation: 'compact',
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatPercent(value: number): string {
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(2)}%`;
}
