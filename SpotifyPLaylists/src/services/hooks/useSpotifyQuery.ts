import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "../store/useAuthStore";
import { fetchFromSpotify } from "../api/fetchFromSpotify";

export const useSpotifyQuery = <T>(endpoint: string, queryKey: string) => {
  const token = useAuthStore((s) => s.token);

  const query = useQuery<T>({
    queryKey: [queryKey],
    queryFn: () => fetchFromSpotify<T>(token!, endpoint),
    enabled: !!token,
  });

  return { token, ...query };
};
