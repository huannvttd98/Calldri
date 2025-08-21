import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Đặt xe an toàn, di chuyển thông minh</h1>
        <p>Dịch vụ đặt xe uy tín, nhanh chóng và tiện lợi</p>
        <button className="book-now">Đặt xe ngay</button>
      </div>
      <div className="hero-image">
        {/* Placeholder for hero image */}
      </div>
    </section>
  );
};

export default Hero;
