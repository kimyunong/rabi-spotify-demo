import { Box, Grid, Typography } from "@mui/material";
import Card from "../../../common/components/Card";
import ErrorMessage from "../../../common/components/ErrorMessage";
import { useNavigate } from "react-router-dom";
import { useNavigateWithAuth } from "../../../utils/navigateWithAuth";

interface SearchResultPageProps {
  pages: any[];
}

const SearchPageArtists = ({ pages }: SearchResultPageProps) => {
  const navigate = useNavigate();
  const navigateWithAuth = useNavigateWithAuth();
  const artistItems = pages?.flatMap((page) => page.artists?.items || []);

  const totalArtistCount = artistItems.length;

  if (totalArtistCount === 0) return <ErrorMessage errorMessage={undefined} />;

  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h4" fontWeight={600} mb={2}>
        Artists
      </Typography>
      <Grid container spacing={2}>
        {artistItems.map((artist) => (
          <Grid size={{ xs: 6, sm: 4, md: 2 }} key={artist.id}>
            <Card
              image={artist.images?.[0]?.url}
              name={artist.name}
              artistName={"Artist"}
              variant="artist"
              onClick={() => navigateWithAuth(navigate, `/player/${artist.id}`)}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default SearchPageArtists;
