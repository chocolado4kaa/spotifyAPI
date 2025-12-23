import { useCallback } from "react";
import { SPOTIFY_CONFIG } from "../../shared/const/spotifyConfig";
import { generateRandomString, generateCodeChallenge } from "../utils/pkce";

export const useSpotifyLogin = () => {
  const login = useCallback(async () => {
    const codeVerifier = generateRandomString(64);
    const codeChallenge = await generateCodeChallenge(codeVerifier);

    sessionStorage.setItem("code_verifier", codeVerifier);

    const params = new URLSearchParams({
      response_type: "code",
      client_id: SPOTIFY_CONFIG.CLIENT_ID,
      scope: SPOTIFY_CONFIG.SCOPES,
      code_challenge_method: "S256",
      code_challenge: codeChallenge,
      redirect_uri: SPOTIFY_CONFIG.REDIRECT_URI,
    });

    const loginUrl = `${SPOTIFY_CONFIG.AUTH_ENDPOINT}?${params.toString()}`;
    window.location.href = loginUrl;
  }, []);
  return { login };
};
