import { SPOTIFY_API_BASE } from "../../shared/const/urls";

export const fetchFromSpotify = async <T>(
  token: string,
  endpoint: string,
): Promise<T> => {
  const response = await fetch(`${SPOTIFY_API_BASE}/${endpoint}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch from Spotify");
  }

  return response.json();
};
