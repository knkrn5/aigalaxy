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
import DividerComp from "../../components/ui/DividerComp";
import LoadingLine from "../../components/ui/LoadingLine";
import PopupBox from "../../components/ui/popups/popupBox";
import { IoLogOut } from "react-icons/io5";


let toastId: string

function authToaster(message: string, status?: status) {

  switch (status) {
    case "success":
      toastId = toast.success(message, {
        id: toastId,
        toasterId: "authToaster",
      });
      break;
    case "error":
      toastId = toast.error(message, {
        id: toastId,
        toasterId: "authToaster",
      });
      break;
    case "info":
      toastId = toast(message, {
        id: toastId,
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
      toastId = toast(message, {
        id: toastId,
        toasterId: "authToaster",
      });
  }


}

export default function AuthLayout() {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    setIsVisible(false);
    setTimeout(() => {
      setIsVisible(true);
    }, 10);

    return () => {
      toast.dismiss("authToaster");
      toast.remove(toastId);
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

          {/* <PopupBox
            popupStyle="max-w-10"
            // buttonsStyle="flex flex-col gap-2 mt-4"
            header="Logout"
            PopupIcon={IoLogOut}
            // footer="aigalaxy.tech"
            onClose={() => console.log("popup closed")}
          // button1={{ label: "cancel", action: () => console.log("1clicked"), style: "bg-red-600 hover:bg-red-800 w-full" }}
          // button2={{ label: "login", action: () => console.log("2clicked"), style: "bg-green-600 hover:bg-green-800 w-full" }}
          /> */}
          <div
            className={`w-full max-w-md p-7 bg-secondary text-primary rounded-3xl shadow-primary ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
              } transition-transform duration-500 ease-out`}
          >

            <Outlet />

            {/* Google Oauth */}
            <DividerComp text="or" />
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
