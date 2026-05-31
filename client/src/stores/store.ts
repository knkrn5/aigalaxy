import { configureStore } from "@reduxjs/toolkit";
import debateReducer from "./slices/debateSlice";
import userReducer from "./slices/userSlice";
import remainingTimeReducer from "./slices/remainingTimeSlice";
import popupReduer from "./slices/popupSlice";


export const store = configureStore({
    reducer: {
        debate: debateReducer,
        user: userReducer,
        remainingTime: remainingTimeReducer,
        popup: popupReduer,
    },
});


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;