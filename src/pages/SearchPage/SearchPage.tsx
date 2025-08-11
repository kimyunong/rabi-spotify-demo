import { Box } from "@mui/material";
import SearchResultPage from "./components/SearchResultPage";
import SearchPageArtists from "./components/SearchPageArtists";
import SearchPageAlbums from "./components/SearchPageAlbums";
import { useParams } from "react-router-dom";
import SearchPageCard from "./components/SearchPageCard";
import useSearchItemsByKeyword from "../../hooks/useSearchItemsByKeyword";
import { SEARCH_TYPE } from "../../models/search";
import LoadingSpinner from "../../common/components/LoadingSpinner";
import ErrorMessage from "../../common/components/ErrorMessage";

function SearchPage() {
  const { keyword } = useParams<{ keyword?: string }>();
  const searchKeyword = keyword ?? "";

  const { data, isLoading, error } = useSearchItemsByKeyword({
    q: searchKeyword,
    type: [SEARCH_TYPE.Track, SEARCH_TYPE.Album, SEARCH_TYPE.Artist],
  });

  const pages = data?.pages ?? [];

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
        overflow: "auto",
        scrollbarWidth: "none",
        msOverflowStyle: "none",
        "&::-webkit-scrollbar": {
          display: "none",
        },
      }}
    >
      {!searchKeyword ? (
        <SearchPageCard />
      ) : isLoading ? (
        <LoadingSpinner />
      ) : error ? (
        <ErrorMessage errorMessage={"Error loading search results"} />
      ) : (
        <>
          <SearchResultPage keyword={searchKeyword} pages={pages} />
          <SearchPageArtists pages={pages} />
          <SearchPageAlbums pages={pages} />
        </>
      )}
    </Box>
  );
}

export default SearchPage;
