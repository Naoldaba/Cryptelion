import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useAuth } from '@/context/AuthContext';
import { favouritesActions } from '@/store/favouritesSlice';
import { watchlistService } from '@/services/watchlistService';
import type { RootState } from '@/store';

export interface WatchEntry {
  coinId: string;
  symbol: string;
  name: string;
  image?: string | null;
  price?: number;
}

/** Any coin-ish object coming from the market list / detail page. */
interface CoinLike {
  id: string;
  symbol?: string;
  name?: string;
  image?: string;
  current_price?: number;
}

/**
 * Unified watchlist: persists to the backend when the user is signed in,
 * otherwise falls back to the in-memory Redux favourites (guest mode).
 */
export function useWatchlist() {
  const { isAuthenticated } = useAuth();
  const dispatch = useDispatch();
  const guestList = useSelector((state: RootState) => state.favourites.list);

  const [apiList, setApiList] = useState<WatchEntry[]>([]);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!isAuthenticated) return;
    setLoading(true);
    try {
      const items = await watchlistService.list();
      setApiList(items.map((i) => ({ coinId: i.coinId, symbol: i.symbol, name: i.name, image: i.image })));
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated) refresh();
    else setApiList([]);
  }, [isAuthenticated, refresh]);

  const items: WatchEntry[] = isAuthenticated
    ? apiList
    : guestList.map((f) => ({ coinId: f.id, symbol: f.symbol ?? '', name: f.name, image: f.image, price: f.price }));

  const isWatched = useCallback(
    (coinId: string) => items.some((i) => i.coinId === coinId),
    [items],
  );

  const add = useCallback(
    async (coin: CoinLike) => {
      if (isAuthenticated) {
        await watchlistService.add({
          coinId: coin.id,
          symbol: coin.symbol ?? '',
          name: coin.name ?? coin.id,
          image: coin.image,
        });
        await refresh();
      } else {
        dispatch(favouritesActions.addToFavourites(coin));
      }
    },
    [isAuthenticated, dispatch, refresh],
  );

  const remove = useCallback(
    async (coinId: string) => {
      if (isAuthenticated) {
        await watchlistService.remove(coinId);
        setApiList((prev) => prev.filter((i) => i.coinId !== coinId));
      } else {
        dispatch(favouritesActions.removeFromFavourites({ id: coinId }));
      }
    },
    [isAuthenticated, dispatch],
  );

  return { items, loading, isWatched, add, remove, refresh };
}
