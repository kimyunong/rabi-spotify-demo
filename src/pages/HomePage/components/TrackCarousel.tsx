import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";
import { Box, Typography, Avatar } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useNavigateWithAuth } from "../../../utils/navigateWithAuth";

const chunkArray = <T,>(array: T[], size: number): T[][] => {
  const chunked: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    chunked.push(array.slice(i, i + size));
  }
  return chunked;
};

interface SearchResultPageProps {
  pages: any[];
}

const TrackCarousel = ({ pages }: SearchResultPageProps) => {
  const navigate = useNavigate();
  const navigateWithAuth = useNavigateWithAuth();

  const trackItems = pages?.flatMap((page) =>
    (page.tracks?.items || []).map((track: any) => ({
      id: track.id,
      name: track.name,
      artist:
        (track.artists as { name: string }[])
          ?.map((artist) => artist.name)
          .join(", ") ?? "Unknown",
      image: track.album?.images?.[0]?.url ?? "",
    }))
  );

  const [sliderRef] = useKeenSlider<HTMLDivElement>({
    loop: false,
    mode: "snap",
    slides: {
      perView: "auto",
      spacing: 16,
    },
  });

  const groupedTracks = chunkArray(trackItems, 4);

  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h4" fontWeight={600} mb={2}>
        Top Tracks
      </Typography>

      <Box ref={sliderRef} className="keen-slider">
        {groupedTracks.map((group, idx) => (
          <Box
            key={idx}
            className="keen-slider__slide"
            sx={{
              minWidth: "30%",
              display: "flex",
              flexDirection: "column",
              gap: 1,
              px: 1,
              py: 1,
              alignItems: "center",
            }}
          >
            {group.map((track) => (
              <Box
                key={track.id}
                onClick={() =>
                  navigateWithAuth(navigate, `/player/${track.id}`)
                }
                sx={{
                  borderRadius: 2,
                  p: 2,
                  width: "100%",
                  color: "#fff",
                  flexShrink: 0,
                  display: "flex",
                  gap: 2,
                  alignItems: "center",
                  transition: "all 0.3s ease",
                  cursor: "pointer",
                  overflow: "hidden",
                  "&:hover": {
                    backgroundColor: "rgba(68, 65, 66, 0.48)",
                    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.3)",
                    borderRadius: "10px",
                  },
                }}
              >
                <Box>
                  <Avatar
                    src={track.image}
                    sx={{ width: 50, height: 50 }}
                    variant="rounded"
                  />
                </Box>
                <Box>
                  <Typography
                    variant="body1"
                    fontWeight={600}
                    noWrap
                    sx={{
                      display: {
                        xs: "none",
                        sm: "block",
                      },
                    }}
                  >
                    {track.name}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="gray"
                    noWrap
                    sx={{
                      display: {
                        xs: "none",
                        sm: "block",
                      },
                    }}
                  >
                    {track.artist}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        ))}
      </Box>
    </Box>
  );
};
export default TrackCarousel;
