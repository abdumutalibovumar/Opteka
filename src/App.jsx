import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header/Header';
import Home from './modules/Home/Home';
import Lekar from './modules/Home/Lekar/Lekar';
import Aksia from './modules/Aksii/Aksia';
import Adress from './modules/Adress/Adress';
import Login from './modules/Login/Login';

function AppWrapper() {
  const location = useLocation();

  const showHeader = location.pathname.toLowerCase() !== '/login';

  return (
    <>
      {showHeader && <Header />}
      <Routes>
        <Route data-aos="zoom-in-down" path="/" element={<Home />} />
        <Route data-aos="zoom-in-down" path="/lekar" element={<Lekar />} />
        <Route data-aos="zoom-in-down" path="/aksia" element={<Aksia />} />
        <Route data-aos="zoom-in-down" path="/adress" element={<Adress />} />
        <Route data-aos="zoom-in-down" path="/login" element={<Login />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}
