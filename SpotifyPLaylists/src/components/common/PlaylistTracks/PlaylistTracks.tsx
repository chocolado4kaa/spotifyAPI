import { useSpotifyQuery } from "../../../services/hooks/useSpotifyQuery";
import type {
  SpotifyPlaylist,
  SpotifyPlaylistTrackItem,
} from "../../../shared/interfaces/spotify";
import styles from "./playlistTracks.module.scss";
import { useNavigate } from "react-router-dom";

export const PlaylistTracks = ({ playlistId }: { playlistId: string }) => {
  const navigate = useNavigate();

  const {
    data: playlist,
    isLoading,
    error,
  } = useSpotifyQuery<SpotifyPlaylist>(
    `playlists/${playlistId}?market=from_token`,
    `playlist-${playlistId}`,
  );

  if (isLoading)
    return <div className={styles.tracksPanel}>Loading tracks...</div>;

  if (error) {
    const message =
      error instanceof Error ? error.message : "Something went wrong";
    return <div className={styles.tracksPanel}>Error: {message}</div>;
  }

  if (!playlist) return null;

  const items = playlist.tracks?.items ?? [];

  const track = (item: SpotifyPlaylistTrackItem) => {
    const track = item.track;
    if (!track) return null;
    return (
      <div className={styles.trackInfo}>
        <span className={styles.trackName}>{track.name}</span>
        <span className={styles.trackArtists}>
          {track.artists.map((a) => a.name).join(", ")}
        </span>
      </div>
    );
  };

  return (
    <div className={styles.tracksPanel}>
      <div className={styles.header}>
        <button className={styles.backButton} onClick={() => navigate("/")}>
          ← Back
        </button>

        <div className={styles.headerInfo}>
          <h3 className={styles.playlistTitle}>{playlist.name}</h3>
          <p className={styles.playlistMeta}>
            By {playlist.owner.display_name} • {playlist.tracks.total} tracks
          </p>
        </div>
      </div>

      <div className={styles.tracks}>
        <ul className={styles.trackList}>
          {items.map((item, index) => (
            <li key={index} className={styles.trackRow}>
              {track(item)}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
