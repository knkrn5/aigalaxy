import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../store";

// type UserType = "pending" | "auth" | "unauth" | "guest";

interface UserProfileProps {
  firstName: string;
  lastName: string;
  email: string;
  userRole: string;
  authType: string;
  plan: string;
}

const initialState: UserProfileProps = {
  firstName: "",
  lastName: "",
  email: "",
  userRole: "",
  authType: "pending",
  plan: ""
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserInfo: (state, action: PayloadAction<UserProfileProps>) => {
      state.firstName = action.payload.firstName;
      state.lastName = action.payload.lastName;
      state.email = action.payload.email;
      state.userRole = action.payload.userRole;
      state.plan = action.payload.plan;
    },
    setAuthType: (state, action: PayloadAction<string>) => {
      state.authType = action.payload;
    },
    clearUserInfo: (state) => {
      state.firstName = "";
      state.lastName = "";
      state.email = "";
      state.userRole = "";
      state.authType = "unauth";
      state.plan = "";
    },
  },
});

export const selectIsUserAuthenticated = (state: RootState): boolean | null => {
  const { authType } = state.user;

  if (authType === "auth") {
    return true;
  }

  if (authType === "unauth" || authType === "guest") {
    return false;
  }

  return null;
};

export const { setUserInfo, setAuthType, clearUserInfo } = userSlice.actions;
export default userSlice.reducer;
