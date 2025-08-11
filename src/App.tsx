import React, { Suspense, useEffect } from "react";
import { Route, Routes } from "react-router";
import "./App.css";
import "keen-slider/keen-slider.min.css";
import LoadingSpinner from "./common/components/LoadingSpinner";
import useExchangeToken from "./hooks/useExchangeToken";
import { SnackbarProvider } from "./common/components/SnackBarContext";

const AppLayout = React.lazy(() => import("./layout/AppLayout"));
const HomePage = React.lazy(() => import("./pages/HomePage/HomePage"));
const SearchPage = React.lazy(() => import("./pages/SearchPage/SearchPage"));

const PlaylistDetailPage = React.lazy(
  () => import("./pages/PlaylistPage/PlaylistDetailPage")
);

const MusicPlayerPage = React.lazy(
  () => import("./pages/MusicPlayerPage/MusicPlayerPage")
);

const MobilePlayerPage = React.lazy(
  () => import("./pages/PlaylistPage/PlaylistPage")
);

function App() {
  const urlParams = new URLSearchParams(window.location.search);
  let code = urlParams.get("code");
  let codeVerifier = localStorage.getItem("code_verifier");
  const { mutate: exchangeToken } = useExchangeToken();

  useEffect(() => {
    if (code && codeVerifier) {
      exchangeToken({ code, codeVerifier });
    }
  }, [code, codeVerifier]);

  return (
    <Suspense fallback={<LoadingSpinner />}>
      <SnackbarProvider>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<HomePage />} />
            <Route path="search" element={<SearchPage />} />
            <Route path="search/:keyword" element={<SearchPage />} />
            <Route path="playlist/:id" element={<PlaylistDetailPage />} />
            <Route path="player/:id" element={<MusicPlayerPage />} />
            <Route path="library" element={<MobilePlayerPage />} />
          </Route>
        </Routes>
      </SnackbarProvider>
    </Suspense>
  );
}

export default App;
