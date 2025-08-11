import api from "../models/api";
import {
  CreatePlaylistRequest,
  GetCurrentUserPlaylistRequest,
  GetCurrentUserPlaylistResponse,
  getPlaylistItemsRequest,
  GetPlaylistItemsResponse,
  GetPlaylistRequest,
  playlist,
} from "../models/playlist";

export const getCurrentUserPlaylists = async ({
  limit,
  offset,
}: GetCurrentUserPlaylistRequest): Promise<GetCurrentUserPlaylistResponse> => {
  try {
    const response = await api.get(`/me/playlists`, {
      params: { limit, offset },
    });
    return response.data;
  } catch (error) {
    throw new Error(" fail to fetch current user playlist");
  }
};

export const getPlaylist = async (
  params: GetPlaylistRequest
): Promise<playlist> => {
  try {
    const response = await api.get(`/playlists/${params.playlist_id}`, {
      params,
    });
    return response.data;
  } catch (error: any) {
    throw error;
  }
};

export const getPlaylistItems = async (
  params: getPlaylistItemsRequest
): Promise<GetPlaylistItemsResponse> => {
  try {
    const response = await api.get(`/playlists/${params.playlist_id}/tracks`, {
      params,
    });
    return response.data;
  } catch (error: any) {
    throw error;
  }
};

export const createPlaylist = async (
  user_id: string,
  params: CreatePlaylistRequest
): Promise<playlist> => {
  try {
    const { name, playlistPublic, collaborative, description } = params;
    const response = await api.post(`/users/${user_id}/playlists`, {
      name,
      public: playlistPublic,
      collaborative,
      description,
    });
    return response.data;
  } catch (error) {
    throw new Error("fail to create playlist");
  }
};

export const addTrackToPlaylist = async ({
  playlist_id,
  trackUri,
}: {
  playlist_id: string;
  trackUri: string;
}) => {
  const response = await api.post(`/playlists/${playlist_id}/tracks`, {
    uris: [trackUri],
  });
  return response.data;
};
