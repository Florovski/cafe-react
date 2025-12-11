import React from 'react';

function HeroSection() {
  return (
    <div className="wrapper">
      <div className="logo">
        <div className="logo1">Cafe</div>
        <div className="logo2">Lavka</div>
      </div>
      <div className="logo_fon">
        {/* Убедитесь, что изображение находится в public/images/logo.jpg */}
        <img src="/src/assets/image/logo/logo.jpg" alt="Круассан" />
      </div>
    </div>
  );
}

export default HeroSection;