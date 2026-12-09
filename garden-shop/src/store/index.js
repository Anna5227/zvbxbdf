import { configureStore } from '@reduxjs/toolkit';
import catalog from './slices/catalogSlice';
import cart from './slices/cartSlice';

const KEY = 'garden-cart';
const load = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) ?? undefined; } catch { return undefined; }
};

export const store = configureStore({
  reducer: { catalog, cart },
  preloadedState: { cart: load() },
});

store.subscribe(() => {
  try { localStorage.setItem(KEY, JSON.stringify(store.getState().cart)); } catch { /* ignore */ }
});
