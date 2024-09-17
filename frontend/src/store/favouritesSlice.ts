import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface FavouriteCoin {
  id: string;
  price: number;
  image: string;
  name: string;
  symbol?: string;
}

const favouriteSlice = createSlice({
  name: 'favourites',
  initialState: { list: [] as FavouriteCoin[] },
  reducers: {
    addToFavourites(state, action: PayloadAction<any>) {
      const newItem = action.payload;
      const exists = state.list.find((item) => item.id === newItem.id);
      if (!exists) {
        state.list.push({
          id: newItem.id,
          price: newItem.current_price ?? newItem.price ?? 0,
          image: newItem.image,
          name: newItem.name ?? newItem.id,
          symbol: newItem.symbol,
        });
      }
    },
    removeFromFavourites(state, action: PayloadAction<{ id: string }>) {
      state.list = state.list.filter((item) => item.id !== action.payload.id);
    },
  },
});

export const favouritesActions = favouriteSlice.actions;
export default favouriteSlice.reducer;
