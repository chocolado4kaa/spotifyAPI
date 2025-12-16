import { AUTH_ENDPOINT, REDIRECT_URI } from "../../shared/const/urls";

export const SPOTIFY_CONFIG = {
  CLIENT_ID: import.meta.env.VITE_CLIENT_ID as string,
  AUTH_ENDPOINT: AUTH_ENDPOINT,
  REDIRECT_URI: REDIRECT_URI,
  SCOPES: [
    "user-read-private", 
    "user-read-email", 
    "user-library-read",
    "playlist-modify-public",
    "playlist-modify-private",
    "playlist-read-private",
    "playlist-read-collaborative",
  ].join(" "), 
};