import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "../../../services/store/useAuthStore";
import { fetchUserProfile } from "../../../services/api/spotifyUser";

export const UserProfile = () => {
  const token = useAuthStore((state) => state.token);

  const {
    data: user,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["userProfile"],
    queryFn: () => fetchUserProfile(token!),
    enabled: !!token,
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!user) return null;

  return (
    <div className="profile-card">
      <h1>Welcome, {user.display_name}!</h1>
      <p>Email: {user.email}</p>
      <p>Followers: {user.followers.total}</p>
      <p>Plan: {user.product}</p>
    </div>
  );
};
