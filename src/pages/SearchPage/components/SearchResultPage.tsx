import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Grid,
  IconButton,
  ListItemIcon,
  Menu,
  MenuItem,
  Tooltip,
  Typography,
} from "@mui/material";
import { styled } from "@mui/system";
import theme from "../../../theme";
import SkipPreviousIcon from "@mui/icons-material/SkipPrevious";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import SkipNextIcon from "@mui/icons-material/SkipNext";
import dayjs from "dayjs";
import React, { useState } from "react";
import useGetCurrentUserPlaylists from "../../../hooks/useGetCurrentUserPlaylists";
import useGetCurrentUserProfile from "../../../hooks/useGetCurrentUserProfile";
import useAddTrackToPlaylist from "../../../hooks/useAddTrackToPlaylist";

const ListBox = styled(Box)({
  height: 60,
  display: "flex",
  justifyContent: "space-between",
  gap: 1,
  alignItems: "center",
  transition: "all 0.3s ease",
  "&:hover": {
    backgroundColor: "rgba(37, 37, 37, 1)",
  },
  "&:hover .add-btn": {
    opacity: 1,
  },
});

const ListButton = styled(Button)({
  minWidth: "20px",
  width: "20px",
  height: "20px",
  padding: 0,
  borderRadius: "50%",
  backgroundColor: "transparent",
  border: "2px solid transparent",
  transition: "all 0.5s ease",
  color: "white",
  "&:hover": {
    border: "2px solid rgba(105, 105, 105, 1)",
  },
});

interface SearchResultPageProps {
  keyword: string;
  pages: any[];
}

