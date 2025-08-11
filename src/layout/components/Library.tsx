import { useInView } from "react-intersection-observer";
import ErrorMessage from "../../common/components/ErrorMessage";
import LoadingSpinner from "../../common/components/LoadingSpinner";
import useGetCurrentUserPlaylists from "../../hooks/useGetCurrentUserPlaylists";
import useGetCurrentUserProfile from "../../hooks/useGetCurrentUserProfile";
import EmptyPlaylist from "./EmptyPlaylist";
import MyPlaylists from "./MyPlaylists";
import { useEffect } from "react";
import { Typography } from "@mui/material";

const Library = () => {
  const { ref, inView } = useInView();
  const {
    data,
    isLoading,
    error,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = useGetCurrentUserPlaylists({
    limit: 20,
    offset: 0,
  });
  const { data: user } = useGetCurrentUserProfile();

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView]);

  if (!user) return <EmptyPlaylist />;

  if (isLoading) {
    return <LoadingSpinner />;
  }
  if (error) {
    return <ErrorMessage errorMessage={error.message} />;
  }
  if (!data || data.pages[0].total === 0) {
    return <EmptyPlaylist />;
  }

  return (
    <div>
      {data?.pages.map((page, index) => (
        <MyPlaylists playlists={page.items} key={index} />
      ))}
      <div
        ref={ref}
        style={{
          height: "40px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {isFetchingNextPage ? (
          <LoadingSpinner />
        ) : !hasNextPage ? (
          <Typography variant="body2" color="text.secondary">
            마지막 리스트 입니다 🎵
          </Typography>
        ) : null}
      </div>
    </div>
  );
};

export default Library;
