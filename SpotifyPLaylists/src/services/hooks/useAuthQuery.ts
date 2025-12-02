import { useQuery } from "@tanstack/react-query";
import { exchangeCodeForToken } from "../api/exchangeCodeForToken";
import { useAuthStore } from "../store/useAuthStore";

export const useAuthQuery = (code: string) => {
  const setToken = useAuthStore((state) => state.setToken);

  return useQuery({
    queryKey: ["spotify-auth", code],
    
    queryFn: async () => {
      if (!code) throw new Error("No code provided");
      const data = await exchangeCodeForToken(code);
      setToken(data.access_token);
      return data;
      
    },

    enabled: !!code,
    retry: false, 
    staleTime: Infinity,
    refetchOnWindowFocus: false,
  });
};