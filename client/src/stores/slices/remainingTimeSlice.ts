import { createSlice } from "@reduxjs/toolkit";

type RemainingTimeState = {
  remainingSeconds: number;
  formattedRemainingTime: string;
  remainingTimeIntervalID: number | null;
  hasRemainingTimeFinished: boolean;
};

const initialStates: RemainingTimeState = {
  remainingSeconds: 0,
  formattedRemainingTime: "00: 00",
  remainingTimeIntervalID: null,
  hasRemainingTimeFinished: false,
};

const remainingTimeSlice = createSlice({
  name: "remainingTime",
  initialState: initialStates,
  reducers: {
    setRemainingSeconds: (state, action: { payload: number }) => {
      state.remainingSeconds = action.payload;
    },
    setFormattedRemainingTime: (state, action: { payload: string }) => {
      state.formattedRemainingTime = action.payload;
    },
    setRemainingTimeIntervalID: (state, action: { payload: number | null }) => {
      state.remainingTimeIntervalID = action.payload;
    },
    setHasRemainingTimeFinished: (state, action: { payload: boolean }) => {
      state.hasRemainingTimeFinished = action.payload;
    },
    // clearRemainingTimeInterval: (state) => {
    //   if (state.remainingTimeIntervalID) {
    //     clearInterval(state.remainingTimeIntervalID);
    //     state.remainingTimeIntervalID = null;
    //   }
    // },
    // resetRemainingTimeCalculatorStore: () => initialStates,
    resetRemainingTimeCalculatorStore: (state) => {
      if (state.remainingTimeIntervalID) {
        clearInterval(state.remainingTimeIntervalID);
      }
      return initialStates;
    },
  },
});

export const {
  setRemainingSeconds,
  setFormattedRemainingTime,
  setRemainingTimeIntervalID,
  // clearRemainingTimeInterval,
  resetRemainingTimeCalculatorStore,
  setHasRemainingTimeFinished,
} = remainingTimeSlice.actions;

export default remainingTimeSlice.reducer;
