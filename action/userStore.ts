import { create } from "zustand";

type AuthState = {
  isAdmin: boolean;
  setAdmin: (val: boolean) => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  isAdmin: false,
  setAdmin: (val) => set({ isAdmin: val }),
}));