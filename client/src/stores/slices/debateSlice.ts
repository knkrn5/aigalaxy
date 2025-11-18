import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface ModelState {
  maxRounds: 1 | 2 | 3;
  proDebaterModel: string;
  conDebaterModel: string;
}

const initialState: ModelState = {
  maxRounds: 2,
  proDebaterModel: "quen",
  conDebaterModel: "llama",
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