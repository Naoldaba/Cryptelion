import axios, { AxiosInstance } from 'axios';
import { env } from '../config/env';
import { upstreamError } from './errors';
import { logger } from './logger';

/**
 * Thin, rate-limit-aware CoinGecko client. A tiny queue spaces requests out so
 * the public API's limits are respected even under bursts from the frontend.
 */
const MIN_INTERVAL_MS = 1200; // ~50 req/min, safely under the free-tier limit

const client: AxiosInstance = axios.create({
  baseURL: env.coingeckoBaseUrl,
  timeout: 15000,
  headers: env.coingeckoApiKey
    ? { 'x-cg-demo-api-key': env.coingeckoApiKey }
    : {},
});

let lastRequest = 0;
let chain: Promise<unknown> = Promise.resolve();

function schedule<T>(task: () => Promise<T>): Promise<T> {
  const run = chain.then(async () => {
    const wait = MIN_INTERVAL_MS - (Date.now() - lastRequest);
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    lastRequest = Date.now();
    return task();
  });
  // Keep the chain alive regardless of individual task failures.
  chain = run.catch(() => undefined);
  return run;
}

export async function cgGet<T = unknown>(
  path: string,
  params?: Record<string, string | number | boolean | undefined>,
): Promise<T> {
  return schedule(async () => {
    try {
      const { data } = await client.get<T>(path, { params });
      return data;
    } catch (err) {
      if (axios.isAxiosError(err)) {
        logger.error(`CoinGecko request failed: ${path}`, {
          status: err.response?.status,
          message: err.message,
        });
      } else {
        logger.error(`CoinGecko request failed: ${path}`, err);
      }
      throw upstreamError('Failed to reach the market data provider');
    }
  });
}
