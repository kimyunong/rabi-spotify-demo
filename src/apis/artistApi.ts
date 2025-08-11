import { SPOTIFY_BASE_URL } from "../configs/commonConfig";
import api from "../models/api";

export const getArtistDetail = async (id: string) => {
  const res = await api.get(`${SPOTIFY_BASE_URL}/artists/${id}`);
  return res.data;
};
