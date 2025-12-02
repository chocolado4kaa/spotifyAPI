import { useSpotifyLogin } from "../../../services/hooks/useSpotifyLogin";
import styles from "./login.module.scss";

export const Login = () => {
 const { login } = useSpotifyLogin();

  return (
    <button className={styles.loginbutton} onClick={login} type="button">
      Login with Spotify
    </button>
  );
};
