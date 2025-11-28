import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { z } from "zod";
import type { ProductSchema } from "../../types/schemas/productSchema";

export type ProductCreationData = z.infer<typeof ProductSchema>;

interface ProductCreationState {
  currentStep: number;
  data: Partial<ProductCreationData>;
}

const initialState: ProductCreationState = {
  currentStep: 1,

  data: {
    name: "",
    description: "",
    categoryId: 0,
    price: 0,
    discount: 0,
    currency: "USD",
  },
};

const productCreationSlice = createSlice({
  name: "productCreation",
  initialState,
  reducers: {
    // Adım 1 verilerini kaydet
    saveStepOne: (
      state,
      action: PayloadAction<Partial<ProductCreationData>>
    ) => {
      state.data = { ...state.data, ...action.payload };
      state.currentStep = 2;
    },
    // Adım 2 verilerini kaydet
    saveStepTwo: (
      state,
      action: PayloadAction<Partial<ProductCreationData>>
    ) => {
      state.data = { ...state.data, ...action.payload };
      state.currentStep = 3;
    },
    // Adım 3 (Final) sonrası state'i sıfırla
    resetCreation: (state) => {
      state.currentStep = 1;
      state.data = initialState.data;
    },
    // Adım değiştirme (Geri butonu için)
    goToStep: (state, action: PayloadAction<number>) => {
      state.currentStep = action.payload;
    },
  },
});

export const { saveStepOne, saveStepTwo, resetCreation, goToStep } =
  productCreationSlice.actions;

export default productCreationSlice.reducer;
