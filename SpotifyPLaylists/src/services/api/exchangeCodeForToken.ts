import { SPOTIFY_CONFIG } from "../../shared/const/spotifyConfig";
import { AUTH_TOKEN_ENDPOINT } from "../../shared/const/urls";
import type { SpotifyTokenResponse } from "../../shared/interfaces/SpotifyTokenResponse";

export const exchangeCodeForToken = async (
  code: string
): Promise<SpotifyTokenResponse> => {
  const codeVerifier = sessionStorage.getItem("code_verifier");

  if (!codeVerifier) {
    throw new Error("Code verifier not found");
  }

  const payload = new URLSearchParams({
    client_id: SPOTIFY_CONFIG.CLIENT_ID,
    grant_type: "authorization_code",
    code,
    redirect_uri: SPOTIFY_CONFIG.REDIRECT_URI,
    code_verifier: codeVerifier,
  });

  const response = await fetch(AUTH_TOKEN_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: payload,
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error_description || "Failed to exchange token");
  }

  return response.json();
};
