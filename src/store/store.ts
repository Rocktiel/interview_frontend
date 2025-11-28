import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import authReducer from "./slices/authSlice";

import productCreationReducer from "./slices/productCreationSlice";

import { baseApi } from "../services/baseApi";

const persistConfig = {
  key: "auth",
  storage,
};
const persistProductConfig = {
  key: "productCreation",
  storage,
  // 🚨 productCreation slice'ı mutlaka buraya eklenmeli!
  whitelist: ["productCreation"],
};
const persistedAuthReducer = persistReducer(persistConfig, authReducer);

const persistedProductCreationReducer = persistReducer(
  persistProductConfig,
  productCreationReducer
);

export const store = configureStore({
  reducer: {
    auth: persistedAuthReducer,
    productCreation: persistedProductCreationReducer,
    [baseApi.reducerPath]: baseApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          "persist/PERSIST",
          "persist/REHYDRATE",
          "persist/REGISTER",
        ],
      },
    }).concat(baseApi.middleware),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
