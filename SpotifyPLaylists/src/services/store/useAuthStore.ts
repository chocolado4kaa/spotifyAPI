import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AuthState } from "../../shared/interfaces/AuthState";

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      setToken: (token) => set({ token }),
      logout: () => set({ token: null, selectedPlaylist: null }),

      selectedPlaylist: null,
      setSelectedPlaylist: (playlist) => set({ selectedPlaylist: playlist }),
    }),
    {
      name: "spotify-storage",
    }
  )
);
