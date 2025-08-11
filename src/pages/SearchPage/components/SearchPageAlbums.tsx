import { Box, Grid, Typography } from "@mui/material";
import Card from "../../../common/components/Card";
import ErrorMessage from "../../../common/components/ErrorMessage";
import { useNavigate } from "react-router-dom";
import { useNavigateWithAuth } from "../../../utils/navigateWithAuth";

interface SearchResultPageProps {
  pages: any[];
}

const SearchPageAlbums = ({ pages }: SearchResultPageProps) => {
  const navigate = useNavigate();
  const navigateWithAuth = useNavigateWithAuth();
  const albumItems = pages?.flatMap((page) => page.albums?.items || []);
  const totalArtistCount = albumItems.length;

  if (totalArtistCount === 0) return <ErrorMessage errorMessage={undefined} />;

  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h4" fontWeight={600} mb={2}>
        Albums
      </Typography>
      <Grid container spacing={2}>
        {albumItems.map((album) => {
          const releaseYear = album.release_date?.slice(0, 4);
          const artist = album.artists?.[0]?.name ?? "Unknown";
          return (
            <Grid size={{ xs: 6, sm: 4, md: 2 }} key={album.id}>
              <Card
                image={album.images?.[0]?.url}
                name={album.name}
                artistName={`${releaseYear} \u2022 ${artist}`}
                variant="default"
                onClick={() =>
                  navigateWithAuth(navigate, `/player/${album.id}`)
                }
              />
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

export default SearchPageAlbums;
