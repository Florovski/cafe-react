import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

/**
 * ========================================
 * АСИНХРОННЫЕ ОПЕРАЦИИ (Thunks)
 * ========================================
 */

// Загрузка всех заказов
export const fetchOrders = createAsyncThunk(
  'orders/fetchOrders',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('http://localhost:5000/orders?_sort=id&_order=desc');
      if (!response.ok) {
        throw new Error('Ошибка загрузки заказов');
      }
      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Обновление статуса заказа
export const updateOrderStatus = createAsyncThunk(
  'orders/updateOrderStatus',
  async ({ orderId, status }, { rejectWithValue }) => {
    try {
      const response = await fetch(`http://localhost:5000/orders/${orderId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });
      
      if (!response.ok) {
        throw new Error('Ошибка обновления статуса');
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Удаление заказа
export const deleteOrder = createAsyncThunk(
  'orders/deleteOrder',
  async (orderId, { rejectWithValue }) => {
    try {
      const response = await fetch(`http://localhost:5000/orders/${orderId}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error('Ошибка удаления заказа');
      }
      
      return orderId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/**
 * ========================================
 * НАЧАЛЬНОЕ СОСТОЯНИЕ
 * ========================================
 */
const initialState = {
  items: [],
  filteredItems: [],
  selectedStatus: 'all',
  loading: false,
  error: null,
  successMessage: null,
};

/**
 * ========================================
 * SLICE С REDUCERS
 * ========================================
 */
const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    // Фильтрация по статусу
    filterByStatus: (state, action) => {
      state.selectedStatus = action.payload;
      if (action.payload === 'all') {
        state.filteredItems = state.items;
      } else {
        state.filteredItems = state.items.filter(
          (order) => order.status === action.payload
        );
      }
    },

    // Очистка сообщений
    clearMessages: (state) => {
      state.error = null;
      state.successMessage = null;
    },
  },

  /**
   * ========================================
   * ОБРАБОТКА АСИНХРОННЫХ ОПЕРАЦИЙ
   * ========================================
   */
  extraReducers: (builder) => {
    builder
      // Загрузка заказов
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.filteredItems = action.payload;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Обновление статуса
      .addCase(updateOrderStatus.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        state.loading = false;
        state.successMessage = 'Статус заказа обновлён';
        
        // Обновляем заказ в списке
        const index = state.items.findIndex((order) => order.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(updateOrderStatus.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Удаление заказа
      .addCase(deleteOrder.fulfilled, (state, action) => {
        state.successMessage = 'Заказ удалён';
        state.items = state.items.filter((order) => order.id !== action.payload);
        state.filteredItems = state.filteredItems.filter((order) => order.id !== action.payload);
      });
  },
});

/**
 * ========================================
 * ЭКСПОРТ
 * ========================================
 */
export const { filterByStatus, clearMessages } = ordersSlice.actions;
export default ordersSlice.reducer;

export const selectAllOrders = (state) => state.orders.items;
export const selectFilteredOrders = (state) => state.orders.filteredItems;
export const selectOrdersLoading = (state) => state.orders.loading;
