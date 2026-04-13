import { useEffect, useState } from "react";
import { useAppDispatch } from "../stores/hook";
import { setUserInfo } from "../stores/slices/userSlice";
import { globalAxios } from "../api/axios";

export const useAuthCheck = () => {
  const [isAuth, setIsAuth] = useState<boolean | null>(null);

  const dispatch = useAppDispatch();

  const checkAuth = async () => {
    try {
      const res = await globalAxios.get("/account/profile", {
        withCredentials: true,
      });

      console.log(res.data);

      // Load user data into Redux here!
      dispatch(
        setUserInfo({
          firstName: res.data.firstName || "",
          lastName: res.data.lastName || "",
          email: res.data.email || "",
        }),
      );
    } catch (err) {
      console.log("Error fetching profile:", err);
    }
  };

  checkAuth();

  return isAuth;
};