const SearchResultPage = ({ keyword, pages }: SearchResultPageProps) => {
  const [selectedTrackUri, setSelectedTrackUri] = useState<string | null>(null);
  const [selectedPlaylistId, setSelectedPlaylistId] = useState<string | null>(
    null
  );

  const { mutate: addTrackMutate } = useAddTrackToPlaylist({
    playlist_id: selectedPlaylistId ?? "",
  });

  const handleAddTrack = (playlistId: string) => {
    if (!selectedTrackUri) return;
    setSelectedPlaylistId(playlistId);
    addTrackMutate(selectedTrackUri);
    handleClose();
  };

  const trackItems = pages?.flatMap((page) => page.tracks?.items || []);
  const topTrack = trackItems?.[0];

  const artistName = topTrack?.artists?.[0]?.name;
  const albumTitle = topTrack?.album?.name;
  const albumImage = topTrack?.album?.images?.[0]?.url;

  const totalTrackCount: number = trackItems?.length || 0;

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClose = () => {
    setAnchorEl(null);
  };

  const { data: playlistsData, isLoading: isPlaylistsLoading } =
    useGetCurrentUserPlaylists({
      limit: 50,
      offset: 0,
    });

  const { data: user } = useGetCurrentUserProfile();

  console.log("playlist", playlistsData);

  if (totalTrackCount === 0) {
    return (
      <Box sx={{ mt: 5, textAlign: "center" }}>
        <Typography
          variant="h1"
          color="gray"
          sx={{
            fontSize: {
              xs: "1.1rem",
              sm: "1.8rem",
              md: "2rem",
            },
            mb: 1,
            fontWeight: 600,
          }}
        >
          “{keyword}” 에 해당하는 트랙이 없습니다.
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ mb: 4 }}>
      <Grid container spacing={3} alignItems="stretch">
        <Grid
          size={{ xs: 12, sm: 12, md: 5 }}
          sx={{ display: "flex", flexDirection: "column", height: "100%" }}
        >
          <Typography variant="h4" fontWeight={600} mb={2}>
            Top result
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              position: "relative",
              alignItems: "center",
            }}
          >
            <Box
              sx={{
                backgroundImage: `url(${albumImage})`,
                backgroundSize: "cover",
                borderRadius: 2,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                paddingTop: 6,
                paddingBottom: 6,
              }}
            >
              <Card
                sx={{
                  display: "flex",
                  width: "80%",
                  flexDirection: "column",
                  borderRadius: 2,
                  backgroundColor: "rgba(134, 134, 134, 0.5)",
                  backdropFilter: "blur(1px)",
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <CardContent sx={{ width: "65%", textAlign: "center" }}>
                    <Typography component="div" variant="h5" fontWeight={600}>
                      {albumTitle}
                    </Typography>
                    <Typography
                      component="div"
                      sx={{ color: "rgba(235, 235, 235, 1)", mt: "5px" }}
                      fontWeight={500}
                    >
                      Artist {artistName}
                    </Typography>
                  </CardContent>

                  <CardMedia
                    component="img"
                    sx={{ width: "35%", borderRadius: 2 }}
                    src={albumImage}
                    alt="Live from space album cover"
                  />
                </Box>

                <Box
                  sx={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-around",
                    pl: 3,
                    pr: 3,
                  }}
                >
                  <IconButton aria-label="previous">
                    {theme.direction === "rtl" ? (
                      <SkipNextIcon />
                    ) : (
                      <SkipPreviousIcon />
                    )}
                  </IconButton>
                  <IconButton aria-label="play/pause">
                    <PlayArrowIcon sx={{ height: 38, width: 38 }} />
                  </IconButton>
                  <IconButton aria-label="next">
                    {theme.direction === "rtl" ? (
                      <SkipPreviousIcon />
                    ) : (
                      <SkipNextIcon />
                    )}
                  </IconButton>
                </Box>
              </Card>
            </Box>
          </Box>
        </Grid>

        <Grid
          size={{ xs: 12, sm: 12, md: 7 }}
          sx={{ display: "flex", flexDirection: "column", height: "100%" }}
        >
          <Typography variant="h4" fontWeight={600} mb={2}>
            Songs
          </Typography>

          {trackItems.slice(0, 5).map((item) => {
            return (
              <Box
                key={item.id}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 1,
                  borderRadius: 2,
                }}
              >
                <ListBox sx={{ borderRadius: 2, mb: 1 }}>
                  <Box sx={{ width: "65%" }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                      }}
                    >
                      <Avatar sx={{ ml: 2, width: 54, height: 54 }}>
                        <CardMedia
                          component="img"
                          src={item.album?.images[0].url}
                          alt={item.name}
                        />
                      </Avatar>
                      <Box>
                        <Typography variant="h2" fontWeight={600}>
                          {item.name}
                        </Typography>
                        <Typography
                          variant="body2"
                          fontWeight={600}
                          color="gray"
                        >
                          {item.artists?.[0]?.name}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                  <Box
                    className="add-btn"
                    sx={{
                      width: "10%",
                      textAlign: "center",
                      opacity: 0,
                    }}
                  >
                    <Tooltip
                      title="Add playlists"
                      placement="top"
                      slotProps={{
                        tooltip: {
                          sx: {
                            fontSize: "14px",
                            padding: "8px 13px",
                            color: "rgba(180, 180, 180, 1)",
                            backgroundColor: "rgba(29, 29, 29, 1)",
                            fontWeight: 600,
                          },
                        },
                      }}
                    >
                      <ListButton
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedTrackUri(item.uri);
                          setAnchorEl(e.currentTarget);
                        }}
                      >
                        <img
                          src="/icons/plus.svg"
                          alt="add"
                          width={18}
                          height={18}
                        />
                      </ListButton>
                    </Tooltip>
                    <Menu
                      anchorEl={anchorEl}
                      id="account-menu"
                      open={open}
                      onClose={handleClose}
                      onClick={handleClose}
                      slotProps={{
                        paper: {
                          elevation: 0,
                          sx: {
                            width: 250,
                            filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
                            mt: 1.5,
                            p: 0,
                            overflow: "hidden",
                          },
                        },
                      }}
                      transformOrigin={{ horizontal: "right", vertical: "top" }}
                      anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
                    >
                      <Box
                        sx={{
                          position: "sticky",
                          top: 0,
                          bgcolor: "background.paper",
                          zIndex: 1,
                          px: 2,
                          py: 1.5,
                        }}
                      >
                        <Typography fontWeight={600}>
                          {!user ? "Log in to continue." : "Save to Playlist"}
                        </Typography>
                      </Box>

                      <Box
                        sx={{
                          maxHeight: {
                            xs: 200,
                            sm: 250,
                            md: 300,
                          },
                          overflowY: "auto",
                          "&::-webkit-scrollbar": {
                            width: "6px",
                            backgroundColor: "transparent",
                          },
                          "&::-webkit-scrollbar-thumb": {
                            backgroundColor: "rgba(180,180,180,0.4)",
                            borderRadius: "4px",
                          },
                          "&::-webkit-scrollbar-track": {
                            backgroundColor: "transparent",
                          },
                          "&::-webkit-scrollbar-button": {
                            display: "none !important",
                            width: 0,
                            height: 0,
                          },
                          scrollbarWidth: "thin",
                          scrollbarColor: "rgba(71, 197, 46, 0.4) transparent",
                        }}
                      >
                        {isPlaylistsLoading && (
                          <MenuItem disabled>
                            <Typography
                              variant="body2"
                              color="text.secondary"
                              fontWeight={600}
                            >
                              Oops! Something went wrong.
                            </Typography>
                          </MenuItem>
                        )}

                        {playlistsData?.pages
                          .flatMap((page) => page.items)
                          ?.map((playlist) => (
                            <MenuItem
                              key={playlist.id}
                              sx={{ padding: "10px", gap: 1 }}
                              onClick={() => handleAddTrack(playlist.id!)}
                            >
                              <ListItemIcon>
                                <Avatar
                                  src={playlist.images?.[0]?.url}
                                  alt={playlist.name}
                                  sx={{
                                    width: 33,
                                    height: 33,
                                    borderRadius: 2,
                                  }}
                                />
                              </ListItemIcon>
                              <Typography
                                variant="body2"
                                color="text.secondary"
                                fontWeight={600}
                              >
                                {playlist.name}
                              </Typography>
                            </MenuItem>
                          ))}
                      </Box>
                    </Menu>
                  </Box>

                  <Box sx={{ width: "20%", textAlign: "center" }}>
                    {dayjs(item.duration_ms).format("mm:ss")}
                  </Box>
                </ListBox>
              </Box>
            );
          })}
        </Grid>
      </Grid>
    </Box>
  );
};

export default SearchResultPage;
