import {
  createSlice,
  createAsyncThunk,
  createSelector,
} from "@reduxjs/toolkit";

export const fetchMenu = createAsyncThunk(
  "menu/fetchMenu",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch("http://localhost:5000/products");
      if (!response.ok) {
        throw new Error("Ошибка загрузки меню");
      }
      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  items: [],
  filteredItems: [],
  selectedCategory: "all",
  loading: false,
  error: null,
  searchQuery: "",
};

const menuSlice = createSlice({
  name: "menu",
  initialState,
  reducers: {
    setCategory: (state, action) => {
      state.selectedCategory = action.payload;
      if (action.payload === "all") {
        state.filteredItems = state.items;
      } else {
        state.filteredItems = state.items.filter(
          (item) => item.category === action.payload
        );
      }
    },
    sortItems: (state, action) => {
      const sortType = action.payload;
      const itemsCopy = [...state.filteredItems];

      switch (sortType) {
        case "price-asc":
          state.filteredItems = itemsCopy.sort((a, b) => a.price - b.price);
          break;
        case "price-desc":
          state.filteredItems = itemsCopy.sort((a, b) => b.price - a.price);
          break;
        case "name":
          state.filteredItems = itemsCopy.sort((a, b) =>
            a.name.localeCompare(b.name)
          );
          break;
        default:
          break;
      }
    },
    resetFilters: (state) => {
      state.selectedCategory = "all";
      state.searchQuery = "";
      state.filteredItems = state.items;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMenu.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMenu.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.filteredItems = action.payload;
      })
      .addCase(fetchMenu.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setCategory, sortItems, resetFilters, clearError } =
  menuSlice.actions;

export default menuSlice.reducer;

export const selectMenuItems = (state) => state.menu.items;
export const selectFilteredItems = (state) => state.menu.filteredItems;
export const selectSelectedCategory = (state) => state.menu.selectedCategory;
