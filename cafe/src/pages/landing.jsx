import React from 'react';
import '../assets/styles/index.css'; // Импортируем стили
import Header from '../components/Header';
import HeroSection from '../components/landing/HeroSection';
import Footer from '../components/Footer';

export const Landing = (props) => (
  <React.Fragment>
      <Header />
      <HeroSection />
      <Footer />
  </React.Fragment>
);
