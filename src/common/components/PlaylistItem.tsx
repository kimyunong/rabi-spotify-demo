import {
  Avatar,
  Box,
  ListItemAvatar,
  ListItemButton,
  ListItemText,
  Typography,
  styled,
} from "@mui/material";
import VolumeMuteIcon from "@mui/icons-material/VolumeMute";

const ItemButton = styled(ListItemButton)(({ theme }) => ({
  padding: "8px",
  borderRadius: "8px",
  "&:hover,&.Mui-selected": {
    backgroundColor: theme.palette.action.hover,
    "& .volume-icon": {
      opacity: 1,
    },
  },
}));

const PlaylistAvatar = styled(Avatar)({
  width: "48px",
  height: "48px",
  borderRadius: "8px",
});

const PlaylistName = styled(Typography)({
  fontWeight: "bold",
  color: "#ffffffff",
  fontSize: "15px",
});

interface Props {
  image: string | null;
  name: string;
  displayName: string | null;
  id: string;
  onClick: (id: string) => void;
  selected: boolean;
}

const PlaylistItem = ({
  image,
  name,
  displayName,
  id,
  onClick,
  selected,
}: Props) => (
  <ItemButton onClick={() => onClick(id)} selected={selected}>
    <ListItemAvatar>
      <PlaylistAvatar src={image ?? "no image"} />
    </ListItemAvatar>
    <ListItemText
      primary={<PlaylistName>{name}</PlaylistName>}
      secondary={
        <Typography
          color="gray"
          fontSize="13px"
        >{`Playlist • ${displayName}`}</Typography>
      }
    />
    <Box
      className="volume-icon"
      sx={{
        opacity: 0,
        transition: "opacity 0.3s ease",
        display: "flex",
        alignItems: "center",
        color: "#26c95fff",
      }}
    >
      <VolumeMuteIcon sx={{ fontSize: "18px" }} />
    </Box>
  </ItemButton>
);

export default PlaylistItem;
