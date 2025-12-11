import React from 'react';
import '../../assets/styles/account/Account.css';

const Account = () => {
  return (
    <div className="container">
      <h1>Личный кабинет</h1>
      <section className="profile-section">
        <div className="photo-area">
          <div className="photo-circle">Фото</div>
          <button>Загрузить фото</button>
          <button>Удалить</button>
        </div>
        <div className="form-area">
          <div>
            <label for="surname">Фамилия</label><br />
            <input type="text" id="surname" name="surname" />
          </div>
          <div>
            <label for="phone">Номер телефона</label><br />
            <input type="tel" id="phone" name="phone" />
          </div>
          <div>
            <label for="name">Имя</label><br />
            <input type="text" id="name" name="name" />
          </div>
          <div>
            <label for="email">E-mail</label><br />
            <input type="email" id="email" name="email" />
          </div>
          <div>
            <label for="patronymic">Отчество</label><br />
            <input type="text" id="patronymic" name="patronymic" />
          </div>
          <div>
            <label for="birthdate">Дата рождения</label><br />
            <input type="date" id="birthdate" name="birthdate" />
          </div>
        </div>
      </section>

      <section className="history-section">
        <h2>История заказов</h2>
        <p>Здесь будет информация об истории заказов.</p>
      </section>
    </div>
  );
};

export default Account;
