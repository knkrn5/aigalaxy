import "../src/api/axios";
import { createBrowserRouter, createRoutesFromElements, RouterProvider, Route, Navigate } from "react-router";
import React, { useState, useEffect, lazy, Suspense } from "react";
import MainLayout from "./layout/MainLayout";
import AiDebatePage from "./pages/aiDebate/MainPage";
const AboutUs = lazy(() => import("./pages/aboutUs/aboutus"));
const Contact = lazy(() => import("./pages/contact/contact"));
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
import ResetPassword from "./pages/auth/ResetPassword";
import AdminLayout from "./layout/AdminLayout";
import { adminRouteGuard } from "./pages/auth/adminRouteGuard";
import { useAuthCheck } from "./hooks/useAuthCheck";
import { mainloader } from "./pages/auth/MainLoader";
import AllUsersPage from "./pages/adminPages/allUsers/AllUsersPage";
import { PopupProvider } from "./contexts/popupContext";



//lazy loading routes
const LazyRoute = ({ Component }: { Component: React.LazyExoticComponent<React.FC> }) => (
  <Suspense fallback={<BrandLoadingPage />}>
    <Component />
  </Suspense>
);


const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<MainLayout />}>
        <Route element={<AiDebatePage />} HydrateFallback={BrandLoadingPage}>
          <Route index element={<NewDebate />} />
          <Route path="ai-debate/:debateId" loader={() => routeGuard(["guest", "auth"], "/login")} element={<DebatePage />} />
        </Route>

<Route path="about-us" element={<LazyRoute Component={AboutUs} />} />

      <Route element={<AuthLayout />} loader={() => routeGuard(["guest", "unauth"], "/")} HydrateFallback={BrandLoadingPage}>
          <Route path="register" element={<Register />} />
          <Route path="signup" element={<Navigate to="/register" replace />} />

          <Route path="login" element={<Login />} />
          <Route path="signin" element={<Navigate to="/login" replace />} />

          <Route path="reset-password" element={<ResetPassword />} />
          <Route path="forgot-password" element={<Navigate to="/reset-password" replace />} />
        </Route>
      </Route>

      <Route path="about-us" element={<LazyRoute Component={AboutUs} />} />

      <Route path="contact" element={<LazyRoute Component={Contact} />} />

      <Route path="/admin" element={<AdminLayout />} HydrateFallback={BrandLoadingPage} loader={() => adminRouteGuard(["admin", "manager"])}>
        <Route index element={<h2 className="text-2xl font-bold">Admin Dashboard</h2>} />
        <Route path="users" element={<AllUsersPage />} />
      </Route>


      {/* Catch-all route*/}
      <Route path="*" element={<PageNotFound />} />
    </>,
  ),
);

function App() {
  useAuthCheck();

  return (
    <ErrorBoundary>
      <PopupProvider >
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
      </PopupProvider>
    </ErrorBoundary>
  );
}

export default App;
