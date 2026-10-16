import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { allModels, RoundModeType } from "../../types";

export interface ModelState {
  maxRounds: 1 | 2 | 3;
  roundMode: RoundModeType;
  nextPersona: "proDebater" | "conDebater";
  evaluatorModel: string;
  proDebaterModel: allModels;
  conDebaterModel: allModels;
}

const initialState: ModelState = {
  maxRounds: 1,
  roundMode: "oneByOne",
  nextPersona: "proDebater",
  // evaluatorModel: "nvidia/nemotron-3-ultra-550b-a55b",
  evaluatorModel: "TobiasLogic/Qwen2.5-Coder-32B-abliterated",
  // for future test use llama, mistral
  // proDebaterModel: "mistralai/mistral-small-4-119b-2603",
  proDebaterModel: "nvidia/nemotron-3-super-120b-a12b:free",
  // conDebaterModel: "bytedance/seed-oss-36b-instruct",
  conDebaterModel: "TobiasLogic/Qwen2.5-Coder-32B-abliterated",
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

export const { setMaxRounds, setRoundMode, setNextPersona, setProDebaterModel, setConDebaterModel } =
  debateSlice.actions;

export default debateSlice.reducer;
