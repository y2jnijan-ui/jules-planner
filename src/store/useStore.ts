import { create } from 'zustand';

interface AppState {
  user: { name: string; email: string } | null;
  currentSpace: string | null;
  activeTab: string;
  setUser: (user: { name: string; email: string } | null) => void;
  setCurrentSpace: (spaceId: string | null) => void;
  setActiveTab: (tabId: string) => void;
}

export const useStore = create<AppState>((set) => ({
  user: { name: 'Alex', email: 'alex@example.com' },
  currentSpace: null,
  activeTab: 'home',
  setUser: (user) => set({ user }),
  setCurrentSpace: (currentSpace) => set({ currentSpace }),
  setActiveTab: (activeTab) => set({ activeTab }),
}));
