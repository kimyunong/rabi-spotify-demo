import { Navigate, useParams } from "react-router-dom";
import useGetPlaylist from "../../hooks/useGetPlaylist";
import DetailPageHeader from "./components/DetailPageHeader";
import LoadingSpinner from "../../common/components/LoadingSpinner";
import ErrorMessage from "../../common/components/ErrorMessage";
import useGetPlaylistItems from "../../hooks/useGetPlaylistItems";
import { PAGE_LIMIT } from "../../configs/commonConfig";
import { Box, Typography } from "@mui/material";
import LoginButton from "../../common/components/LoginButton";

const PlaylistDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  if (id === undefined) {
    return <Navigate to="/" />;
  }

  const {
    data: playlist,
    isLoading: isPlaylistLoading,
    error: playlistError,
  } = useGetPlaylist({ playlist_id: id });

  const {
    data: playlistItems,
    error: playlistItemsError,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useGetPlaylistItems({
    playlist_id: id,
    limit: PAGE_LIMIT,
    offset: 0,
  });

  const isLoading = isPlaylistLoading; // 추가작업 고려
  const error = playlistError || playlistItemsError;

  if (isLoading) return <LoadingSpinner />;

  if (error) {
    const isUnauthorized =
      (error as any)?.response?.status === 401 ||
      (error as any)?.response?.data?.error?.status === 401;

    if (isUnauthorized) {
      return (
        <Box
          display="flex"
          flexDirection="column"
          alignItems="center"
          justifyContent="center"
          height="100%"
        >
          <Typography variant="h5" fontWeight={600} mb={2}>
            다시 로그인해주세요
          </Typography>
          <LoginButton />
        </Box>
      );
    }
    return (
      <ErrorMessage errorMessage="플레이리스트 정보를 불러오지 못했습니다" />
    );
  }

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        flex: 1,
        minHeight: 0,
      }}
    >
      {playlist && playlistItems && (
        <DetailPageHeader
          playlist={playlist}
          playlistItems={playlistItems}
          fetchNextPage={fetchNextPage}
          hasNextPage={hasNextPage}
          isFetchingNextPage={isFetchingNextPage}
        />
      )}
    </Box>
  );
};

export default PlaylistDetailPage;
