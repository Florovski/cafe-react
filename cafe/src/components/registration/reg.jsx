// src/components/auth/RegistrationForm.jsx
import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link } from 'react-router-dom';
import TextInput from '../inputs/TextInput';
import '../../assets/styles/registration/Registration.css';

const schema = yup.object().shape({
  name: yup.string().required('Имя обязательно'),
  fname: yup.string().required('Фамилия обязательна'),
  login: yup.string().email('Неверный формат email').required('Email обязателен'),
  phone: yup.string().matches(/^\+?\d{10,15}$/, 'Неверный формат телефона').nullable(),
  password: yup.string().min(5, 'Минимум 5 символов').required('Пароль обязателен'),
  password2: yup.string()
    .oneOf([yup.ref('password'), null], 'Пароли должны совпадать')
    .required('Подтверждение пароля обязательно'),
});

const RegistrationForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    // Здесь отправляем данные на сервер или обрабатываем
    console.log('Данные формы:', data);
    alert('Регистрация прошла успешно!');
    reset();
  };

  return (
    <div className="content">
      <div className="name">Регистрация</div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <TextInput label="Имя" name="name" register={register} errors={errors} placeholder="Введите имя" required />
        <TextInput label="Фамилия" name="fname" register={register} errors={errors} placeholder="Введите фамилию" required />
        <TextInput label="E-mail" name="login" register={register} errors={errors} placeholder="Введите email" type="email" required />
        
        <div className="form-row">
          <label htmlFor="data_birth">Дата рождения</label>
          <input
            id="data_birth"
            type="date"
            {...register('data_birth')}
            className="rounded-input"
          />
          {errors.data_birth && <p className="error-message">{errors.data_birth.message}</p>}
        </div>

        <div className="form-row">
          <label htmlFor="phone">Номер телефона</label>
          <input
            id="phone"
            type="tel"
            {...register('phone')}
            placeholder="+7XXXXXXXXXX"
            className={`rounded-input ${errors.phone ? 'input-error' : ''}`}
          />
          {errors.phone && <p className="error-message">{errors.phone.message}</p>}
        </div>

        <TextInput label="Пароль" name="password" register={register} errors={errors} placeholder="Введите пароль" type="password" required />
        <TextInput label="Повторите пароль" name="password2" register={register} errors={errors} placeholder="Введите пароль" type="password" required />

        <div>
          <button type="submit" name="button">Зарегистрироваться</button>
          <hr width="10%" size="2" color="black" />
          <Link to="/Authorization">
            <button type="button" name="button">Войти</button>
          </Link>
        </div>
      </form>
    </div>
  );
};

export default RegistrationForm;
