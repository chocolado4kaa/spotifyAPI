import { useSpotifyLogin } from "../../../services/hooks/useSpotifyLogin";
import { Button } from "../../common/Button/Button";
import styles from "./login.module.scss";

export const Login = () => {
  const { login } = useSpotifyLogin();

  return (
    <div className={styles.loginPage}>
      <Button className={styles.loginbutton} onClick={login}>
        Login with Spotify
      </Button>
    </div>
  );
};
