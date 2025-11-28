import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../store";

// State yapısının tipi
interface AuthState {
  token: string | null;
  isAuthenticated: boolean;
  userEmail: string | null;
}

// Başlangıç durumu
const initialState: AuthState = {
  token: null,
  isAuthenticated: false,
  userEmail: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // Giriş başarılı olduğunda çağrılır
    setCredentials: (
      state,
      action: PayloadAction<{ token: string; email: string }>
    ) => {
      state.token = action.payload.token;
      state.userEmail = action.payload.email;
      state.isAuthenticated = true;
    },
    // Çıkış yapıldığında çağrılır
    logOut: (state) => {
      state.token = null;
      state.userEmail = null;
      state.isAuthenticated = false;
    },
  },
});

export const { setCredentials, logOut } = authSlice.actions;

export default authSlice.reducer;

export const selectIsAuthenticated = (state: RootState) =>
  state.auth.isAuthenticated;
