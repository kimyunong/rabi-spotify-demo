import { Box, Grid, Typography } from "@mui/material";
import Card from "../../../common/components/Card";
import { useNavigate } from "react-router-dom";
import { useNavigateWithAuth } from "../../../utils/navigateWithAuth";

interface SearchResultPageProps {
  pages: any[];
}

const PopularArtist = ({ pages }: SearchResultPageProps) => {
  const navigate = useNavigate();
  const navigateWithAuth = useNavigateWithAuth();
  const artistItems = pages?.flatMap((page) => page.artists?.items || []);

  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h4" fontWeight={600} mb={2}>
        Popular Artist
      </Typography>
      {pages ? (
        <Grid container spacing={2}>
          {artistItems.slice(0, 6).map((item) => (
            <Grid size={{ xs: 6, sm: 4, md: 2 }} key={item.id}>
              <Card
                image={item.images[0].url}
                name={item.name}
                artistName={item.artists?.[0].name}
                variant="artist"
                onClick={() => navigateWithAuth(navigate, `/player/${item.id}`)}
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

export default PopularArtist;
