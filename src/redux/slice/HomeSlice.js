import { createSlice } from "@reduxjs/toolkit";

const HomeSlice = createSlice({
  name: "home",
  initialState: {
   poxPrice:0,
   walletAddress:"",
  },
  reducers: {
    setPoxPrice: (state, action) => {
      state.poxPrice = action.payload;
    },
    setWalletAddress: (state, action) => {
      state.walletAddress = action.payload;
    },
  },
});

export const {setPoxPrice,setWalletAddress,} = HomeSlice.actions;
export default HomeSlice.reducer;
