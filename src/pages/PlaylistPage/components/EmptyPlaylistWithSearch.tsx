import {
  Box,
  Button,
  InputAdornment,
  TextField,
  Typography,
  styled,
} from "@mui/material";
import { useEffect, useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import useSearchItemsByKeyword from "../../../hooks/useSearchItemsByKeyword";
import { SEARCH_TYPE } from "../../../models/search";
import SearchResultList from "./SearchResultList";
import LoadingSpinner from "../../../common/components/LoadingSpinner";
import { useInView } from "react-intersection-observer";

const StyledSearchInput = styled(TextField)({
  width: "100%",
  maxWidth: 450,
  margin: "20px 0",
  "& .MuiInputBase-root": {
    backgroundColor: "#282828",
    color: "#fff",
    borderRadius: "8px",
    paddingLeft: 10,
  },
  "& input": {
    padding: "12px 12px",
    fontSize: "18px",
  },
  "& .MuiOutlinedInput-notchedOutline": {
    border: "none",
  },
  "& .MuiInputAdornment-root svg": {
    color: "#b3b3b3",
  },
});

const EmptyPlaylistWithSearch = () => {
  const [keyword, setKeyword] = useState<string>("");
  const { ref, inView } = useInView();
  const { data, isLoading, hasNextPage, isFetchingNextPage, fetchNextPage } =
    useSearchItemsByKeyword({
      q: keyword,
      type: [SEARCH_TYPE.Track],
    });

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView]);

  console.log("search", data);

  const handleSearchKeyword = (event: React.ChangeEvent<HTMLInputElement>) => {
    setKeyword(event.target.value);
  };

  const totalTrackCount: number =
    data?.pages.reduce(
      (acc, page) => acc + (page.tracks?.items.length || 0),
      0
    ) || 0;

  return (
    <Box>
      <Typography variant="h1" marginTop="30px" marginLeft="5px">
        Let's find something for your playlist 🎧
      </Typography>
      <StyledSearchInput
        value={keyword}
        onChange={handleSearchKeyword}
        placeholder="Search tracks"
        InputProps={{
          autoComplete: "off",
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
      />
      {keyword === "" ? null : (
        <>
          {data?.pages.map((item, index) =>
            item.tracks?.items ? (
              <SearchResultList key={index} list={item.tracks?.items} />
            ) : null
          )}

          {!isLoading && totalTrackCount === 0 && (
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Typography
                variant="h1"
                color="rgba(77, 77, 77, 1)"
                marginTop="50px"
              >
                “{keyword}” 에 해당하는 트랙이 없습니다.
              </Typography>
            </div>
          )}
          {totalTrackCount > 0 && (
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
                <Button
                  variant="outlined"
                  disabled
                  sx={{ borderRadius: "8px" }}
                >
                  더 이상 항목이 없습니다
                </Button>
              ) : null}
            </div>
          )}
        </>
      )}
    </Box>
  );
};

export default EmptyPlaylistWithSearch;
