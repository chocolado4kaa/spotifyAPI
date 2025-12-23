import styles from "./profile.module.scss";
import { Button } from "../../common/Button/Button";
import { useNavigate } from "react-router";
import { useSpotifyQuery } from "../../../services/hooks/useSpotifyQuery";
import type { SpotifyUser } from "../../../shared/interfaces/spotify";
import { useAuthStore } from "../../../services/store/useAuthStore";

export const UserProfile = () => {
  const navigate = useNavigate();
  const { data: user } = useSpotifyQuery<SpotifyUser>("me", "userProfile");
  const clearToken = useAuthStore((state) => state.logout);

  if (!user) return null;

  const logOut = () => {
    sessionStorage.removeItem("code_verifier");
    clearToken();
    navigate("/login");
  };

  const imageUrl =
    user.images && user.images.length > 0 ? user.images[0].url : undefined;

  return (
    <div className={styles.profile}>
      <div className={styles.profileContainer}>
        <div className={styles.user}>
          <img src={imageUrl} alt="Profile" />
          <div className={styles.userInfo}>
            <h1>Welcome, {user.display_name}!</h1>
            <p>Email: {user.email}</p>
            <p>Followers: {user.followers.total}</p>
            <p>Plan: {user.product}</p>
          </div>
        </div>
        <div className={styles.buttonContainer}>
          <Button onClick={() => navigate("/")}>go to main</Button>
          <Button onClick={() => logOut()}>log out</Button>
        </div>
      </div>
    </div>
  );
};
