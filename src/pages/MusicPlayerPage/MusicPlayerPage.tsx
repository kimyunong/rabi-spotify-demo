import { useNavigate, useParams } from "react-router-dom";
import { useMemo } from "react";
import MusicPlayer from "./components/MusicPlayer";
import useGetTrackDetail from "../../hooks/useGetTrackDetail";
import useGetAlbumsDetail from "../../hooks/useGetAlbumsDetail";
import LoadingSpinner from "../../common/components/LoadingSpinner";
import ErrorMessage from "../../common/components/ErrorMessage";
import useGetArtistDetail from "../../hooks/useGetArtistDetail";

const MusicPlayerPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    data: trackData,
    isLoading: isLoadingTrack,
    error: errorTrack,
  } = useGetTrackDetail(id!);

  const {
    data: albumData,
    isLoading: isLoadingAlbum,
    error: errorAlbum,
  } = useGetAlbumsDetail(id!);

  const {
    data: artistData,
    isLoading: isLoadingArtist,
    error: errorArtist,
  } = useGetArtistDetail(id!);

  const type: "track" | "album" | "artist" | null = useMemo(() => {
    if (trackData) return "track";
    if (albumData) return "album";
    if (artistData) return "artist";
    return null;
  }, [trackData, albumData, artistData]);

  if (isLoadingTrack && isLoadingAlbum && isLoadingArtist) {
    return <LoadingSpinner />;
  }

  if (errorTrack && errorAlbum && errorArtist) {
    return (
      <ErrorMessage errorMessage="유효한 트랙, 앨범, 아티스트 ID가 아닙니다." />
    );
  }

  if (!type) {
    return <LoadingSpinner />;
  }

  const playerProps =
    type === "track"
      ? {
          trackName: trackData?.name ?? "Unknown Track",
          artistName: trackData?.artists?.[0]?.name ?? "Unknown Artist",
          albumImage: trackData?.album?.images?.[0]?.url ?? "",
        }
      : type === "album"
      ? {
          trackName: albumData?.tracks?.items?.[0]?.name ?? "Unknown Track",
          artistName: albumData?.artists?.[0]?.name ?? "Unknown Artist",
          albumImage: albumData?.images?.[0]?.url ?? "",
        }
      : {
          trackName: artistData?.name ?? "Unknown Artist",
          artistName: "Artist",
          albumImage: artistData?.images?.[0]?.url ?? "",
        };

  return <MusicPlayer {...playerProps} onClose={() => navigate(-1)} />;
};

export default MusicPlayerPage;
