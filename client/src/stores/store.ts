import { configureStore } from "@reduxjs/toolkit";
import debateReducer from "./slices/debateSlice";
import userReducer from "./slices/userSlice";

export const store = configureStore({
    reducer: {
        debate: debateReducer,
        user: userReducer,
    },
});


export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;