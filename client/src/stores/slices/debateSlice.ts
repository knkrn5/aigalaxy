import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Models, RoundModeType } from "../../types";

export interface ModelState {
  maxRounds: 1 | 2 | 3;
  roundMode: RoundModeType;
  nextPersona: "proDebater" | "conDebater";
  nonStreamResModel: string;
  proDebaterModel: Models;
  conDebaterModel: Models;
}

const initialState: ModelState = {
  maxRounds: 1,
  roundMode: "oneByOne",
  nextPersona: "proDebater",
  nonStreamResModel: "phi-inst",
  // for future test use llama, mistral
  // proDebaterModel: "mistral",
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
    setRoundMode: (state, action: PayloadAction<ModelState["roundMode"]>) => {
      state.roundMode = action.payload;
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

export const { setMaxRounds, setRoundMode, setNextPersona, setProDebaterModel, setConDebaterModel } = debateSlice.actions;

export default debateSlice.reducer;
