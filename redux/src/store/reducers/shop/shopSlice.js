import { createSlice } from "@reduxjs/toolkit";
import { useSelector } from "react-redux";
import { getProducts, addProduct } from "./shopThunks"; 


const initialState = {
  products: [],
  loading: false,
  error: null,
};


const shopSlice = createSlice({
  name: "shop",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
  
      .addCase(getProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(getProducts.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.products = payload;
      })
      .addCase(getProducts.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
      })

      
      .addCase(addProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addProduct.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.products.push(payload);
      })
      .addCase(addProduct.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
      });
  },
});


export const useShop = () => useSelector((state) => state.shop);


export default shopSlice.reducer;
