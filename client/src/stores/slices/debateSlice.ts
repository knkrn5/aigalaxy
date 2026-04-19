import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Models, RoundType } from "../../types";

export interface ModelState {
  maxRounds: 1 | 2 | 3;
  roundType: RoundType;
  nextPersona: "proDebater" | "conDebater";
  nonStreamResModel: string;
  proDebaterModel: Models;
  conDebaterModel: Models;
}

const initialState: ModelState = {
  maxRounds: 1,
  roundType: "oneByOne",
  nextPersona: "proDebater",
  nonStreamResModel: "gemma",
  // for future test use llama, mistral
  proDebaterModel: "mistral",
  // proDebaterModel: "o3",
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
    setRoundType: (state, action: PayloadAction<ModelState["roundType"]>) => {
      state.roundType = action.payload;
    },
    setNextPersona: (state, action: PayloadAction<"proDebater" | "conDebater">) => {
      state.nextPersona = action.payload;
    },
    setProDebaterModel: (state, action: PayloadAction<ModelState["proDebaterModel"]>) => {
      state.proDebaterModel = action.payload;
    },
    setConDebaterModel: (state, action: PayloadAction<ModelState["conDebaterModel"]>) => {
      state.conDebaterModel = action.payload;
    },
  },
});

export const { setMaxRounds, setRoundType, setNextPersona, setProDebaterModel, setConDebaterModel } = debateSlice.actions;

export default debateSlice.reducer;
