import { create } from "zustand";
import { clearToken, getToken, setToken } from "../api/axios";

type AuthStore = {
  token: string | null;
  sessionExpired: boolean;
  login: (token: string) => void;
  logout: () => void;
  expireSession: () => void;
};

export const useAuthStore = create<AuthStore>((set) => ({
  // Hydrate from the existing localStorage token on first load.
  token: getToken(),
  sessionExpired: false,

  login: (token) => {
    setToken(token);
    set({ token, sessionExpired: false });
  },

  logout: () => {
    clearToken();
    set({ token: null, sessionExpired: false });
  },

  expireSession: () => {
    set({ token: null, sessionExpired: true });
  },
}));
