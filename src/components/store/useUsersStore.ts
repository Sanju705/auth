import { create } from 'zustand';
import axios from 'axios';

interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  gender: string;
  company: { name: string };
}

interface UsersState {
  users: User[];
  total: number;
  loading: boolean;
  fetchUsers: (params?: { limit?: number; skip?: number }) => Promise<void>;
  searchUsers: (query: string) => Promise<void>;
  fetchUser: (id: number) => Promise<User | null>;
  clearUsers: () => void;
}

export const useUsersStore = create<UsersState>((set, get) => ({
  users: [],
  total: 0,
  loading: false,
  
  fetchUsers: async (params = { limit: 10, skip: 0 }) => {
    set({ loading: true });
    try {
      const response = await axios.get('https://dummyjson.com/users', {
        params,
      });
      set({ users: response.data.users, total: response.data.total });
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      set({ loading: false });
    }
  },

  searchUsers: async (query: string) => {
    set({ loading: true });
    try {
      const response = await axios.get(`https://dummyjson.com/users/search?q=${query}`);
      set({ users: response.data.users, total: response.data.total });
    } catch (error) {
      console.error('Failed to search users:', error);
    } finally {
      set({ loading: false });
    }
  },

  fetchUser: async (id: number) => {
    try {
      const response = await axios.get(`https://dummyjson.com/users/${id}`);
      return response.data;
    } catch (error) {
      console.error('Failed to fetch user:', error);
      return null;
    }
  },

  clearUsers: () => set({ users: [], total: 0 }),
}));
