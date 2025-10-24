import { create } from 'zustand';
import type { User, UserSettings, Subscription } from './types';

interface AppState {
  user: User | null;
  settings: UserSettings | null;
  subscriptions: Subscription[];
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setSettings: (settings: UserSettings) => void;
  setSubscriptions: (subscriptions: Subscription[]) => void;
  addSubscription: (subscription: Subscription) => void;
  updateSubscription: (subscription: Subscription) => void;
  deleteSubscription: (id: string) => void;
  setLoading: (loading: boolean) => void;
  reset: () => void;
}

export const useStore = create<AppState>((set) => ({
  user: null,
  settings: null,
  subscriptions: [],
  isLoading: true,
  setUser: (user) => set({ user }),
  setSettings: (settings) => set({ settings }),
  setSubscriptions: (subscriptions) => set({ subscriptions }),
  addSubscription: (subscription) =>
    set((state) => ({ subscriptions: [...state.subscriptions, subscription] })),
  updateSubscription: (subscription) =>
    set((state) => ({
      subscriptions: state.subscriptions.map((s) =>
        s.id === subscription.id ? subscription : s
      ),
    })),
  deleteSubscription: (id) =>
    set((state) => ({
      subscriptions: state.subscriptions.filter((s) => s.id !== id),
    })),
  setLoading: (isLoading) => set({ isLoading }),
  reset: () => set({ user: null, settings: null, subscriptions: [], isLoading: false }),
}));
