import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addTrackToPlaylist } from "../apis/playlistApi";
import { PAGE_LIMIT } from "../configs/commonConfig";
import toast from "react-hot-toast";

interface Props {
  playlist_id: string;
}

const useAddTrackToPlaylist = ({ playlist_id }: Props) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (trackUri: string) => {
      const cachedQueries = queryClient.getQueriesData<any>({
        queryKey: ["playlist-items"],
      });

      const existingUris: string[] = cachedQueries.flatMap(
        ([queryKey, data]) => {
          if (
            typeof queryKey === "object" &&
            Array.isArray(queryKey) &&
            queryKey[1]?.playlist_id === playlist_id
          ) {
            if (Array.isArray(data?.pages)) {
              return data.pages.flatMap((page: any) =>
                page.items.map((item: any) => item.track.uri)
              );
            } else if (Array.isArray(data?.items)) {
              return data.items.map((item: any) => item.track.uri);
            }
          }
          return [];
        }
      );

      if (existingUris.includes(trackUri)) {
        const error = new Error("이미 있는 트랙이에요");
        (error as any).code = "ALREADY_EXISTS";
        throw error;
      }
      return addTrackToPlaylist({ playlist_id, trackUri });
    },

    onSuccess: () => {
      toast.success("플레이리스트에 추가했어요!", {
        position: "bottom-right",
      });

      queryClient.invalidateQueries({
        queryKey: ["playlist-detail", playlist_id],
      });
      queryClient.invalidateQueries({
        queryKey: [
          "playlist-items",
          {
            playlist_id: playlist_id,
            limit: PAGE_LIMIT,
            offset: 0,
          },
        ],
      });
      queryClient.invalidateQueries({
        queryKey: ["current-user-playlists"],
      });
    },
    onError: (error: any) => {
      if (error.code === "ALREADY_EXISTS") {
        toast("이미 플레이리스트에 있는 트랙이에요!", {
          icon: "⚠️",
          position: "bottom-right",
        });
      } else {
        toast.error("추가에 실패했어요. 다시 시도해주세요.", {
          position: "bottom-right",
        });
      }
    },
  });
};

export default useAddTrackToPlaylist;
