import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useAdmin, useAppDispatch, useAppSelector } from "../components/hooks/useRedux";  // ← Исправили импорт
import {
  addMenuItem,
  updateMenuItem,
  deleteMenuItem,
  clearMessages,
} from "../store/slices/adminSlice";
import { logoutAdmin, selectUser } from "../store/slices/authSlice";
import { fetchMenu } from "../store/slices/menuSlice";
import '../assets/styles/catalog/Admin.css';

const AdminPage = () => {
  const navigate = useNavigate();
  const { loading, error, successMessage } = useAdmin();
  const menuItems = useAppSelector((state) => state.menu.items);
  const currentUser = useSelector(selectUser);
  const dispatch = useAppDispatch();  // ← Используем хук

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "coffee",
    image: "",
  });

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    dispatch(fetchMenu());
  }, [dispatch]);

  useEffect(() => {
    if (successMessage) {
      dispatch(fetchMenu());
      setFormData({
        name: "",
        description: "",
        price: "",
        category: "coffee",
        image: "",
      });
      setEditingId(null);
      setTimeout(() => {
        dispatch(clearMessages());
      }, 3000);
    }
  }, [successMessage, dispatch]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const menuItem = {
      ...formData,
      price: parseFloat(formData.price),
    };

    if (editingId) {
      dispatch(updateMenuItem({ id: editingId, updates: menuItem }));
    } else {
      dispatch(addMenuItem(menuItem));
    }
  };

  const handleEdit = (item) => {
    setFormData({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
      category: item.category,
      image: item.image,
    });
    setEditingId(item.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Вы уверены, что хотите удалить это блюдо?")) {
      dispatch(deleteMenuItem(id)).then(() => {
        dispatch(fetchMenu());
      });
    }
  };

  const handleCancelEdit = () => {
    setFormData({
      name: "",
      description: "",
      price: "",
      category: "coffee",
      image: "",
    });
    setEditingId(null);
  };

  const handleLogout = () => {
    if (window.confirm("Вы уверены, что хотите выйти?")) {
      dispatch(logoutAdmin());
      navigate("/admin/login");
    }
  };

  return (
    <div className="admin-page">
      {/* Шапка с навигацией */}
      <div className="admin-header">
        <div>
          <h1>Панель администратора</h1>
          {/* ✅ НАВИГАЦИЯ */}
          <div className="admin-nav">
            <Link to="/admin" className="admin-nav-link active">
              Меню
            </Link>
            <Link to="/admin/orders" className="admin-nav-link">
              Заказы
            </Link>
          </div>
        </div>
        <div className="admin-user-info">
          <span>👤 {currentUser?.username}</span>
          <button onClick={handleLogout} className="logout-button">
            Выйти
          </button>
        </div>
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

      {/* Форма */}
      <div className="admin-form">
        <h2>{editingId ? "Редактировать блюдо" : "Добавить новое блюдо"}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Название:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Описание:</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Цена (₽):</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              step="0.01"
              min="0"
              required
            />
          </div>

          <div className="form-group">
            <label>Категория:</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
            >
              <option value="coffee">Кофе</option>
              <option value="dessert">Десерты</option>
              <option value="food">Еда</option>
            </select>
          </div>

          <div className="form-group">
            <label>URL изображения:</label>
            <input
              type="text"
              name="image"
              value={formData.image}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-actions">
            <button type="submit" disabled={loading}>
              {loading
                ? "Сохранение..."
                : editingId
                ? "Обновить"
                : "Добавить"}
            </button>
            {editingId && (
              <button type="button" onClick={handleCancelEdit}>
                Отмена
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Таблица */}
      <div className="menu-list">
        <h2>Текущее меню ({menuItems.length} товаров)</h2>
        <table>
          <thead>
            <tr>
              <th>Изображение</th>
              <th>Название</th>
              <th>Описание</th>
              <th>Цена</th>
              <th>Категория</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {menuItems.map((item) => (
              <tr key={item.id}>
                <td>
                  <img src={item.image} alt={item.name} width="60" />
                </td>
                <td>{item.name}</td>
                <td>{item.description}</td>
                <td>{item.price} ₽</td>
                <td>{item.category}</td>
                <td>
                  <button onClick={() => handleEdit(item)}>
                    Редактировать
                  </button>
                  <button onClick={() => handleDelete(item.id)}>
                    Удалить
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPage;
