// import { useEffect, useState } from "react";
// import { useAppDispatch } from "../stores/hook";
// import { clearUserInfo, setUserInfo } from "../stores/slices/userSlice";
// import { globalAxios } from "../api/axios";

// export const useAuthCheck = () => {
//   const [isAuth, setIsAuth] = useState<boolean | null>(null);

//   const dispatch = useAppDispatch();

//   useEffect(() => {
//     let isMounted = true;

//     const checkAuth = async () => {
//         console.log("auth check called")
//       try {
//         const res = await globalAxios.get("/account/profile", {
//           withCredentials: true,
//         });

//         if (!isMounted) {
//           return;
//         }

//         setIsAuth(true);
//         dispatch(
//           setUserInfo({
//             firstName: res.data.firstName || "",
//             lastName: res.data.lastName || "",
//             email: res.data.email || "",
//           }),
//         );
//       } catch (err) {
//         if (!isMounted) {
//           return;
//         }

//         setIsAuth(false);
//         dispatch(clearUserInfo());
//         console.log("Error fetching profile:", err);
//       }
//     };

//     checkAuth();

//     return () => {
//       isMounted = false;
//     };
//   }, [dispatch]);

//   return isAuth;
// };
