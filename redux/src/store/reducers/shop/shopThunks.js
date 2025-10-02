import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const getProducts = createAsyncThunk(
  "shop/getProducts",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axios.get("https://fakestoreapi.com/products");
      return data;
    } catch (err) {
      return rejectWithValue(err.message || "Ошибка при получении продуктов");
    }
  }
);

export const addProduct = createAsyncThunk(
  "shop/addProduct",
  async (productData, { rejectWithValue }) => {
    try {
      const response = await axios.post("https://fakestoreapi.com/products", productData);
      console.log(response.data)
      return response.data;
    } catch (err) {
      return rejectWithValue(err.message || "Ошибка при добавлении продукта");
    }
  }
);
