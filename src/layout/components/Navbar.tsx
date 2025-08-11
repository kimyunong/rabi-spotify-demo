import {
  Box,
  InputAdornment,
  TextField,
  ClickAwayListener,
  Tooltip,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import LoginButton from "../../common/components/LoginButton";
import useGetCurrentUserProfile from "../../hooks/useGetCurrentUserProfile";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import UserProfile from "../../common/components/UserProfile";
import { NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { styled } from "@mui/system";

const StyledNavLink = styled(NavLink)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: "8px",
  padding: "6px 12px",
  borderRadius: "24px",
  textDecoration: "none",
  color: theme.palette.text.secondary,
  transition: "all 0.3s ease",
  "&:hover": {
    color: theme.palette.text.primary,
  },
  "&.active": {
    color: theme.palette.text.primary,
    svg: {
      transform: "scale(1.1)",
      transition: "transform 0.3s ease",
    },
  },
}));

const Navbar = () => {
  const { data: userProfile } = useGetCurrentUserProfile();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate();

  const handleSearchKeyword = (event: React.ChangeEvent<HTMLInputElement>) => {
    setKeyword(event.target.value);
  };

  useEffect(() => {
    const trimmed = keyword.trim();
    if (trimmed) {
      navigate(`/search/${encodeURIComponent(trimmed)}`);
    }
  }, [keyword, navigate]);

  const handleClickAway = () => {
    if (isSearchOpen) {
      setKeyword("");
      setIsSearchOpen(false);
    }
  };

  const handleClick = () => {
    setKeyword("");
    setIsSearchOpen(false);
    navigate("/search");
  };

  return (
    <ClickAwayListener onClickAway={handleClickAway}>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        height="64px"
        px={2}
        gap={2}
        flexWrap="nowrap"
      >
        <Box
          display="flex"
          alignItems="center"
          width={{ xs: "15%", sm: "22.5%" }}
        >
          {!isSearchOpen && (
            <Tooltip
              title="Search"
              placement="right"
              slotProps={{
                tooltip: {
                  sx: {
                    fontSize: "14px",
                    padding: "8px 13px",
                    color: "rgba(180, 180, 180, 1)",
                    backgroundColor: "rgba(37, 37, 37, 1)",
                    fontWeight: 600,
                  },
                },
              }}
            >
              <StyledNavLink to="/search" onClick={() => setIsSearchOpen(true)}>
                <SearchIcon />
              </StyledNavLink>
            </Tooltip>
          )}
        </Box>

        <Box
          sx={{
            width: { xs: "70%", sm: "55%" },
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            maxWidth: { xs: "300px", sm: "500px", md: "100%" },
          }}
        >
          <TextField
            autoFocus={isSearchOpen}
            value={keyword}
            onChange={handleSearchKeyword}
            placeholder="Search..."
            fullWidth
            InputProps={{
              autoComplete: "off",
              startAdornment: (
                <InputAdornment position="start">
                  <Tooltip
                    title="Back"
                    slotProps={{
                      tooltip: {
                        sx: {
                          fontSize: "14px",
                          padding: "8px 13px",
                          color: "rgba(180, 180, 180, 1)",
                          backgroundColor: "rgba(37, 37, 37, 1)",
                          fontWeight: 600,
                        },
                      },
                    }}
                  >
                    <ArrowBackIosNewIcon
                      onClick={handleClick}
                      sx={{ cursor: "pointer" }}
                    />
                  </Tooltip>
                </InputAdornment>
              ),
            }}
            sx={{
              width: isSearchOpen ? "100%" : "0px",
              opacity: isSearchOpen ? 1 : 0,
              pointerEvents: isSearchOpen ? "auto" : "none",
              transition: "all 0.3s ease",
              backgroundColor: "#282828",
              borderRadius: 3,
              "& .MuiOutlinedInput-notchedOutline": { border: "none" },

              input: {
                color: "#fff",
                padding: "11px 12px",
                fontSize: "15px",
              },
              "& .MuiInputAdornment-root svg": {
                color: "#b3b3b3",
              },
            }}
          />
        </Box>

        <Box
          width={{ xs: "15%", sm: "22.5%" }}
          display="flex"
          justifyContent="flex-end"
          alignItems="center"
        >
          {userProfile?.display_name ? (
            <UserProfile userName={userProfile.display_name} />
          ) : (
            <LoginButton />
          )}
        </Box>
      </Box>
    </ClickAwayListener>
  );
};

export default Navbar;
