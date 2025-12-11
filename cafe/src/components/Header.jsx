import React from 'react';
import { Link } from 'react-router-dom';
import CartIcon from './catalog/CartIcon';

function Header() {
  return (
    <>
      <input type="checkbox" id="burger-toggle" className="burger-toggle" />
      <label htmlFor="burger-toggle" className="burger-icon">&#9776;</label>

      <nav className="mobile-menu">
        <Link to='/'>Главная</Link>
        <Link to='/catalog'>Каталог</Link>
        <Link to='/registration'>Вход</Link>
        <Link to='/about'>О нас</Link>
        <Link to='/cart'>Корзина</Link>
      </nav>

      <header className="header">
        <nav className="header-nav">
          <Link to='/'>Главная</Link>
          <span>|</span>
          <Link to='/catalog'>Каталог</Link>
          <span>|</span>
          <Link to='/registration'>Вход</Link>
          <span>|</span>
          <Link to='/about'>О нас</Link>
        </nav>

        {/* корзина справа, но всё вместе по центру контейнера */}
        <div className="header-cart">
          <CartIcon />
        </div>
      </header>
    </>
  );
}

export default Header;
