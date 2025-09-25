import { Routes, Route } from "react-router";
import React, { useState, useEffect, lazy, Suspense } from "react";
import HomeLayout from "./pages/home/homeLayout";
import AiDebatePage from "./pages/aiDebate/AiDebatePage";
const AboutUs = lazy(() => import("./pages/aboutUs/aboutus"));
import axios from "axios";
import Loading from "./components/ui/loading";
import AppAccessDenied from "./pages/appAccess/appAccessDenied";
import AppAccessLogin from "./pages/appAccess/appAccessLogin";
import PageNotFound from "./pages/pageNotFound/pageNotFound";
import DebatePage from "./pages/aiDebate/DebatePage";
import NewChat from "./pages/aiDebate/newChat";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

//helper function for lazy loading routes
const LazyRoute = ({
  Component,
}: {
  Component: React.LazyExoticComponent<React.FC>;
}) => (
  <Suspense fallback={<Loading type="full-page" />}>
    <Component />
  </Suspense>
);

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [showAuthLogin, setShowAuthLogin] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string>("");
  const [authLoading, setAuthLoading] = useState<boolean>(false);
  const [appPassword, setAppPassword] = useState<string>("");

  const appPassInSS = sessionStorage.getItem("appPassInSS");

  useEffect(() => {
    axios
      .get(`${BACKEND_URL}/envvar/get-app-pass`)
      .then((response) => {
        const appPass = response.data.trim().toLowerCase();
        setAppPassword(appPass);

        if (appPassInSS && appPassInSS === appPass) {
          setIsAuthenticated(true);
          setIsLoading(false);
          return;
        }

        // If not authenticated, show the login form
        setShowAuthLogin(true);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching app password:", error);
        setIsLoading(false);
        setShowAuthLogin(true);
      });
  }, [appPassInSS]);

  const handleAuthentication = (password: string) => {
    setAuthLoading(true);
    setAuthError("");

    // Simulate a brief loading delay for better UX
    setTimeout(() => {
      if (password.trim().toLowerCase() === appPassword) {
        sessionStorage.setItem("appPassInSS", appPassword);
        setIsAuthenticated(true);
        setShowAuthLogin(false);
        setAuthLoading(false);
      } else {
        setAuthError("Invalid access code. Please try again.");
        setAuthLoading(false);
        setShowAuthLogin(false);
      }
    }, 1000);
  };

  if (isLoading) {
    return <Loading type="full-page" message="Initializing Galaxy..." />;
  }

  if (showAuthLogin && !isAuthenticated) {
    return (
      <AppAccessLogin
        onAuthentication={handleAuthentication}
        isLoading={authLoading}
        error={authError}
      />
    );
  }

  if (!isAuthenticated) {
    return <AppAccessDenied />;
  }

  return (
    <Routes>
      <Route path="/" element={<HomeLayout />}>
        {/* Level 2: The debate page, rendered inside HomeLayout's Outlet */}
        {/* This route itself has children, so its element must have an Outlet */}
        <Route element={<AiDebatePage />}>
          {/* Level 3: Content rendered inside AiDebatePage's Outlet */}

          {/* The index route shows by default at "/ai-debate" */}
          <Route index element={<NewChat />} />

          {/* This route shows at "/ai-debate/details" */}
          <Route path="ai-debate/:debateId" element={<DebatePage />} />
        </Route>

        <Route path="about-us" element={<LazyRoute Component={AboutUs} />} />
      </Route>

      {/* <Route path="ai-debate/:debateId" element={<DebatePage />} /> */}

      <Route path="about-us" element={<LazyRoute Component={AboutUs} />} />
      {/* Catch-all route for 404 pages */}
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}

export default App;
