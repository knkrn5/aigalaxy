import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../store";

// type UserType = "pending" | "auth" | "unauth" | "guest";

export interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  userRole: string;
  userType: string;
}

const initialState: UserProfile = {
  firstName: "",
  lastName: "",
  email: "",
  userRole: "",
  userType: "pending",
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserInfo: (state, action: PayloadAction<UserProfile>) => {
      state.firstName = action.payload.firstName;
      state.lastName = action.payload.lastName;
      state.email = action.payload.email;
      state.userRole = action.payload.userRole;
      // state.isUserAuthenticated = true;
    },
    setuserType: (state, action: PayloadAction<string>) => {
      state.userType = action.payload;
    },
    clearUserInfo: (state) => {
      state.firstName = "";
      state.lastName = "";
      state.email = "";
      state.userRole = "";
      state.userType = "unauth";
    },
  },
});

export const selectIsUserAuthenticated = (state: RootState): boolean | null => {
  const { userType } = state.user;

  if (userType === "auth") {
    return true;
  }

  if (userType === "unauth" || userType === "guest") {
    return false;
  }

  return null;
};

export const { setUserInfo, setuserType, clearUserInfo } = userSlice.actions;
export default userSlice.reducer;
