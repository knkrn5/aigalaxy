import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Models } from "../../types";

export interface ModelState {
  maxRounds: 1 | 2 | 3;
  nonStreamResModel: string;
  proDebaterModel: Models;
  conDebaterModel: Models;
}

const initialState: ModelState = {
  maxRounds: 1,
  nonStreamResModel: "gemma",
  // for future test use llama, mistral
  // proDebaterModel: "gemma4",
  proDebaterModel: "gpt-oss-20b",
  // conDebaterModel: "seed-oss-inst",
  conDebaterModel: "mistral",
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

export const { setMaxRounds, setProDebaterModel, setConDebaterModel } = debateSlice.actions;

export default debateSlice.reducer;
