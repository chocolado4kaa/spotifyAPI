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