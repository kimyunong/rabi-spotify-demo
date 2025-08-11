import { Box, Grid, Typography } from "@mui/material";
import Card from "../../../common/components/Card";
import { useNavigate } from "react-router-dom";
import { useNavigateWithAuth } from "../../../utils/navigateWithAuth";

interface SearchResultPageProps {
  pages: any[];
}

const PopularAlbums = ({ pages }: SearchResultPageProps) => {
  const navigate = useNavigate();
  const navigateWithAuth = useNavigateWithAuth();
  const artistItems = pages?.flatMap((page) => page.albums?.items || []);

  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h4" fontWeight={600} mb={2}>
        Popular Albums
      </Typography>
      {pages ? (
        <Grid container spacing={2}>
          {artistItems.map((album) => (
            <Grid size={{ xs: 6, sm: 4, md: 2 }} key={album.id}>
              <Card
                image={album.images[0].url}
                name={album.name}
                artistName={album.artists?.[0].name}
                variant="default"
                onClick={() =>
                  navigateWithAuth(navigate, `/player/${album.id}`)
                }
              />
            </Grid>
          ))}
        </Grid>
      ) : (
        <Typography variant="h2" fontWeight={600}>
          No data
        </Typography>
      )}
    </Box>
  );
};

export default PopularAlbums;
