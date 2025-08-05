'use client';

import { create } from 'zustand';
import axios from '@/lib/axios';

interface AuthState {
  accessToken: string | null;
  user: any;
  isLoggingOut: boolean;

  setUser: (user: any) => void;
  setToken: (token: string | null) => void;

  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  hydrate: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  isLoggingOut: false,

  setUser: (user) => set({ user }),
  setToken: (token) => {
    if (typeof window !== 'undefined') {
      token ? sessionStorage.setItem('access_token', token) : sessionStorage.removeItem('access_token');
    }
    set({ accessToken: token });
  },

  login: async (email, password) => {
    const res = await axios.post('/auth/login', { email, password });
    set({
      user: res.data.user,
      accessToken: res.data.access_token,
    });
    sessionStorage.setItem('access_token', res.data.access_token);
  },

  logout: async () => {
    set({ isLoggingOut: true });
    try {
      await axios.post('/auth/logout');
    } catch (err) {
      console.error('Logout failed', err);
    } finally {
      sessionStorage.removeItem('access_token');
      set({ user: null, accessToken: null, isLoggingOut: false });
      window.location.href = '/login';
    }
  },

  hydrate: () => {
    if (typeof window !== 'undefined') {
      const token = sessionStorage.getItem('access_token');
      if (token) set({ accessToken: token });
    }
  }
}));
