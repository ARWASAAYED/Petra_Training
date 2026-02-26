import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isAuthenticated: false,
  user: null,
  role: null,
  token: null,
  loading: false,
  error: null,
};

// Helper function to save auth to localStorage
const saveAuthToLocalStorage = (auth) => {
  localStorage.setItem(
    "auth",
    JSON.stringify({
      isAuthenticated: auth.isAuthenticated,
      user: auth.user,
      role: auth.role,
      token: auth.token,
    }),
  );
};

// Helper function to get auth from localStorage
const getAuthFromLocalStorage = () => {
  try {
    const auth = localStorage.getItem("auth");
    return auth ? JSON.parse(auth) : null;
  } catch (error) {
    console.error("Failed to parse auth from localStorage:", error);
    return null;
  }
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.role = action.payload.role;
      state.token = action.payload.token;
      state.loading = false;
      state.error = null;
      saveAuthToLocalStorage(state);
    },
    loginFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.role = null;
      state.token = null;
      state.loading = false;
      state.error = null;
      localStorage.removeItem("auth");
    },
    restoreAuth: (state, action) => {
      const savedAuth = action.payload;
      if (savedAuth) {
        state.isAuthenticated = savedAuth.isAuthenticated;
        state.user = savedAuth.user;
        state.role = savedAuth.role;
        state.token = savedAuth.token;
      }
    },
  },
});

export const { loginStart, loginSuccess, loginFailure, logout, restoreAuth } =
  authSlice.actions;
export { getAuthFromLocalStorage };

export default authSlice.reducer;
