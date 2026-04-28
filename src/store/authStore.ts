import { create } from 'zustand';

interface AuthState {
  isAuthenticated: boolean;
  userId: string | null;
  signIn: (userId: string) => void;
  signOut: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: true, // set to true for development — flip to false to test onboarding
  userId: 'dev-user-1',
  signIn: (userId) => set({ isAuthenticated: true, userId }),
  signOut: () => set({ isAuthenticated: false, userId: null }),
}));
