import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-logo">Ethereal Weddings</div>
        <p className="footer-tagline">The Epitome of Luxury Weddings</p>
        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/services">Services</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Ethereal Weddings. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
