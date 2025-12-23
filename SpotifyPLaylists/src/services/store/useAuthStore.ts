import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AuthState } from "../../shared/interfaces/AuthState";

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      setToken: (token) => set({ token }),

      selectedPlaylist: null,
      setSelectedPlaylist: (playlist) => set({ selectedPlaylist: playlist }),

      logout: () => set({ token: null, selectedPlaylist: null }),

    }),
    {
      name: "spotify-storage",
      partialize: (state) => ({
        token: state.token,
      }),
    }
  )
);
