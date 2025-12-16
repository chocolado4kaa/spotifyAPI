import type { SpotifyPlaylist } from "./SpotifyTracks";

export interface AuthState {
  token: string | null;
  setToken: (token: string | null) => void;
  logout: () => void;

  selectedPlaylist: SpotifyPlaylist | null;
  setSelectedPlaylist: (playlist: SpotifyPlaylist | null) => void;
}
