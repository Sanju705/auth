import { create } from 'zustand';
import axios from 'axios';

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  rating: number;
  images: string[];
  thumbnail: string;
}

interface ProductsState {
  products: Product[];
  total: number;
  categories: string[];
  loading: boolean;
  fetchProducts: (params?: { limit?: number; skip?: number; category?: string }) => Promise<void>;
  searchProducts: (query: string) => Promise<void>;
  fetchProduct: (id: number) => Promise<Product | null>;
  fetchCategories: () => Promise<void>;
  clearProducts: () => void;
}

export const useProductsStore = create<ProductsState>((set, get) => ({
  products: [],
  total: 0,
  categories: [],
  loading: false,

  fetchProducts: async (params = { limit: 10, skip: 0 }) => {
    set({ loading: true });
    try {
      const url = new URL('https://dummyjson.com/products');
      Object.entries(params).forEach(([key, value]) => {
        if (value) url.searchParams.append(key, String(value));
      });
      const response = await axios.get(url.toString());
      set({ products: response.data.products, total: response.data.total });
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      set({ loading: false });
    }
  },

  searchProducts: async (query: string) => {
    set({ loading: true });
    try {
      const response = await axios.get(`https://dummyjson.com/products/search?q=${query}`);
      set({ products: response.data.products, total: response.data.total });
    } catch (error) {
      console.error('Failed to search products:', error);
    } finally {
      set({ loading: false });
    }
  },

  fetchProduct: async (id: number) => {
    try {
      const response = await axios.get(`https://dummyjson.com/products/${id}`);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch product:', error);
      return null;
    }
  },

  fetchCategories: async () => {
    try {
      const response = await axios.get('https://dummyjson.com/products/categories');
      set({ categories: response.data });
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    }
  },

  clearProducts: () => set({ products: [], total: 0 }),
}));
