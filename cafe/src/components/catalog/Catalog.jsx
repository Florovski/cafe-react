import React, { useEffect } from "react";
import { useMenu, useCart } from "./../hooks/useRedux";
import {
  fetchMenu,
  setCategory,
  sortItems,
  resetFilters,
  clearError,
} from "../../store/slices/menuSlice";
import { addToCart } from "../../store/slices/cartSlice";
import "./catalog.css";

export const Catalog = () => {
  const { items, loading, error, selectedCategory, dispatch: menuDispatch } = useMenu();
  const { dispatch: cartDispatch } = useCart();

  useEffect(() => {
    menuDispatch(fetchMenu());
  }, [menuDispatch]);

  useEffect(() => {
    return () => {
      menuDispatch(clearError());
    };
  }, [menuDispatch]);

  const handleCategoryChange = (category) => {
    menuDispatch(setCategory(category));
  };

  const handleSortChange = (e) => {
    menuDispatch(sortItems(e.target.value));
  };

  const handleResetFilters = () => {
    menuDispatch(resetFilters());
  };

  // ✅ НОВАЯ ФУНКЦИЯ - Добавление в корзину
  const handleAddToCart = (item) => {
    cartDispatch(addToCart(item));
    alert(`${item.name} добавлен в корзину!`);
  };

  if (loading) {
    return (
      <div className="catalog-loading">
        <div className="spinner"></div>
        <p>Загрузка меню...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="catalog-error">
        <p>Ошибка: {error}</p>
        <button onClick={() => menuDispatch(fetchMenu())}>
          Попробовать снова
        </button>
      </div>
    );
  }

  return (
    <div className="catalog-page">
      <div className="catalog-header">
        <h1>Меню кафе</h1>
      </div>

      <div className="catalog-filters">
        <div className="category-buttons">
          <button
            onClick={() => handleCategoryChange("all")}
            className={selectedCategory === "all" ? "active" : ""}
          >
            Все
          </button>
          <button
            onClick={() => handleCategoryChange("coffee")}
            className={selectedCategory === "coffee" ? "active" : ""}
          >
            Кофе
          </button>
          <button
            onClick={() => handleCategoryChange("dessert")}
            className={selectedCategory === "dessert" ? "active" : ""}
          >
            Десерты
          </button>
          <button
            onClick={() => handleCategoryChange("food")}
            className={selectedCategory === "food" ? "active" : ""}
          >
            Еда
          </button>
        </div>

        <div className="sort-controls">
          <select onChange={handleSortChange} defaultValue="">
            <option value="" disabled>
              Сортировка
            </option>
            <option value="price-asc">Цена: по возрастанию</option>
            <option value="price-desc">Цена: по убыванию</option>
            <option value="name">По названию</option>
          </select>
          <button onClick={handleResetFilters}>Сбросить фильтры</button>
        </div>
      </div>

      <div className="catalog-grid">
        {items.length === 0 ? (
          <div className="empty-catalog">
            <p>Товары не найдены</p>
          </div>
        ) : (
          items.map((item) => (
            <div key={item.id} className="menu-card">
              <div className="menu-card-image">
                <img src={item.image} alt={item.name} />
              </div>
              <div className="menu-card-content">
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <div className="menu-card-footer">
                  <span className="price">{item.price} ₽</span>
                  {/* ✅ НОВАЯ КНОПКА - В корзину */}
                  <button 
                    className="add-to-cart-btn"
                    onClick={() => handleAddToCart(item)}
                  >
                    В корзину
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
export default Catalog;