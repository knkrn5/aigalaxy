import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface PopupState {
  popupMsg: string;
}

const initialState: PopupState = {
  popupMsg: "This is the content of the popup.",
};

const popupSlice = createSlice({
  name: "popup",
  initialState,
  reducers: {
    setPopupMsg: (state, action: PayloadAction<string>) => {
      state.popupMsg = action.payload;
    },
    clearPopupMsg: (state) => {
      state.popupMsg = "";
    },
  },
});

export const { setPopupMsg, clearPopupMsg } = popupSlice.actions;
export default popupSlice.reducer;
