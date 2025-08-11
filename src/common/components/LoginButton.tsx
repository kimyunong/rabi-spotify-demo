import { Button } from "@mui/material";
import { getSpotifyAuthUrl } from "../../utils/auth";

const LoginButton = () => {
  const login = () => {
    getSpotifyAuthUrl();
  };

  return (
    <Button
      variant="contained"
      color="secondary"
      size="large"
      onClick={login}
      sx={{
        fontWeight: 700,
        fontSize: {
          xs: "0.75rem",
          sm: "0.875rem",
          md: "1rem",
        },
        px: {
          xs: 2,
          sm: 3,
          md: 4,
        },
        py: {
          xs: 1,
          sm: 1.5,
        },
        minWidth: {
          xs: "80px",
          sm: "100px",
        },
      }}
    >
      Log in
    </Button>
  );
};

export default LoginButton;
