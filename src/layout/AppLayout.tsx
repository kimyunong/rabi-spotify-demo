import { Box, styled, Tooltip, Typography } from "@mui/material";
import { NavLink, Outlet } from "react-router-dom";
import Library from "./components/Library";
import LibraryHead from "./components/LibraryHead";
import Navbar from "./components/Navbar";
import HomeFilledIcon from "@mui/icons-material/HomeFilled";
import MobileNavBar from "./components/MobileNavbar";

const Layout = styled("div")({
  display: "flex",
  height: "100vh",
  padding: "8px",
  gap: "8px",
});

const Sidebar = styled("div")(({ theme }) => ({
  width: "350px",
  display: "flex",
  flexDirection: "column",
  [theme.breakpoints.down("sm")]: {
    display: "none",
  },
}));

const NavList = styled("ul")({
  listStyle: "none",
  padding: 0,
  margin: 0,
  display: "flex",
  alignItems: "center",
});

const StyledNavLink = styled(NavLink)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  textDecoration: "none",
  color: theme.palette.text.secondary,
  transition: "color 0.2s ease",
  paddingTop: "20px",
  paddingBottom: "20px",
  paddingLeft: "10px",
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

const ContentBox = styled(Box)(({ theme }) => ({
  borderRadius: "8px",
  backgroundColor: theme.palette.background.paper,
  color: theme.palette.text.primary,
  width: "100%",
  padding: "8px",
  marginBottom: "8px",
  marginRight: "8px",
}));

const MainContentBar = styled(ContentBox)({
  display: "flex",
  flexDirection: "column",
  backgroundColor: "none",
  marginRight: 0,
});

const MainContentBox = styled(ContentBox)({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  minHeight: 0,
  position: "relative",
  overflowY: "auto",
  overflowX: "hidden",
});

const ScrollWrapper = styled(ContentBox)({
  flex: 1,
  display: "flex",
  flexDirection: "column",
  overflow: "hidden",
});

const ScrollArea = styled("div")({
  flex: 1,
  overflowY: "auto",
  scrollbarWidth: "none",
  msOverflowStyle: "none",
  "&::-webkit-scrollbar": {
    display: "none",
  },
});

const AppLayout = () => (
  <Layout>
    <Sidebar>
      <ContentBox>
        <NavList>
          <Tooltip
            title="Home"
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
            <StyledNavLink to="/" end>
              <HomeFilledIcon />
              <Typography variant="h2" fontWeight={700}>
                Music All
              </Typography>
            </StyledNavLink>
          </Tooltip>
        </NavList>
      </ContentBox>

      <ScrollWrapper>
        <LibraryHead />
        <ScrollArea>
          <Library />
        </ScrollArea>
      </ScrollWrapper>
    </Sidebar>

    <MainContentBar>
      <Navbar />
      <MainContentBox>
        <Outlet />
      </MainContentBox>
      <MobileNavBar />
    </MainContentBar>
  </Layout>
);

export default AppLayout;
