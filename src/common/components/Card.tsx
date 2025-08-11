import { styled, Typography } from "@mui/material";
import PlayButton from "./PlayButton";
import DefaultImage from "./DefaultImage";

const CardContainer = styled("div")(({ theme }) => ({
  borderRadius: "10px",
  transition: "all 0.3s ease",
  cursor: "pointer",

  "&:hover": {
    backgroundColor: "rgba(68, 65, 66, 0.48)",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.3)",
  },

  "&:hover .play-button-wrapper": {
    opacity: 1,
  },
}));

const CardImgBox = styled("div", {
  shouldForwardProp: (prop) => prop !== "variant",
})<{ variant?: "artist" | "default" }>(({ variant }) => ({
  padding: "10px",
  width: "100%",
  height: "auto",
  position: "relative",

  img: {
    width: "100%",
    height: "auto",
    objectFit: "cover",
    borderRadius: variant === "artist" ? "50%" : "10px",
  },
}));

const CardTextBox = styled("div")({
  width: "100%",
  paddingLeft: "10px",
  paddingRight: "10px",
});

const PlayButtonWrapper = styled("div")({
  opacity: 0,
  transition: "opacity 0.3s ease",
  position: "absolute",
  bottom: "10px",
  right: "10px",
});

interface CardProps {
  name: string | undefined;
  image: string | undefined;
  artistName: string | undefined;
  variant: "artist" | "default";
  onClick?: () => void;
}

const Card = ({
  image,
  name,
  artistName,
  variant = "default",
  onClick,
}: CardProps) => {
  return (
    <CardContainer onClick={onClick}>
      <CardImgBox variant={variant}>
        {image ? (
          <img src={image} alt={name} />
        ) : (
          <DefaultImage
            sx={{
              width: "100%",
              height: "auto",
              objectFit: "cover",
              borderRadius: variant === "artist" ? "50%" : "10px",
            }}
          >
            <Typography fontWeight={600} color="gray">
              No Image
            </Typography>
          </DefaultImage>
        )}
        <PlayButtonWrapper className="play-button-wrapper">
          <PlayButton />
        </PlayButtonWrapper>
      </CardImgBox>
      <CardTextBox>
        <Typography
          fontSize={"15px"}
          fontWeight={600}
          sx={{
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {name}
        </Typography>
      </CardTextBox>
      <CardTextBox>
        <Typography variant="body2" color="gray">
          {artistName}
        </Typography>
      </CardTextBox>
    </CardContainer>
  );
};

export default Card;
