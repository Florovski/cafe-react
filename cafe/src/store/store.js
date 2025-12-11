import { configureStore } from '@reduxjs/toolkit';
import menuReducer from './slices/menuSlice';
import adminReducer from './slices/adminSlice';
import authReducer from './slices/authSlice';
import cartReducer from './slices/cartSlice';      // ← Убедитесь, что импортирован
import ordersReducer from './slices/ordersSlice';  // ← Добавили

export const store = configureStore({
  reducer: {
    menu: menuReducer,
    admin: adminReducer,
    auth: authReducer,
    cart: cartReducer,      // ← Добавлен
    orders: ordersReducer,  // ← Добавлен
  },
  devTools: process.env.NODE_ENV !== 'production',
});

export const RootState = store.getState;
export const AppDispatch = store.dispatch;
