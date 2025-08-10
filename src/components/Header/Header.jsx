import React from 'react';
import Headerimg from '../../assets/icon/header.svg';
import '../../assets/scss/components/_header.scss';
import Search from '../Search/Search';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();
  const links = [
    { path: '/lekar', label: 'Лекарство' },
    { path: '/aksia', label: 'Акции' },
    { path: '/adress', label: 'Адрес' },
  ];

  // Hozircha test uchun item soni statik (masalan: 2 ta dori savatchada)
  const cartItemCount = 2;

  return (
    <div className="header">
      <div className="container">
        <div className="header_wrapper">
          <img data-aos="zoom-in-down" src={Headerimg} alt="Logo" />

          <div className="header_search">
            <ul className="header_card">
              {links.map(link => (
                <li key={link.path}>
                  {location.pathname === link.path ? (
                    <Link data-aos="zoom-in-down" className="header_li" to="/">
                      Главный
                    </Link>
                  ) : (
                    <Link data-aos="zoom-in-down" className="header_li" to={link.path}>
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            <Search />

            {/* 🛒 Korzina tugmasi */}
            <button className="cart-btn" data-aos="zoom-in-down">
              🛒 Корзина ({cartItemCount})
            </button>
            <Link to="/login">
                        <button data-aos="zoom-in-down" className="btn_header">Войти</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
