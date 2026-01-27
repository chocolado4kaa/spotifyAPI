import { Link } from "react-router-dom";
import styles from "./header.module.scss";
import { LanguageSwitcher } from "../LanguageSwitcher/LanguageSwitcher";

export const Header = () => {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Spotify Playlists</h1>
      <div className={styles.nav}>
        <LanguageSwitcher />
        <Link to="/" className={styles.link}>
          home
        </Link>
        <Link to="/profile" className={styles.link}>
          profile
        </Link>
      </div>
    </header>
  );
};
