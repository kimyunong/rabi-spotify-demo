import {
  Box,
  Button,
  Grid,
  styled,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import {
  GetPlaylistItemsResponse,
  SimplifiedPlaylist,
} from "../../../models/playlist";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import DefaultImage from "../../../common/components/DefaultImage";
import DesktopPlaylistItem from "./DesktopPlaylistItem";
import { PAGE_LIMIT } from "../../../configs/commonConfig";
import { useEffect, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";
import LoadingSpinner from "../../../common/components/LoadingSpinner";
import { FetchNextPageOptions, InfiniteData } from "@tanstack/react-query";
import EmptyPlaylistWithSearch from "./EmptyPlaylistWithSearch";
import { FastAverageColor } from "fast-average-color";

const ImgBox = styled("div")(({ theme }) => ({
  width: "20%",
  display: "flex",
  justifyContent: "center",
  marginTop: "60px",
  marginBottom: "60px",
  [theme.breakpoints.down("md")]: {
    width: "100%",
  },
}));

const TextBox = styled("div")(({ theme }) => ({
  width: "80%",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "flex-start",
  textAlign: "left",

  [theme.breakpoints.down("sm")]: {
    alignItems: "flex-start",
    textAlign: "left",
    width: "100%",
  },
}));

const PlaylistAvatar = styled("img")({
  width: "100%",
  borderRadius: "8px",
  objectFit: "cover",
});

const ResponsiveTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 800,
  fontSize: "65px",
  padding: 10,
  [theme.breakpoints.down("md")]: {
    fontSize: "28px",
  },
  [theme.breakpoints.down("sm")]: {
    fontSize: "18px",
  },
}));

const PlaylistBox = styled(Box)({
  display: "flex",
  flexDirection: "column",
  flex: 1,
  minHeight: 0,
});

const TableWrapper = styled(Box)(({ theme }) => ({
  flex: 1,
  overflowY: "auto",
  "&::-webkit-scrollbar": { display: "none" },
  scrollbarWidth: "none",
  "-ms-overflow-style": "none",

  [theme.breakpoints.down("md")]: {
    overflowX: "auto",
  },
}));

const StyledTableHeadCell = styled(TableCell)({
  fontWeight: "bold",
  fontSize: "15px",
  color: "rgb(95, 93, 93)",
  borderBottom: "1px solid rgb(51, 51, 51)",
});

interface Props {
  playlist: SimplifiedPlaylist;
  playlistItems: InfiniteData<GetPlaylistItemsResponse>;
  fetchNextPage: (options?: FetchNextPageOptions) => Promise<any>;
  hasNextPage: boolean;
  isFetchingNextPage: boolean;
}

const DetailPageHeader = ({
  playlist,
  playlistItems,
  fetchNextPage,
  hasNextPage,
  isFetchingNextPage,
}: Props) => {
  const [bgColor, setBgColor] = useState("#121212");
  const imgRef = useRef<HTMLImageElement | null>(null);
  const { ref, inView } = useInView();

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView]);

  useEffect(() => {
    const fac = new FastAverageColor();
    const img = imgRef.current;
    if (!img) return;
    const getColor = () => {
      fac
        .getColorAsync(img)
        .then((color) => setBgColor(color.hex))
        .catch((e) => console.error("색상 추출 실패", e));
    };
    img.crossOrigin = "anonymous";
    if (img.complete) {
      getColor();
    } else {
      img.onload = getColor;
    }
  }, [playlist.images?.[0]?.url]);

  return (
    <PlaylistBox>
      <TableWrapper>
        <Grid
          style={{
            padding: 10,
            borderRadius: 8,
            background: `linear-gradient(to bottom, ${bgColor}, ${bgColor}cc,${bgColor}66, rgba(17, 17, 17, 1))`,
            boxShadow: `0 40px 30px  ${bgColor}, rgba(0,0,0,0.4)`,
            transition: "background 0.5s ease",
          }}
          container
          spacing={0}
          direction={{ xs: "column", sm: "column", md: "row" }}
        >
          <ImgBox>
            {playlist.images ? (
              <DefaultImage>
                {" "}
                <PlaylistAvatar
                  ref={imgRef}
                  src={playlist.images?.[0]?.url ?? "no"}
                />
              </DefaultImage>
            ) : (
              <DefaultImage>
                <MusicNoteIcon fontSize="large" />
              </DefaultImage>
            )}
          </ImgBox>

          <TextBox>
            <ResponsiveTitle>{playlist.name}</ResponsiveTitle>
            <Typography
              style={{ padding: 10 }}
              fontSize={"15px"}
              fontWeight={600}
            >
              {playlist.owner?.display_name} •{" "}
              <a style={{ color: "rgba(170, 170, 170, 1)" }}>
                {playlist.tracks?.total} songs
              </a>{" "}
            </Typography>
          </TextBox>
        </Grid>

        {playlist?.tracks?.total === 0 ? (
          <EmptyPlaylistWithSearch />
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <StyledTableHeadCell>#</StyledTableHeadCell>
                <StyledTableHeadCell>Title</StyledTableHeadCell>
                <StyledTableHeadCell>Album</StyledTableHeadCell>
                <StyledTableHeadCell>Date added</StyledTableHeadCell>
                <StyledTableHeadCell>Duration</StyledTableHeadCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {playlistItems?.pages.map((page, pageIndex) =>
                page.items.map((item, itemIndex) => {
                  return (
                    <DesktopPlaylistItem
                      item={item}
                      key={pageIndex * PAGE_LIMIT + itemIndex + 1}
                      index={pageIndex * PAGE_LIMIT + itemIndex + 1}
                    />
                  );
                })
              )}
            </TableBody>
            <TableRow ref={ref}>
              <TableCell
                colSpan={5}
                align="center"
                sx={{ borderBottom: "none", py: 2 }}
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
              </TableCell>
            </TableRow>
          </Table>
        )}
      </TableWrapper>
    </PlaylistBox>
  );
};

export default DetailPageHeader;
