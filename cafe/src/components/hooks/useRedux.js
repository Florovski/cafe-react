import { useDispatch, useSelector } from 'react-redux';

export const useAppDispatch = () => useDispatch();
export const useAppSelector = useSelector;

// Существующие хуки
export const useMenu = () => {
  const dispatch = useAppDispatch();
  const menu = useAppSelector((state) => state.menu);
  
  return {
    items: menu.filteredItems,
    allItems: menu.items,
    loading: menu.loading,
    error: menu.error,
    selectedCategory: menu.selectedCategory,
    dispatch,
  };
};

export const useAdmin = () => {
  const dispatch = useAppDispatch();
  const admin = useAppSelector((state) => state.admin);
  
  return {
    orders: admin.orders,
    statistics: admin.statistics,
    loading: admin.loading,
    error: admin.error,
    successMessage: admin.successMessage,
    dispatch,
  };
};

// ✅ НОВЫЙ ХУК ДЛЯ КОРЗИНЫ
export const useCart = () => {
  const dispatch = useAppDispatch();
  const cart = useAppSelector((state) => state.cart);
  
  return {
    items: cart.items,
    totalQuantity: cart.totalQuantity,
    totalPrice: cart.totalPrice,
    loading: cart.loading,
    error: cart.error,
    orderSuccess: cart.orderSuccess,
    lastOrderId: cart.lastOrderId,
    dispatch,
  };
};

// ✅ НОВЫЙ ХУК ДЛЯ ЗАКАЗОВ
export const useOrders = () => {
  const dispatch = useAppDispatch();
  const orders = useAppSelector((state) => state.orders);
  
  return {
    items: orders.filteredItems,
    allItems: orders.items,
    loading: orders.loading,
    error: orders.error,
    successMessage: orders.successMessage,
    selectedStatus: orders.selectedStatus,
    dispatch,
  };
};
