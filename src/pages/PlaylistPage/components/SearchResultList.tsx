import {
  Avatar,
  Box,
  Button,
  Tooltip,
  Typography,
  styled,
} from "@mui/material";
import { Track } from "../../../models/track";
import { useParams } from "react-router-dom";
import useAddTrackToPlaylist from "../../../hooks/useAddTrackToPlaylist";

const TrackItemBox = styled(Box)({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "12px 16px",
  borderRadius: "10px",
  transition: "background-color 0.2s ease",
  "&:hover": {
    backgroundColor: "rgba(255,255,255,0.08)",
    cursor: "pointer",
  },
});

const TrackInfoBox = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: "16px",
  flex: 1,
});

const TextInfo = styled(Box)({
  display: "flex",
  flexDirection: "column",
});

interface SearchResultListProps {
  list: Track[];
}

const SearchResultList = ({ list }: SearchResultListProps) => {
  const { id: playlist_id } = useParams<{ id: string }>();
  const {
    mutate: addTrack,
    isPending,
    error,
  } = useAddTrackToPlaylist({ playlist_id: playlist_id! });
  const handleItemClick = (trackUri: string) => {
    if (!playlist_id) return;
    addTrack(trackUri);
  };

  return (
    <Box>
      {list.map((track, index) => (
        <TrackItemBox key={index}>
          <TrackInfoBox>
            <Avatar
              src={track.album?.images[0]?.url}
              alt={track.name}
              sx={{ width: 46, height: 46, borderRadius: "8px" }}
            />
            <TextInfo>
              <Typography variant="subtitle1" fontWeight={550} fontSize="14px">
                {track.name}
              </Typography>
              <Typography
                variant="body2"
                color="gray"
                fontWeight={500}
                fontSize="13px"
              >
                {track.album?.artists[0]?.name}
              </Typography>
            </TextInfo>
          </TrackInfoBox>
          <Typography
            variant="body2"
            color="gray"
            fontWeight={600}
            sx={{ flex: 1 }}
          >
            {track.album?.name}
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
                  backgroundColor: "rgba(29, 29, 29, 1)",
                  fontWeight: 600,
                },
              },
            }}
          >
            <Button
              size="small"
              onClick={() => handleItemClick(track.uri ?? "")}
              disabled={isPending}
              sx={{
                color: "rgba(0, 172, 86, 1)",
                fontSize: "15px",
                fontWeight: 700,
              }}
            >
              {isPending ? "..." : "+"}
            </Button>
          </Tooltip>
        </TrackItemBox>
      ))}
    </Box>
  );
};

export default SearchResultList;
