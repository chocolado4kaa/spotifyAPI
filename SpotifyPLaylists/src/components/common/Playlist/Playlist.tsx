import styles from "./playlist.module.scss";
import type { SpotifyPlaylist } from "../../../shared/interfaces/spotify";

export const Playlist = (playlist: SpotifyPlaylist) => {

  return (
    <div className={styles.playlist}>
      <div className={styles.playlistImg}>
        <img src={playlist.images[0]?.url} alt={playlist.name} />
      </div>
      <div className={styles.playlistInfo}>
        <div className={styles.playlistName}>
          <h5>{playlist.name}</h5>
        </div>
        <div className={styles.playlistDetails}>
          <span>{playlist.tracks.total} songs</span>
          <span> • </span>
          <span>By {playlist.owner.display_name}</span>
        </div>
      </div>
    </div>
  );
};
