import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>🌿 Makkal Marunthakam</h3>
          <p>Your trusted source for traditional and herbal medicines</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/products">Products</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Categories</h4>
          <ul>
            <li><a href="/products?category=Herbal Powder">Herbal Powder</a></li>
            <li><a href="/products?category=Herbal Oil">Herbal Oil</a></li>
            <li><a href="/products?category=Ayurvedic Medicine">Ayurvedic Medicine</a></li>
            <li><a href="/products?category=Herbal Tea">Herbal Tea</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Us</h4>
          <p>📧 info@makkalmarunthakam.com</p>
          <p>📞 +91 1234567890</p>
          <p>📍 Tamil Nadu, India</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2025 Makkal Marunthakam Store. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
