import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';
import { Product, ProductsResponse, ProductsState } from '../types';

const API_URL = 'https://dummyjson.com/products';

interface FetchProductsParams {
  limit?: number;
  skip?: number;
  sortBy?: string;
  order?: 'asc' | 'desc';
}

export const fetchProducts = createAsyncThunk<ProductsResponse, FetchProductsParams>(
  'products/fetchProducts',
  async ({ limit = 12, skip = 0, sortBy = '', order = 'asc' }, { rejectWithValue }) => {
    try {
      let url = `${API_URL}?limit=${limit}&skip=${skip}`;
      if (sortBy) {
        url += `&sortBy=${sortBy}&order=${order}`;
      }
      const response = await axios.get<ProductsResponse>(url);
      return response.data;
    } catch {
      return rejectWithValue('Ошибка загрузки данных');
    }
  }
);

export const fetchProductById = createAsyncThunk<Product, string>(
  'products/fetchProductById',
  async (id, { rejectWithValue }) => {
    try {
      const response = await axios.get<Product>(`${API_URL}/${id}`);
      return response.data;
    } catch {
      return rejectWithValue('Продукт не найден');
    }
  }
);

const initialState: ProductsState = {
  items: [],
  currentProduct: null,
  total: 0,
  skip: 0,
  limit: 12,
  loading: false,
  error: null,
  sortBy: '',
  order: 'asc',
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSortBy: (state, action: PayloadAction<string>) => {
      state.sortBy = action.payload;
    },
    setOrder: (state, action: PayloadAction<'asc' | 'desc'>) => {
      state.order = action.payload;
    },
    clearCurrentProduct: (state) => {
      state.currentProduct = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.products;
        state.total = action.payload.total;
        state.skip = action.payload.skip;
        state.limit = action.payload.limit;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentProduct = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setSortBy, setOrder, clearCurrentProduct, clearError } = productsSlice.actions;
export default productsSlice.reducer;
