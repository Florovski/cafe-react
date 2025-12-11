import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const loginAdmin = createAsyncThunk(
  "auth/loginAdmin",
  async ({ username, password }, { rejectWithValue }) => {
    try {

      await new Promise((resolve) => setTimeout(resolve, 500));


      if (username === "admin" && password === "admin123") {
        const adminData = {
          id: 1,
          username: "admin",
          role: "admin",
          token: "fake-jwt-token-" + Date.now(),
        };

        localStorage.setItem("adminToken", adminData.token);
        localStorage.setItem("adminUser", JSON.stringify(adminData));

        return adminData;
      } else {
        throw new Error("Неверный логин или пароль");
      }
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);


export const logoutAdmin = createAsyncThunk("auth/logoutAdmin", async () => {

  localStorage.removeItem("adminToken");
  localStorage.removeItem("adminUser");
  return null;
});

const getUserFromStorage = () => {
  const token = localStorage.getItem("adminToken");
  const user = localStorage.getItem("adminUser");

  if (token && user) {
    try {
      return JSON.parse(user);
    } catch (error) {
      return null;
    }
  }
  return null;
};

const initialState = {
  user: getUserFromStorage(), 
  token: localStorage.getItem("adminToken"),
  isAuthenticated: !!localStorage.getItem("adminToken"),
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },

    restoreSession: (state) => {
      const user = getUserFromStorage();
      const token = localStorage.getItem("adminToken");

      if (user && token) {
        state.user = user;
        state.token = token;
        state.isAuthenticated = true;
      }
    },
  },
  extraReducers: (builder) => {
    builder

      .addCase(loginAdmin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginAdmin.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.token = action.payload.token;
        state.isAuthenticated = true;
      })
      .addCase(loginAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.isAuthenticated = false;
      })

      .addCase(logoutAdmin.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.error = null;
      });
  },
});

export const { clearError, restoreSession } = authSlice.actions;

export default authSlice.reducer;

export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectUser = (state) => state.auth.user;
export const selectAuthLoading = (state) => state.auth.loading;
export const selectAuthError = (state) => state.auth.error;
