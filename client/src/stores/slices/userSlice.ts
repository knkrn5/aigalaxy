import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
}

export interface UserState {
  firstName: string;
  lastName: string;
  email: string;
  isAuthenticated: boolean;
}

const initialState: UserState = {
  firstName: "",
  lastName: "",
  email: "",
  isAuthenticated: false,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserInfo: (state, action: PayloadAction<UserProfile>) => {
      state.firstName = action.payload.firstName;
      state.lastName = action.payload.lastName;
      state.email = action.payload.email;
      state.isAuthenticated = true;
    },
    clearUserInfo: (state) => {
      state.firstName = "";
      state.lastName = "";
      state.email = "";
      state.isAuthenticated = false;
    },
  },
});

export const { setUserInfo, clearUserInfo } = userSlice.actions;

export default userSlice.reducer;