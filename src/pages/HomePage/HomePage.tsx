import { Box } from "@mui/material";
import NewReleases from "./components/NewReleases";
import LoadingSpinner from "../../common/components/LoadingSpinner";
import ErrorMessage from "../../common/components/ErrorMessage";
import useHomePageSearchItems from "../../hooks/useHomePageSearchItems";
import PopularArtist from "./components/PopularArtist";
import PopularAlbums from "./components/PopularAlbums";
import TrackCarousel from "./components/TrackCarousel";

const HomePage = () => {
  const { data, isLoading, error } = useHomePageSearchItems();

  const pages = data?.pages ?? [];

  console.log("data:", pages);

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "1680px",
        mx: "auto",
        px: { xs: 2, sm: 3, md: 4 },
        py: 4,
        display: "flex",
        flexDirection: "column",
        gap: 5,
        overflowY: "auto",
        scrollbarWidth: "none",
        msOverflowStyle: "none",
        "&::-webkit-scrollbar": {
          display: "none",
        },
      }}
    >
      {isLoading ? (
        <LoadingSpinner />
      ) : error ? (
        <ErrorMessage errorMessage={"Error loading results"} />
      ) : (
        <>
          <NewReleases />
          <TrackCarousel pages={pages} />
          <PopularArtist pages={pages} />
          <PopularAlbums pages={pages} />
        </>
      )}
    </Box>
  );
};

export default HomePage;
