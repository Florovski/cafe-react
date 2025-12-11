import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../components/hooks/useRedux';
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
  submitOrder,
  resetOrderStatus,
} from '../store/slices/cartSlice';
import '../assets/styles/catalog/Cart.css';

const Cart = () => {
  const navigate = useNavigate();
  const {
    items,
    totalQuantity,
    totalPrice,
    loading,
    orderSuccess,
    lastOrderId,
    dispatch,
  } = useCart();

  // Состояние формы заказа
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    comment: '',
  });

  const [showOrderForm, setShowOrderForm] = useState(false);

  // Обработчик изменения полей формы
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomerInfo((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Обработчик увеличения количества
  const handleIncrease = (id) => {
    dispatch(increaseQuantity(id));
  };

  // Обработчик уменьшения количества
  const handleDecrease = (id) => {
    dispatch(decreaseQuantity(id));
  };

  // Обработчик удаления товара
  const handleRemove = (id) => {
    if (window.confirm('Удалить товар из корзины?')) {
      dispatch(removeFromCart(id));
    }
  };

  // Обработчик очистки корзины
  const handleClearCart = () => {
    if (window.confirm('Очистить всю корзину?')) {
      dispatch(clearCart());
    }
  };

  // Переход к форме заказа
  const handleProceedToOrder = () => {
    setShowOrderForm(true);
  };

  // Отправка заказа
  const handleSubmitOrder = (e) => {
    e.preventDefault();

    // Формируем данные заказа
    const orderData = {
      customerInfo,
      items: items.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      totalQuantity,
      totalPrice,
      status: 'pending', // Статус: pending, processing, completed, cancelled
      createdAt: new Date().toISOString(),
    };

    // Отправляем заказ на сервер
    dispatch(submitOrder(orderData));
  };

  // Если заказ успешно оформлен
  if (orderSuccess) {
    return (
      <div className="cart-page">
        <div className="order-success">
          <div className="success-icon">✓</div>
          <h2>Заказ успешно оформлен!</h2>
          <p>Номер вашего заказа: <strong>#{lastOrderId}</strong></p>
          <p>Мы свяжемся с вами в ближайшее время.</p>
          <div className="success-actions">
            <button
              onClick={() => {
                dispatch(resetOrderStatus());
                navigate('/catalog');
              }}
              className="btn-primary"
            >
              Вернуться в каталог
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Если корзина пуста
  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="empty-cart">
          <h2>Корзина пуста</h2>
          <p>Добавьте товары из каталога</p>
          <button onClick={() => navigate('/catalog')} className="btn-primary">
            Перейти в каталог
          </button>
        </div>
      </div>
    );
  }

  // Если показываем форму заказа
  if (showOrderForm) {
    return (
      <div className="cart-page">
        <div className="order-form-container">
          <h2>Оформление заказа</h2>

          {/* Сводка заказа */}
          <div className="order-summary">
            <h3>Ваш заказ</h3>
            <div className="order-items-list">
              {items.map((item) => (
                <div key={item.id} className="order-item-row">
                  <span>{item.name} × {item.quantity}</span>
                  <span>{item.price * item.quantity} ₽</span>
                </div>
              ))}
            </div>
            <div className="order-total">
              <strong>Итого:</strong>
              <strong>{totalPrice} ₽</strong>
            </div>
          </div>

          {/* Форма данных клиента */}
          <form onSubmit={handleSubmitOrder} className="customer-form">
            <h3>Контактные данные</h3>

            <div className="form-group">
              <label>Имя *</label>
              <input
                type="text"
                name="name"
                value={customerInfo.name}
                onChange={handleInputChange}
                required
                placeholder="Ваше имя"
              />
            </div>

            <div className="form-group">
              <label>Телефон *</label>
              <input
                type="tel"
                name="phone"
                value={customerInfo.phone}
                onChange={handleInputChange}
                required
                placeholder="+7 (999) 123-45-67"
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={customerInfo.email}
                onChange={handleInputChange}
                placeholder="example@mail.com"
              />
            </div>

            <div className="form-group">
              <label>Адрес доставки *</label>
              <input
                type="text"
                name="address"
                value={customerInfo.address}
                onChange={handleInputChange}
                required
                placeholder="Улица, дом, квартира"
              />
            </div>

            <div className="form-group">
              <label>Комментарий к заказу</label>
              <textarea
                name="comment"
                value={customerInfo.comment}
                onChange={handleInputChange}
                rows="3"
                placeholder="Дополнительные пожелания"
              />
            </div>

            <div className="form-actions">
              <button
                type="button"
                onClick={() => setShowOrderForm(false)}
                className="btn-secondary"
              >
                Назад к корзине
              </button>
              <button
                type="submit"
                className="btn-primary"
                disabled={loading}
              >
                {loading ? 'Оформление...' : 'Подтвердить заказ'}
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // Основной вид корзины
  return (
    <div className="cart-page">
      <div className="cart-header">
        <h1>Корзина</h1>
        <button onClick={handleClearCart} className="btn-clear">
          Очистить корзину
        </button>
      </div>

      <div className="cart-content">
        {/* Список товаров */}
        <div className="cart-items">
          {items.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-image">
                <img src={item.image} alt={item.name} />
              </div>

              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <p className="cart-item-category">{item.category}</p>
                <p className="cart-item-price">{item.price} ₽</p>
              </div>

              <div className="cart-item-controls">
                <div className="quantity-controls">
                  <button
                    onClick={() => handleDecrease(item.id)}
                    className="qty-btn"
                  >
                    -
                  </button>
                  <span className="quantity">{item.quantity}</span>
                  <button
                    onClick={() => handleIncrease(item.id)}
                    className="qty-btn"
                  >
                    +
                  </button>
                </div>

                <p className="item-total">
                  {item.price * item.quantity} ₽
                </p>

                <button
                  onClick={() => handleRemove(item.id)}
                  className="btn-remove"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Итоговая сумма */}
        <div className="cart-summary">
          <h3>Итого</h3>
          <div className="summary-row">
            <span>Товаров:</span>
            <span>{totalQuantity} шт.</span>
          </div>
          <div className="summary-row total">
            <strong>Сумма:</strong>
            <strong>{totalPrice} ₽</strong>
          </div>

          <button
            onClick={handleProceedToOrder}
            className="btn-checkout"
          >
            Оформить заказ
          </button>

          <button
            onClick={() => navigate('/catalog')}
            className="btn-continue"
          >
            Продолжить покупки
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
