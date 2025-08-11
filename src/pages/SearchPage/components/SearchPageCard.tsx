import { Box, Grid, styled, Typography } from "@mui/material";
import { genreList } from "../../../utils/genreList";
import { motion } from "framer-motion";

const getRandomColor = () =>
  `hsla(${Math.floor(Math.random() * 300)}, 70%, 60%, 0.7)`;

const MotionCardBox = styled(motion.div, {
  shouldForwardProp: (prop) => prop !== "bgcolor",
})<{ bgcolor: string }>(({ bgcolor }) => ({
  width: "100%",
  aspectRatio: "5 / 3",
  backgroundColor: bgcolor,
  borderRadius: "8px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  fontWeight: 600,
  fontSize: "1.1rem",
  cursor: "pointer",
  transition: "box-shadow 0.3s ease",
  color: "#fff",
  position: "relative",
  overflow: "hidden",
}));

const SearchPageCard = () => {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h4" fontWeight={600} mb={2}>
        Browse all
      </Typography>
      <Grid container spacing={2}>
        {genreList.map((genre, index) => (
          <Grid size={{ xs: 12, sm: 4, md: 3 }} key={index}>
            <MotionCardBox
              whileHover={{
                scale: 1.05,
                rotate: 1,
                boxShadow: "0px 8px 20px rgba(0,0,0,0.3)",
              }}
              whileTap={{ scale: 0.98 }}
              bgcolor={getRandomColor()}
            >
              <span
                style={{
                  position: "absolute",
                  margin: 0,
                  top: 0,
                  left: 0,
                  padding: "20px",
                  fontSize: "26px",
                  fontWeight: 700,
                }}
              >
                {genre.name}
              </span>
              <img
                src={genre.imageUrl}
                alt={genre.name}
                style={{
                  width: "45%",
                  objectFit: "cover",
                  position: "absolute",
                  right: 0,
                  bottom: 0,
                  transform: "rotate(25deg) translate(18%, -2%)",
                  borderRadius: "8px",
                  boxShadow: "0px 8px 20px rgba(0,0,0,0.3)",
                }}
              />
            </MotionCardBox>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default SearchPageCard;
