import { useState, useRef, useEffect } from "react";
import { Box, IconButton, Typography, Slider, Avatar } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import SkipPreviousIcon from "@mui/icons-material/SkipPrevious";
import SkipNextIcon from "@mui/icons-material/SkipNext";
import { FastAverageColor } from "fast-average-color";

interface MusicPlayerProps {
  trackName: string;
  artistName: string;
  albumImage?: string;
  onClose: () => void;
}

const MusicPlayer = ({
  trackName,
  artistName,
  albumImage,
  onClose,
}: MusicPlayerProps) => {
  const [bgColor, setBgColor] = useState("#121212");
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const fac = new FastAverageColor();
    const img = imgRef.current;
    if (!img) return;

    const getColor = () => {
      fac
        .getColorAsync(img)
        .then((color) => setBgColor(color.hex))
        .catch((e) => console.error("색상 추출 실패", e));
    };

    img.crossOrigin = "anonymous";

    if (img.complete) {
      getColor();
    } else {
      img.onload = getColor;
    }
  }, [albumImage]);

  return (
    <>
      <Box
        sx={{
          width: "100%",
          mx: "auto",
          px: 4,
          py: 5,
          background: `linear-gradient(to bottom, ${bgColor}, ${bgColor}cc,${bgColor}66, rgba(17, 17, 17, 1))`,
          borderRadius: 2,
          color: "#fff",
          boxShadow: "0 8px 30px rgba(0,0,0,0.4)",
          transition: "background 0.5s ease",
        }}
      >
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Box>
            <Typography fontSize="18px" fontWeight={600}>
              {trackName}
            </Typography>
          </Box>
          <IconButton onClick={onClose} sx={{ color: "#fff" }}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Box
          mt={5}
          mb={10}
          display="flex"
          justifyContent="center"
          alignItems="center"
          sx={{
            img: {
              width: "100%",
              maxWidth: "700px",
              borderRadius: 4,
              boxShadow: "0 12px 30px rgba(0,0,0,0.4)",
            },
          }}
        >
          <img
            ref={imgRef}
            src={albumImage ?? ""}
            alt={trackName}
            crossOrigin="anonymous"
          />
        </Box>
      </Box>

      <Box
        display="flex"
        flexDirection={{ xs: "column", md: "row" }}
        alignItems="center"
        justifyContent="space-between"
        gap={{ xs: 0.5, md: 3 }}
        sx={{ mt: 3 }}
      >
        {/* 트랙 정보 */}
        <Box
          display="flex"
          alignItems="center"
          gap={2}
          sx={{
            width: { xs: "100%", md: "20%" },
            justifyContent: "flex-start",
          }}
        >
          <Avatar
            src={albumImage ?? ""}
            sx={{ width: 50, height: 50, borderRadius: "8px" }}
          />
          <Box
            sx={{ overflow: "hidden", textAlign: { xs: "center", md: "left" } }}
          >
            <Typography
              noWrap
              color="rgba(184, 184, 184, 1)"
              fontWeight={600}
              sx={{ overflow: "hidden", textOverflow: "ellipsis" }}
            >
              {trackName}
            </Typography>
            <Typography
              noWrap
              color="gray"
              fontWeight={550}
              sx={{ overflow: "hidden", textOverflow: "ellipsis" }}
            >
              {artistName}
            </Typography>
          </Box>
        </Box>

        {/* 컨트롤 & 슬라이더 */}
        <Box
          display="flex"
          flexDirection="column"
          alignItems="center"
          justifyContent="center"
          sx={{
            width: { xs: "100%", md: "60%" },
          }}
        >
          {/* 컨트롤 버튼 */}
          <Box display="flex" justifyContent="center" alignItems="center">
            <IconButton sx={{ color: "#fff", fontSize: 30, pr: 2 }}>
              <SkipPreviousIcon fontSize="inherit" />
            </IconButton>
            <IconButton sx={{ color: "#fff", fontSize: 30 }}>
              <PlayArrowIcon fontSize="inherit" />
            </IconButton>
            <IconButton sx={{ color: "#fff", fontSize: 30, pl: 2 }}>
              <SkipNextIcon fontSize="inherit" />
            </IconButton>
          </Box>

          {/* 슬라이더 */}
          <Box
            display="flex"
            alignItems="center"
            justifyContent="center"
            sx={{ width: "100%", mt: 1 }}
          >
            <Typography
              variant="body2"
              color="gray"
              sx={{ width: 40, textAlign: "center" }}
            >
              0:00
            </Typography>
            <Slider
              defaultValue={10}
              sx={{ flexGrow: 1, mx: 2, color: "#6d6d6dff" }}
            />
            <Typography
              variant="body2"
              color="gray"
              sx={{ width: 40, textAlign: "center" }}
            >
              0:00
            </Typography>
          </Box>
        </Box>

        <Box
          display={{ xs: "none", md: "flex" }}
          alignItems="center"
          gap={2}
          justifyContent="flex-end"
          sx={{ width: "20%" }}
        >
          <VolumeUpIcon sx={{ ml: 1, color: "#6d6d6dff" }} />
          <Slider
            defaultValue={30}
            sx={{ width: "35%", color: "#6d6d6dff", mr: 2 }}
          />
        </Box>
      </Box>
    </>
  );
};

export default MusicPlayer;
