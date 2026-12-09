import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getCategories, getProducts, getCategory } from '../../api';

export const fetchCategories = createAsyncThunk('catalog/categories', getCategories);
export const fetchProducts = createAsyncThunk('catalog/products', getProducts);
export const fetchCategoryProducts = createAsyncThunk('catalog/category', getCategory);

const slice = createSlice({
  name: 'catalog',
  initialState: {
    categories: [],
    products: [],
    categoryProducts: [],
    categoryTitle: '',
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchCategories.fulfilled, (s, a) => { s.categories = a.payload; })
      .addCase(fetchProducts.fulfilled, (s, a) => { s.products = a.payload; })
      .addCase(fetchCategoryProducts.pending, (s) => { s.status = 'loading'; })
      .addCase(fetchCategoryProducts.fulfilled, (s, a) => {
        const d = a.payload;
        s.categoryProducts = Array.isArray(d) ? d : d.data ?? [];
        s.categoryTitle = d.category?.title ?? '';
        s.status = 'done';
      })
      .addMatcher((a) => a.type.startsWith('catalog/') && a.type.endsWith('/rejected'), (s, a) => {
        s.status = 'error';
        s.error = a.error.message;
      });
  },
});
export default slice.reducer;
