import React from "react";
import { Route, Routes } from "react-router-dom";
import { Landing } from "./pages/landing";
import { Catalogg } from "./pages/catalog";
import { News } from "./pages/about";
import { Regi } from "./pages/registration";
import { Auth } from "./pages/Authorization";
import { Acc } from "./pages/account";
import Admin from "./pages/Admin";
import AdminLogin from "./pages/AdminLogin";
import AdminOrders from "./pages/AdminOrders";      // ← Добавили
import Cart from "./pages/Cart";                     // ← Добавили
import ProtectedRoute from "./components/ProtectedRoute";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Публичные роуты */}
      <Route path="/" element={<Landing />} />
      <Route path="/catalog" element={<Catalogg />} />
      <Route path="/news" element={<News />} />
      <Route path="/registration" element={<Regi />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/account" element={<Acc />} />
      <Route path="/cart" element={<Cart />} />        {/* ← Добавили корзину */}

      {/* Страница входа в админку - доступна всем */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Защищенные роуты - используем Outlet */}
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin/orders" element={<AdminOrders />} />  {/* ← Добавили заказы */}
      </Route>
    </Routes>
  );
};

export default AppRoutes;
