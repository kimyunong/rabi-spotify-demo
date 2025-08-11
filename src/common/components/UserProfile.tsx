import {
  Box,
  Menu,
  MenuItem,
  Typography,
  styled,
  Tooltip,
} from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import { Logout } from "@mui/icons-material";
import { useState } from "react";
import { motion } from "framer-motion";

const MotionWrapper = motion(Box);

const IconWrapper = styled(Box)({
  backgroundColor: "rgba(255, 112, 29, 1)",
  borderRadius: "50%",
  padding: "4px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1,
});

const MenuItems = styled(MenuItem)({
  borderRadius: "8px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "8px 12px",
  transition: "all 0.2s ease",
  "&:hover": {
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  "&:hover .logout-text, &:hover .logout-icon": {
    color: "white",
  },
});

const StyledLogoutIcon = styled(Logout)({
  color: "rgb(175, 175, 175)",
  transition: "color 0.2s ease",
  paddingLeft: 7,

  [`${MenuItem}:hover &`]: {
    color: "white",
  },
});

interface Props {
  userName: string | undefined;
}

const UserProfile = ({ userName }: Props) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    window.location.href = "/";
  };

  return (
    <>
      <Tooltip
        title={userName ?? "Guest"}
        placement="left"
        slotProps={{
          tooltip: {
            sx: {
              fontSize: "14px",
              padding: "8px 13px",
              color: "rgba(187, 187, 187, 1)",
              backgroundColor: "rgba(68, 65, 66, 0.48)",
              fontWeight: 600,
            },
          },
        }}
      >
        <MotionWrapper
          onClick={handleClick}
          whileHover={{
            scale: 1.03,
          }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 20,
          }}
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "8px 12px",
            borderRadius: "20px",
            backgroundColor: "rgba(68, 65, 66, 0.48)",
            color: "white",
            cursor: "pointer",
            userSelect: "none",
          }}
        >
          <IconWrapper>
            <PlayArrowIcon
              fontSize="small"
              style={{ color: "rgba(0, 0, 0, 1)" }}
            />
          </IconWrapper>

          <Typography
            fontWeight={600}
            noWrap
            sx={{
              maxWidth: "4ch", // 4글자 기준
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {userName ?? "Guest"}
          </Typography>
        </MotionWrapper>
      </Tooltip>

      <br></br>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{
          paper: {
            sx: {
              mt: 1,
              backgroundColor: "none",
              borderRadius: "8px",
            },
          },
        }}
        disableScrollLock
      >
        <MenuItems onClick={handleLogout}>
          <Typography
            className="logout-text"
            fontWeight={550}
            color="rgb(175, 175, 175)"
          >
            Log out
          </Typography>
          <StyledLogoutIcon className="logout-icon" />
        </MenuItems>
      </Menu>
    </>
  );
};

export default UserProfile;
