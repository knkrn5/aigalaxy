import "../src/api/axios";
import { createBrowserRouter, createRoutesFromElements, RouterProvider, Route } from "react-router";
import React, { useState, useEffect, lazy, Suspense } from "react";
import MainLayout from "./layout/MainLayout";
import AiDebatePage from "./pages/aiDebate/MainPage";
const AboutUs = lazy(() => import("./pages/aboutUs/aboutus"));
import axios from "axios";
import Loading from "./components/ui/loading";
import AppAccessDenied from "./firewall/appAccess/appAccessDenied";
import AppAccessLogin from "./firewall/appAccess/appAccessLogin";
import PageNotFound from "./pages/pageNotFound/pageNotFound";
import DebatePage from "./pages/aiDebate/DebatePage";
import NewDebate from "./pages/aiDebate/NewDebate";

import { Provider } from "react-redux";
import { store } from "./stores/store";
import ErrorBoundary from "./components/ErrorBoundary/ErrorBoundary";

import { Toaster } from "react-hot-toast";
import AuthLayout from "./pages/auth/AuthLayout";
import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";
// import { useAuthCheck } from "./hooks/useAuthCheck";
import { routeGuard } from "./pages/auth/routeGuard";
import BrandLoadingPage from "./components/BrandLoadingPage";
import ForgotPassword from "./pages/auth/ForgotPassword";


const BACKEND_URL = import.meta.env.VITE_SERVER_URL;

//helper function for lazy loading routes
const LazyRoute = ({ Component }: { Component: React.LazyExoticComponent<React.FC> }) => (
  // <Suspense fallback={<Loading type="full-page" />}>
  <Suspense fallback={<BrandLoadingPage />}>
    <Component />
  </Suspense>
);

// const FullPageLoader = () => <Loading type="full-page" />;

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<MainLayout />}>
        <Route element={<AiDebatePage />} HydrateFallback={BrandLoadingPage}>
          <Route index element={<NewDebate />} />
          <Route path="ai-debate/:debateId" loader={() => routeGuard("mixed", "/login")} element={<DebatePage />} />
        </Route>

        <Route path="about-us" element={<LazyRoute Component={AboutUs} />} />

        <Route element={<AuthLayout />} loader={() => routeGuard("public", "/")} HydrateFallback={BrandLoadingPage}>
          <Route path="register" element={<Register />} />
          <Route path="login" element={<Login />} />
          <Route path="forgot-password" element={<ForgotPassword />} />
        </Route>
      </Route>

      <Route path="about-us" element={<LazyRoute Component={AboutUs} />} />
      {/* Catch-all route*/}
      <Route path="*" element={<PageNotFound />} />
    </>,
  ),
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
    // axios
    //   .get(`${BACKEND_URL}/envvar/get-app-pass`)
    //   .then((response) => {
    //     const appPass = response.data.trim().toLowerCase();
    //     setAppPassword(appPass);
    //     if (appPassInSS && appPassInSS === appPass) {
    //       setIsAuthenticated(true);
    //       setIsLoading(false);
    //       return;
    //     }
    //     // If not authenticated, show the login form
    //     setShowAuthLogin(true);
    //     setIsLoading(false);
    //   })
    //   .catch((error) => {
    //     console.error("Error fetching app password:", error);
    //     setIsLoading(false);
    //     setShowAuthLogin(true);
    //   });
    // axios
    //   .get("/account/profile", {
    //     withCredentials: true,
    //   })
    //   .then((res) => {console.log(res.data)})
    //   .catch((err) => {
    //     console.log("User not authenticated, showing auth login", err);
    //   })
    //   .finally(() => {
    //     setIsLoading(false);
    //   });
  }, [appPassInSS]);

  /* const handleAuthentication = (password: string) => {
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
  }; */

  // if (isLoading) {
  //   return <Loading type="full-page" message="Initializing Galaxy..." />;
  // }

  /*   if (showAuthLogin && !isAuthenticated) {
    return (
      <AppAccessLogin
        onAuthentication={handleAuthentication}
        isLoading={authLoading}
        error={authError}
      />
    );
  } */

  /*  if (!isAuthenticated) {
    return <AppAccessDenied />;
  } */

  // return <BrandLoadingPage />;

  return (
    <ErrorBoundary>
      <Provider store={store}>
        <Toaster
          position="top-right"
          reverseOrder={false}
          toastOptions={{
            success: {
              style: {
                border: "1px solid green",
                boxShadow: "0 0 10px 1px green",
              },
            },
            error: {
              style: {
                border: "1px solid red",
                boxShadow: "0 0 10px 1px red",
              },
            },
          }}
          containerStyle={{
            top: 50,
            left: 20,
            bottom: 120,
            right: 20,
          }}
        />
        <RouterProvider router={router} />
      </Provider>
    </ErrorBoundary>
  );
}

export default App;
