import { create } from 'zustand';

interface AlertState {
  unreadCount: number;
  setUnreadCount: (n: number) => void;
  markAllRead: () => void;
}

export const useAlertStore = create<AlertState>((set) => ({
  unreadCount: 2,
  setUnreadCount: (n) => set({ unreadCount: n }),
  markAllRead: () => set({ unreadCount: 0 }),
}));
