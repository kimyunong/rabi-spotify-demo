import { BottomNavigation, BottomNavigationAction, Paper } from "@mui/material";
import HomeFilledIcon from "@mui/icons-material/HomeFilled";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import TableChartIcon from "@mui/icons-material/TableChart";
import ReplyIcon from "@mui/icons-material/Reply";
import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

const MobileNavBar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [value, setValue] = useState(location.pathname);

  useEffect(() => {
    setValue(location.pathname);
  }, [location.pathname]);

  const handleChange = (_: any, newValue: string) => {
    if (newValue === "back") {
      navigate(-1);
    } else {
      navigate(newValue);
    }
  };

  return (
    <Paper
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        borderRadius: "12px 12px 0 0",
        display: { xs: "block", sm: "none" },
        background:
          "linear-gradient(to top, rgba(18,18,18,0.85), rgba(18,18,18,0.5))",
        backdropFilter: "blur(5px)",
        WebkitBackdropFilter: "blur(5px)",
        zIndex: 1300,
        pb: "env(safe-area-inset-bottom)",
      }}
      elevation={5}
    >
      <BottomNavigation
        showLabels={true}
        value={value}
        onChange={(_, newValue) => handleChange(_, newValue)}
        sx={{
          bgcolor: "transparent",
          height: 77,
        }}
      >
        {[
          { label: "Home", value: "/", icon: <HomeFilledIcon /> },
          { label: "Browse", value: "/search", icon: <TableChartIcon /> },
          { label: "Library", value: "/library", icon: <BookmarkIcon /> },
          { label: "", value: "back", icon: <ReplyIcon /> },
        ].map((item, idx) => (
          <BottomNavigationAction
            disableRipple
            disableTouchRipple
            key={idx}
            label={item.label}
            value={item.value}
            icon={item.icon}
            sx={{
              color: "rgba(255,255,255,0.6)",
              transition:
                "transform 0.15s ease, color 0.2s ease, font-size 0.2s ease",
              "&:hover": {
                transform: "scale(1.10)",
                color: "#fff",
              },
              "&:active": {
                transform: "scale(0.90)",
              },
              "&.Mui-selected": {
                color: "#fff",
              },
              "& .MuiBottomNavigationAction-label": {
                fontSize: "11px",
                fontWeight: 500,
                transition: "font-size 0.2s ease",
              },
              "&.Mui-selected .MuiBottomNavigationAction-label": {
                fontSize: "11px",
              },
            }}
          />
        ))}
      </BottomNavigation>
    </Paper>
  );
};

export default MobileNavBar;
