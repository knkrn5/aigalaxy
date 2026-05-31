// import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
// import type { popupProps } from "../../components/ui/popups/popupBox";
// import { Fa0 } from "react-icons/fa6";

// // interface PopupState {
// //   popupMsg: string;
// // }

// const initialState: popupProps = {
//   popupStyle: "",
//   header: "",
//   popupMsg: "",
//   PopupIcon: "",
//   // onClose: () => {},
//   selfClose: true,
// };

// const popupSlice = createSlice({
//   name: "popup",
//   initialState,
//   reducers: {
//     // showPopup: (state, action: PayloadAction<popupProps>) => {
//     //   Object.assign(state, action.payload);
//     // },
//     showPopup: (state, action: PayloadAction<popupProps>) => {
//       return { ...state, ...action.payload };
//     },
//     hidePopup: (state) => {
//       return initialState;
//     },
//   },
// });

// export const { showPopup, hidePopup } = popupSlice.actions;
// export default popupSlice.reducer;
