import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

/**
 * ========================================
 * АСИНХРОННЫЕ ОПЕРАЦИИ (Thunks)
 * ========================================
 */

// Отправка заказа на сервер
export const submitOrder = createAsyncThunk(
  'cart/submitOrder',
  async (orderData, { rejectWithValue }) => {
    try {
      const response = await fetch('http://localhost:5000/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });
      
      if (!response.ok) {
        throw new Error('Ошибка оформления заказа');
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

/**
 * Загрузка корзины из localStorage при инициализации
 */
const loadCartFromStorage = () => {
  try {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      return JSON.parse(savedCart);
    }
  } catch (error) {
    console.error('Ошибка загрузки корзины из localStorage:', error);
  }
  return [];
};

/**
 * Сохранение корзины в localStorage
 */
const saveCartToStorage = (cartItems) => {
  try {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  } catch (error) {
    console.error('Ошибка сохранения корзины в localStorage:', error);
  }
};

/**
 * ========================================
 * НАЧАЛЬНОЕ СОСТОЯНИЕ
 * ========================================
 */
const initialState = {
  items: loadCartFromStorage(),  // Загружаем из localStorage
  totalQuantity: 0,
  totalPrice: 0,
  loading: false,
  error: null,
  orderSuccess: false,
  lastOrderId: null,
};

/**
 * Вычисление общей суммы и количества
 */
const calculateTotals = (state) => {
  let totalQuantity = 0;
  let totalPrice = 0;

  state.items.forEach((item) => {
    totalQuantity += item.quantity;
    totalPrice += item.price * item.quantity;
  });

  state.totalQuantity = totalQuantity;
  state.totalPrice = totalPrice;
};

/**
 * ========================================
 * SLICE С REDUCERS
 * ========================================
 */
const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Добавление товара в корзину
    addToCart: (state, action) => {
      const newItem = action.payload;
      const existingItem = state.items.find((item) => item.id === newItem.id);

      if (existingItem) {
        // Если товар уже в корзине, увеличиваем количество
        existingItem.quantity++;
      } else {
        // Добавляем новый товар
        state.items.push({
          id: newItem.id,
          name: newItem.name,
          price: newItem.price,
          image: newItem.image,
          category: newItem.category,
          quantity: 1,
        });
      }

      calculateTotals(state);
      saveCartToStorage(state.items);
    },

    // Удаление товара из корзины
    removeFromCart: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter((item) => item.id !== id);
      
      calculateTotals(state);
      saveCartToStorage(state.items);
    },

    // Увеличение количества товара
    increaseQuantity: (state, action) => {
      const id = action.payload;
      const item = state.items.find((item) => item.id === id);
      
      if (item) {
        item.quantity++;
        calculateTotals(state);
        saveCartToStorage(state.items);
      }
    },

    // Уменьшение количества товара
    decreaseQuantity: (state, action) => {
      const id = action.payload;
      const item = state.items.find((item) => item.id === id);
      
      if (item && item.quantity > 1) {
        item.quantity--;
        calculateTotals(state);
        saveCartToStorage(state.items);
      }
    },

    // Очистка корзины
    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalPrice = 0;
      localStorage.removeItem('cart');
    },

    // Сброс статуса заказа
    resetOrderStatus: (state) => {
      state.orderSuccess = false;
      state.lastOrderId = null;
      state.error = null;
    },
  },

  /**
   * ========================================
   * ОБРАБОТКА АСИНХРОННЫХ ОПЕРАЦИЙ
   * ========================================
   */
  extraReducers: (builder) => {
    builder
      // Оформление заказа
      .addCase(submitOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.orderSuccess = false;
      })
      .addCase(submitOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.orderSuccess = true;
        state.lastOrderId = action.payload.id;
        
        // Очищаем корзину после успешного оформления
        state.items = [];
        state.totalQuantity = 0;
        state.totalPrice = 0;
        localStorage.removeItem('cart');
      })
      .addCase(submitOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.orderSuccess = false;
      });
  },
});

/**
 * ========================================
 * ЭКСПОРТ ACTIONS
 * ========================================
 */
export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
  resetOrderStatus,
} = cartSlice.actions;

export default cartSlice.reducer;

/**
 * ========================================
 * СЕЛЕКТОРЫ
 * ========================================
 */
export const selectCartItems = (state) => state.cart.items;
export const selectCartTotalQuantity = (state) => state.cart.totalQuantity;
export const selectCartTotalPrice = (state) => state.cart.totalPrice;
export const selectCartLoading = (state) => state.cart.loading;
export const selectOrderSuccess = (state) => state.cart.orderSuccess;
