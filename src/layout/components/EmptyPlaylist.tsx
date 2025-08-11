import { Button, styled, Typography } from "@mui/material";
import { getSpotifyAuthUrl } from "../../utils/auth";

const PlaylistBox = styled("div")({
  textAlign: "center",
  backgroundColor: "#202020",
  borderRadius: "8px",
  display: "flex",
  flexDirection: "column",
  padding: "20px",
  marginTop: "8px",
  alignItems: "center",
});

const CreateButton = styled(Button)({
  width: "70%",
  marginTop: "20px",
  fontWeight: "700",
});

const EmptyPlaylist = () => {
  const Login = () => {
    getSpotifyAuthUrl();
  };

  return (
    <div>
      <PlaylistBox>
        <Typography variant="h2" fontWeight={700}>
          Create your first playlist
        </Typography>
        it's easy, we'll help you
        <CreateButton variant="contained" color="secondary" onClick={Login}>
          Create playlist
        </CreateButton>
      </PlaylistBox>
    </div>
  );
};

export default EmptyPlaylist;
