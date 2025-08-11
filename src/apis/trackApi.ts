import { SPOTIFY_BASE_URL } from "../configs/commonConfig";
import api from "../models/api";

export const getTrackDetail = async (id: string) => {
  const res = await api.get(`${SPOTIFY_BASE_URL}/tracks/${id}`);
  return res.data;
};
