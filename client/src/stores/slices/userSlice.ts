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
  userType?: string | undefined;
}

const initialState: UserProfile = {
  firstName: "",
  lastName: "",
  email: "",
  userRole: "",
  isUserAuthenticated: null,
  userType: undefined,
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
    setuserType: (state, action: PayloadAction<string | undefined>) => {
      state.userType = action.payload;
    },
    clearUserInfo: (state, action: PayloadAction<string | undefined>) => {
      state.firstName = "";
      state.lastName = "";
      state.email = "";
      state.userRole = "";
      state.isUserAuthenticated = false;
      state.userType = action.payload;
    },
  },
});

export const { setUserInfo, setuserType, clearUserInfo } = userSlice.actions;

export default userSlice.reducer;
