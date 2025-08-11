import AddIcon from "@mui/icons-material/Add";
import TurnedInIcon from "@mui/icons-material/TurnedIn";
import { Box, Button, styled, Tooltip, Typography } from "@mui/material";
import useCreatePlaylist from "../../hooks/useCreatePlaylist";
import useGetCurrentUserProfile from "../../hooks/useGetCurrentUserProfile";

const LibraryTitle = styled("ul")({
  listStyle: "none",
  paddingLeft: "10px",
  paddingTop: 10,
  paddingBottom: 10,
  margin: 0,
  display: "flex",
  alignItems: "center",
  gap: "10px",
});

const LibraryHead = () => {
  const { mutate: createPlaylist } = useCreatePlaylist();
  const { data: user } = useGetCurrentUserProfile();

  const handleCreatePlaylist = () => {
    if (user) {
      createPlaylist({ name: "Random_Playlist" });
    }
  };

  return (
    <div>
      <LibraryTitle>
        <TurnedInIcon />
        <Typography variant="h2" fontWeight={700}>
          Your Library
        </Typography>
        <Tooltip
          title="Add"
          placement="right"
          slotProps={{
            tooltip: {
              sx: {
                fontSize: "14px",
                padding: "8px 13px",
                color: "rgba(180, 180, 180, 1)",
                backgroundColor: "rgba(37, 37, 37, 1)",
                fontWeight: 600,
              },
            },
          }}
        >
          <Box sx={{ width: "40%", paddingLeft: "50px" }}>
            <Button sx={{}} onClick={handleCreatePlaylist}>
              <AddIcon />
            </Button>
          </Box>
        </Tooltip>
      </LibraryTitle>
    </div>
  );
};

export default LibraryHead;
