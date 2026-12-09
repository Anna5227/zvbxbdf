import { createSlice } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addToCart(s, { payload: { product, count = 1 } }) {
      const item = s.items.find((i) => i.id === product.id);
      if (item) item.count += count;
      else s.items.push({ ...product, count });
    },
    increment(s, { payload }) { s.items.find((i) => i.id === payload).count += 1; },
    decrement(s, { payload }) {
      const item = s.items.find((i) => i.id === payload);
      if (item.count > 1) item.count -= 1;
    },
    removeFromCart(s, { payload }) { s.items = s.items.filter((i) => i.id !== payload); },
    clearCart(s) { s.items = []; },
  },
});
export const { addToCart, increment, decrement, removeFromCart, clearCart } = slice.actions;
export default slice.reducer;
