import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import AuthorizationForm from '../components/auth/Authorization';

export const Auth = (props) => (
  <React.Fragment>
      <Header />
      <AuthorizationForm />
      <Footer />
  </React.Fragment>
);
