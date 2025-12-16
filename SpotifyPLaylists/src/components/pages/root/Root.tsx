import { useSpotifyQuery } from "../../../services/hooks/useSpotifyQuery";
import { Header } from "../../common/Header/Header";
import { List } from "../../common/List/List";
import { Playlist } from "../../common/Playlist/Playlist";
import styles from "./root.module.scss";
import type { SpotifyPlaylistsResponse } from "../../../shared/interfaces/spotify";

export const MainPage = () => {


  const { data: playlistsResponse } = useSpotifyQuery<SpotifyPlaylistsResponse>(
    "me/playlists",
    "userPlaylists",
  );

  if (!playlistsResponse) return null;
  const playlists = playlistsResponse.items ?? [];

  return (
    <>
      <Header />
      <div className={styles.mainPage}>
        <div className={styles.content}>
          <div className={styles.playlists}>
            <List title="Your Playlists">
              {playlists.map((playlist) => (
                <Playlist key={playlist.id} {...playlist} />
              ))}
            </List>
          </div>

          <div className={styles.guide}>
            
          </div>
        </div>
      </div>
    </>
  );
};
