import { useEffect, useMemo, useState } from "react";
import { Outlet } from "react-router";
import { AuthContext } from "../../contexts/AuthContext";
import toast, { Toaster } from "react-hot-toast";
import type { status } from "../../contexts/AuthContext";
import { globalAxios } from "../../api/axios";

import { useAppDispatch } from "../../stores/storeHook";
import { setUserInfo } from "../../stores/slices/userSlice";
import { GoogleOAuthProvider } from '@react-oauth/google';
import GoogleOauth from "./GoogleOauth";


function authToaster(message: string, status?: status) {
  switch (status) {
    case "success":
      toast.success(message, {
        toasterId: "authToaster",
      });
      break;
    case "error":
      toast.error(message, {
        toasterId: "authToaster",
      });
      break;
    case "info":
      toast(message, {
        icon: "🛈",
        toasterId: "authToaster",
        style: {
          backgroundColor: "#3b82f6",
          color: "white",
          minWidth: "max-content",
          border: "1px solid blue",
          boxShadow: "0 0 10px 1px #1e3a8a",
        },
      });
      break;
    default:
      toast(message, {
        toasterId: "authToaster",
      });
  }
}

export default function AuthLayout() {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  const dispatch = useAppDispatch();

  // async function getProfile() {
  //   try {
  //     const res = await globalAxios.get("/account/profile", {
  //       withCredentials: true,
  //     });

  //     console.log(res.data);

  //     // Load user data into Redux here!
  //     dispatch(setUserInfo({
  //       firstName: res.data.firstName || "",
  //       lastName: res.data.lastName || "",
  //       email: res.data.email || ""
  //     }));
  //   } catch (err) {
  //     console.log("Error fetching profile:", err);
  //   }
  // }

  // useEffect(() => {
  //   getProfile();
  // }, []);

  useEffect(() => {
    setIsVisible(false);
    setTimeout(() => {
      setIsVisible(true);
    }, 10);

    return () => {
      toast.dismiss("authToaster"); // Dismisses all active toasts gracefully
      // toast.remove(toastId); // Use this instead if you want them removed instantly without animation
    };
  }, []);

  const authContextValue = useMemo(
    () => ({
      authToaster,
    }),
    [],
  );

  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_OAUTH_CLIENT_ID}>
      <AuthContext.Provider value={authContextValue}>
        <div className="p-4 flex flex-col items-center justify-center h-full bg-radial-primary ">
          <div
            className={`w-full max-w-md p-7 bg-secondary text-primary rounded-3xl shadow-primary ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
              } transition-transform duration-500 ease-out`}
          >
            <Outlet />

            {/* Google Oauth */}
            <div className="my-4 flex items-center gap-2">
              <hr className="grow border-secondary" />
              <span className="text-sm">or</span>
              <hr className="grow border-secondary" />
            </div>
            <GoogleOauth />

            <Toaster
              toasterId="authToaster"
              containerStyle={{
                position: "relative",
              }}
              toastOptions={{
                className: "",
                style: {
                  minWidth: "max-content",
                  animation: "slideInRight 0.5s, fadeOut 0.5s 2.5s",
                },
                success: {
                  iconTheme: {
                    primary: "white",
                    secondary: "#50b322",
                  },
                  style: {
                    backgroundColor: "#50b322",
                    color: "white",
                    minWidth: "max-content",
                    // whiteSpace: "nowrap",
                    // fontWeight: "bold",
                    border: "1px solid green",
                    boxShadow: "0 0 10px 1px #264f14",
                  },
                },
                error: {
                  iconTheme: {
                    primary: "white",
                    secondary: "red",
                  },
                  style: {
                    backgroundColor: "red",
                    color: "white",
                    minWidth: "max-content",
                    border: "1px solid red",
                    boxShadow: "0 0 10px 1px #4f1714",
                  },
                },
              }}
            />
          </div>
        </div>
      </AuthContext.Provider>
    </GoogleOAuthProvider>
  );
}
