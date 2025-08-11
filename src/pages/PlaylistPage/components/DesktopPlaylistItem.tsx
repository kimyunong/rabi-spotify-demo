import { styled, TableCell, TableRow } from "@mui/material";
import { PlaylistTrack } from "../../../models/playlist";
import { Episode, Track } from "../../../models/track";
import dayjs from "dayjs";

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  transition: "transform 0.2s ease, background-color 0.2s ease",
  "&:hover": {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    cursor: "pointer",
  },
  "&:hover td:first-of-type": {
    borderTopLeftRadius: "8px",
    borderBottomLeftRadius: "8px",
  },
  "&:hover td:last-of-type": {
    borderTopRightRadius: "8px",
    borderBottomRightRadius: "8px",
  },
}));

const StyledTableCell = styled(TableCell)({
  color: "#ddd",
  fontSize: "14px",
  borderBottom: "none",
  overflow: "hidden",
});

interface DesktopPlaylistItemProps {
  index: number;
  item: PlaylistTrack;
}

const DesktopPlaylistItem = ({ item, index }: DesktopPlaylistItemProps) => {
  const isEpisode = (track: Track | Episode): track is Episode => {
    return "description" in track;
  };

  return (
    <StyledTableRow>
      <StyledTableCell>{index}</StyledTableCell>
      <StyledTableCell>{item.track.name || "no name"}</StyledTableCell>

      <StyledTableCell>
        {isEpisode(item.track) ? "N/A" : item.track.album?.name}
      </StyledTableCell>

      <StyledTableCell>
        {item.added_at ? dayjs(item.added_at).format("YYYY-MM-DD") : "Unknown"}
      </StyledTableCell>
      {isEpisode(item.track) ? (
        <StyledTableCell>N/A</StyledTableCell>
      ) : (
        <StyledTableCell>
          {dayjs(item.track.duration_ms).format("mm:ss")}
        </StyledTableCell>
      )}
    </StyledTableRow>
  );
};

export default DesktopPlaylistItem;
