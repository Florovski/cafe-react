import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate } from 'react-router-dom';
import TextInput from '../inputs/TextInput';
import { useAuth } from '../context/AuthContext';
import '../../assets/styles/Authorization/Authorization.css';

const schema = yup.object().shape({
  login: yup.string().email('Неверный формат email').required('Email обязателен'),
  password: yup.string().min(5, 'Минимум 5 символов').required('Пароль обязателен'),
});

const AuthorizationForm = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    const mockUser = {
      email: data.login,
      role: data.login === 'admin@cafe.ru' ? 'admin' : 'user'
    };
    login(mockUser);
    reset();
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h1>Авторизация</h1>
        
        <form onSubmit={handleSubmit(onSubmit)}>
          <TextInput
            label="Email"
            name="login"
            type="email"
            register={register}
            errors={errors}
            placeholder="Введите email"
          />
          
          <TextInput
            label="Пароль"
            name="password"
            type="password"
            register={register}
            errors={errors}
            placeholder="Введите пароль"
          />
          
          <button type="submit" className="btn-login">Войти</button>
          
          <button 
            type="button" 
            className="btn-reg"
            onClick={() => navigate('/registration')}
          >
            Регистрация
          </button>
        </form>
        
        <p className="hint">Для админа: admin@cafe.ru (пароль: 12345)</p>
      </div>
    </div>
  );
};

export default AuthorizationForm;
