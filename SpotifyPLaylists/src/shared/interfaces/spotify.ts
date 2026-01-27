export type SpotifyImage = {
  url: string;
  height: number;
  width: number;
}

export type SpotifyUser = {
  id: string;
  display_name: string;
  email: string;
  images: SpotifyImage[];
  followers: {
    total: number;
  };
  product: string;
}

export type SpotifyArtist = {
  id: string;
  name: string;
};


export type SpotifyAlbum = {
  id: string;
  name: string;
  images: SpotifyImage[];
}

export type SpotifyTrack = {
  id: string;
  name: string;
  artists: SpotifyArtist[];
  album: SpotifyAlbum;
  duration_ms: number;
}

export type SpotifyPlaylistTrackItem = {
  added_at: string;
  track: SpotifyTrack | null;
}

export type SpotifyPaging<T> = {
  href: string;
  items: T[];
  limit: number;
  next: string | null;
  offset?: number;
  previous: string | null;
  total: number;
}

export type SpotifyPlaylist = {
  id: string;
  name: string;
  description: string;
  images: SpotifyImage[];
  owner: SpotifyUser;
  tracks: SpotifyPaging<SpotifyPlaylistTrackItem>;
}

export type SpotifyPlaylistsResponse = SpotifyPaging<SpotifyPlaylist>;