import { Box } from "@mui/material";
import Library from "../../layout/components/Library";
import LibraryHead from "../../layout/components/LibraryHead";

const playlistPage = () => {
  return (
    <Box
      sx={{
        overflowY: "auto",
        scrollbarWidth: "none",
        msOverflowStyle: "none",
        "&::-webkit-scrollbar": {
          display: "none",
        },
      }}
    >
      <LibraryHead />
      <Library />
    </Box>
  );
};

export default playlistPage;
