import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { restoreSession } from "./store/slices/authSlice";
import AppRoutes from "./routs"; // Импортируйте ваш файл роутов
import "./App.css";

function App() {
  const dispatch = useDispatch();

  // Восстанавливаем сессию при загрузке приложения
  useEffect(() => {
    dispatch(restoreSession());
  }, [dispatch]);

  return (
    <div className="App">
      <AppRoutes />
    </div>
  );
}

export default App;
