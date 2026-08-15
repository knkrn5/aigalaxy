import { useEffect, useState } from "react";
import { useAppDispatch } from "../stores/storeHook";
import { clearUserInfo, setUserInfo } from "../stores/slices/userSlice";
import { globalAxios } from "../api/axiosInterceptor";

export const useAuthCheck = () => {
  // const [isUserAuthenticated, setIsUserAuthenticated] = useState<boolean | null>(null);

  // const dispatch = useAppDispatch();

  useEffect(() => {
    let isMounted = true;

    const checkAuth = async () => {
      try {
        await globalAxios.get("/auth/is-authenticated", {
          withCredentials: true,
        });

        if (!isMounted) {
          return;
        }

        // setIsUserAuthenticated(true);
        // dispatch(
        //   setUserInfo({
        //     firstName: res.data.firstName || "",
        //     lastName: res.data.lastName || "",
        //     email: res.data.email || "",
        //   }),
        // );
      } catch (err) {
        if (!isMounted) {
          return;
        }

        // setIsUserAuthenticated(false);
        // dispatch(clearUserInfo());
        // console.log("Error fetching profile:", err);
      }
    };

    checkAuth();

    return () => {
      isMounted = false;
    };
  }, []);

  // return isUserAuthenticated;
};
