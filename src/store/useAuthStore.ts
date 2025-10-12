import { ITwoFactor, IUser } from "@/types/client/store/auth";
import { create } from "zustand";

interface IAuthState {
  user: IUser | null;
  twoFactor: ITwoFactor;
  setUser: (user: IUser) => void;
  clearUser: () => void;
  setTwoFactor: (twoFactor: ITwoFactor) => void;
  clearTwoFactor: () => void;
}

export const useAuthStore = create<IAuthState>((set) => ({
  user: null,
  twoFactor: {
    code: 1,
    message: "",
    valid: true,
  },
  setUser: (user) => set({ user }),
  setTwoFactor: (twoFactor: ITwoFactor) => set({ twoFactor }),
  clearUser: () => set({ user: null }),
  clearTwoFactor: () =>
    set({ twoFactor: { code: 1, message: "", valid: true } }),
}));
