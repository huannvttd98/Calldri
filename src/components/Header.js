import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="logo">
        RideBooking
      </div>
      <nav className="nav-menu">
        <ul>
          <li><a href="#home">Trang chủ</a></li>
          <li><a href="#services">Dịch vụ</a></li>
          <li><a href="#about">Về chúng tôi</a></li>
          <li><a href="#contact">Liên hệ</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
