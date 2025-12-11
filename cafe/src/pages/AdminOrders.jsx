import React, { useEffect } from 'react';
import { useOrders } from '../components/hooks/useRedux';
import {
  fetchOrders,
  updateOrderStatus,
  deleteOrder,
  filterByStatus,
  clearMessages,
} from '../store/slices/ordersSlice';
import '../assets/styles/catalog/AdminOrders.css';

const AdminOrders = () => {
  const {
    items,
    loading,
    error,
    successMessage,
    selectedStatus,
    dispatch,
  } = useOrders();

  // Загружаем заказы при монтировании
  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  // Автоматическая перезагрузка при успешном действии
  useEffect(() => {
    if (successMessage) {
      dispatch(fetchOrders());
      setTimeout(() => {
        dispatch(clearMessages());
      }, 3000);
    }
  }, [successMessage, dispatch]);

  // Обработчик изменения статуса
  const handleStatusChange = (orderId, newStatus) => {
    dispatch(updateOrderStatus({ orderId, status: newStatus }));
  };

  // Обработчик удаления заказа
  const handleDelete = (orderId) => {
    if (window.confirm('Удалить этот заказ?')) {
      dispatch(deleteOrder(orderId)).then(() => {
        dispatch(fetchOrders());
      });
    }
  };

  // Обработчик фильтрации
  const handleFilterChange = (status) => {
    dispatch(filterByStatus(status));
  };

  // Форматирование даты
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  // Статусы заказов
  const statuses = {
    pending: 'Ожидает',
    processing: 'В обработке',
    completed: 'Выполнен',
    cancelled: 'Отменён',
  };

  if (loading && items.length === 0) {
    return (
      <div className="admin-orders-page">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Загрузка заказов...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-orders-page">
      {/* Заголовок */}
      <div className="orders-header">
        <h1>История заказов</h1>
        <button onClick={() => dispatch(fetchOrders())} className="btn-refresh">
          Обновить
        </button>
      </div>

      {/* Уведомления */}
      {error && (
        <div className="alert alert-error">
          {error}
          <button onClick={() => dispatch(clearMessages())}>×</button>
        </div>
      )}

      {successMessage && (
        <div className="alert alert-success">
          {successMessage}
          <button onClick={() => dispatch(clearMessages())}>×</button>
        </div>
      )}

      {/* Фильтры по статусу */}
      <div className="orders-filters">
        <button
          onClick={() => handleFilterChange('all')}
          className={selectedStatus === 'all' ? 'active' : ''}
        >
          Все ({items.length})
        </button>
        <button
          onClick={() => handleFilterChange('pending')}
          className={selectedStatus === 'pending' ? 'active' : ''}
        >
          Ожидают
        </button>
        <button
          onClick={() => handleFilterChange('processing')}
          className={selectedStatus === 'processing' ? 'active' : ''}
        >
          В обработке
        </button>
        <button
          onClick={() => handleFilterChange('completed')}
          className={selectedStatus === 'completed' ? 'active' : ''}
        >
          Выполнены
        </button>
        <button
          onClick={() => handleFilterChange('cancelled')}
          className={selectedStatus === 'cancelled' ? 'active' : ''}
        >
          Отменены
        </button>
      </div>

      {/* Список заказов */}
      {items.length === 0 ? (
        <div className="empty-orders">
          <p>Заказов пока нет</p>
        </div>
      ) : (
        <div className="orders-list">
          {items.map((order) => (
            <div key={order.id} className="order-card">
              {/* Шапка заказа */}
              <div className="order-header">
                <div className="order-id">
                  <strong>Заказ #{order.id}</strong>
                  <span className="order-date">
                    {formatDate(order.createdAt)}
                  </span>
                </div>

                <div className="order-status">
                  <select
                    value={order.status}
                    onChange={(e) =>
                      handleStatusChange(order.id, e.target.value)
                    }
                    className={`status-select status-${order.status}`}
                  >
                    {Object.entries(statuses).map(([key, label]) => (
                      <option key={key} value={key}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Информация о клиенте */}
              <div className="order-customer">
                <h4>Клиент:</h4>
                <p><strong>Имя:</strong> {order.customerInfo.name}</p>
                <p><strong>Телефон:</strong> {order.customerInfo.phone}</p>
                {order.customerInfo.email && (
                  <p><strong>Email:</strong> {order.customerInfo.email}</p>
                )}
                <p><strong>Адрес:</strong> {order.customerInfo.address}</p>
                {order.customerInfo.comment && (
                  <p><strong>Комментарий:</strong> {order.customerInfo.comment}</p>
                )}
              </div>

              {/* Товары в заказе */}
              <div className="order-items">
                <h4>Товары:</h4>
                <table>
                  <thead>
                    <tr>
                      <th>Название</th>
                      <th>Цена</th>
                      <th>Количество</th>
                      <th>Сумма</th>
                    </tr>
                  </thead>
                  <tbody>
                    {order.items.map((item, index) => (
                      <tr key={index}>
                        <td>{item.name}</td>
                        <td>{item.price} ₽</td>
                        <td>{item.quantity}</td>
                        <td>{item.price * item.quantity} ₽</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Итого */}
              <div className="order-total">
                <div className="total-row">
                  <span>Товаров:</span>
                  <span>{order.totalQuantity} шт.</span>
                </div>
                <div className="total-row total-price">
                  <strong>Итого:</strong>
                  <strong>{order.totalPrice} ₽</strong>
                </div>
              </div>

              {/* Действия */}
              <div className="order-actions">
                <button
                  onClick={() => handleDelete(order.id)}
                  className="btn-delete"
                >
                  Удалить заказ
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
