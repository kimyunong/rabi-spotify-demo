import { Box } from "@mui/material";
import Library from "../../layout/components/Library";
import LibraryHead from "../../layout/components/LibraryHead";

const playlistPage = () => {
  return (
    <Box>
      <LibraryHead />
      <Library />
    </Box>
  );
};

export default playlistPage;
