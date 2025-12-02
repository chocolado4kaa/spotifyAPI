import { USER_PROFILE_ENDPOINT } from "../../shared/const/urls";
import type { SpotifyUser } from "../../shared/interfaces/spotify";

export const fetchUserProfile = async (token: string): Promise<SpotifyUser> => {
  const response = await fetch(USER_PROFILE_ENDPOINT, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch user profile");
  }

  return response.json();
};