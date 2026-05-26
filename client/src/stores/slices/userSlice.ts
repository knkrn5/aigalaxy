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
  isUserAuthenticated: boolean | null;
}

const initialState: UserState = {
  firstName: "",
  lastName: "",
  email: "",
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
      state.isUserAuthenticated = true;
    },
    clearUserInfo: (state) => {
      state.firstName = "";
      state.lastName = "";
      state.email = "";
      state.isUserAuthenticated = false;
    },
  },
});

export const { setUserInfo, clearUserInfo } = userSlice.actions;

export default userSlice.reducer;
