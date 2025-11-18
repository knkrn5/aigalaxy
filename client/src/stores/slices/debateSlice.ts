import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Models } from "../../types";

export interface ModelState {
  maxRounds: 1 | 2 | 3;
  proDebaterModel: Models;
  conDebaterModel: Models;
}

const initialState: ModelState = {
  maxRounds: 1,
  proDebaterModel: "qwen/qwen3-coder-480b-a35b-instruct",
  conDebaterModel: "meta/llama-3.3-70b-instruct",
};

const debateSlice = createSlice({
  name: "debate",
  initialState,
  reducers: {
    setMaxRounds: (state, action: PayloadAction<ModelState["maxRounds"]>) => {
      state.maxRounds = action.payload;
    },
    setProDebaterModel: (state, action: PayloadAction<ModelState["proDebaterModel"]>) => {
      state.proDebaterModel = action.payload;
    },
    setConDebaterModel: (state, action: PayloadAction<ModelState["conDebaterModel"]>) => {
      state.conDebaterModel = action.payload;
    },
  },
});

export const { setMaxRounds, setProDebaterModel, setConDebaterModel } =
  debateSlice.actions;

export default debateSlice.reducer;