import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

// export interface UserProfile {
//   firstName: string;
//   lastName: string;
//   email: string;
//   userRole: string;
// }

export interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  userRole: string;
  isUserAuthenticated: boolean | null;
}

const initialState: UserProfile = {
  firstName: "",
  lastName: "",
  email: "",
  userRole: "",
  isUserAuthenticated: null,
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
      state.isUserAuthenticated = true;
    },
    clearUserInfo: (state) => {
      state.firstName = "";
      state.lastName = "";
      state.email = "";
      state.userRole = "";
      state.isUserAuthenticated = false;
    },
  },
});

export const { setUserInfo, clearUserInfo } = userSlice.actions;

export default userSlice.reducer;
