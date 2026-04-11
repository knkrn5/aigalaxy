import { useEffect, useMemo, useState } from "react";
import { Outlet } from "react-router";
import { AuthContext } from "../../contexts/AuthContext";
import toast, { Toaster } from "react-hot-toast";
import type { status } from "../../contexts/AuthContext";
import { globalAxios } from "../../api/axios";

function authToaster(message: string, status?: status) {
  switch (status) {
    case "success":
      toast.success(message, {
        toasterId: "authToast",
      });
      break;
    case "error":
      toast.error(message, {
        toasterId: "authToast",
      });
      break;
    case "info":
      toast(message, {
        icon: "🛈",
        toasterId: "authToast",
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
        toasterId: "authToast",
      });
  }
}

export default function AuthLayout() {
  const [msg, setMsg] = useState("");
  const [isVisible, setIsVisible] = useState<boolean>(false);

  async function getProfile() {
    try {
      const res = await globalAxios.get("/account/profile", {
        withCredentials: true,
      });

      console.log(res.data);
      setMsg(`Logged in as ${res.data.email}`);
    } catch (err) {
      console.log("Error fetching profile:", err);
      setMsg("Not logged in");
    }
  }

  useEffect(() => {
    getProfile();
  }, []);

  useEffect(() => {
    setIsVisible(false);
    setTimeout(() => {
      setIsVisible(true);
    }, 10);
  }, []);

  const authContextValue = useMemo(
    () => ({
      authToaster,
      refetchProfile: getProfile,
    }),
    [],
  );

  return (
    <AuthContext.Provider value={authContextValue}>
      <div className="p-4 flex flex-col items-center justify-center min-h-screen bg-radial-primary ">
        <div
          className={`w-full max-w-md p-7 bg-secondary text-primary rounded-3xl shadow-primary ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
          } transition-transform duration-500 ease-out`}
        >
          <Outlet />
          <Toaster
            toasterId="authToast"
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
        <p className="p-2 mt-4 bg-amber-400">{msg}</p>
      </div>
    </AuthContext.Provider>
  );
}
