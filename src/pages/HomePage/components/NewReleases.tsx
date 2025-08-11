import { Box, Grid, Typography } from "@mui/material";
import Card from "../../../common/components/Card";
import ErrorMessage from "../../../common/components/ErrorMessage";
import LoadingSpinner from "../../../common/components/LoadingSpinner";
import useGetNewReleases from "../../../hooks/useGetNewReleases";
import { useNavigate } from "react-router-dom";
import { useNavigateWithAuth } from "../../../utils/navigateWithAuth";

const NewReleases = () => {
  const navigate = useNavigate();
  const navigateWithAuth = useNavigateWithAuth();
  const { data, error, isLoading } = useGetNewReleases();

  if (isLoading) {
    return <LoadingSpinner />;
  }
  if (error) {
    return <ErrorMessage errorMessage={error.message} />;
  }

  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h4" fontWeight={600} mb={2}>
        NewReleased Albums
      </Typography>
      {data && data.albums.items.length > 0 ? (
        <Grid container spacing={2}>
          {data.albums.items.map((album) => (
            <Grid size={{ xs: 6, sm: 4, md: 2 }} key={album.id}>
              <Card
                image={album.images[0].url}
                name={album.name}
                artistName={album.artists[0].name}
                variant="default"
                onClick={() =>
                  navigateWithAuth(navigate, `/player/${album.id}`)
                }
              />
            </Grid>
          ))}
        </Grid>
      ) : (
        <Typography variant="h2">No data</Typography>
      )}
    </Box>
  );
};

export default NewReleases;
