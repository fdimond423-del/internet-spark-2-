import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/" className="logo">
              <img src="/logo.png" alt="Internet Spark Logo" style={{ height: '40px', width: 'auto', objectFit: 'contain' }} />
            </Link>
            <p className="footer-desc">
              Excited to turn possibilities into success together! We are your dedicated real estate specialized marketing agency.
            </p>
          </div>
          
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#packages">Packages</a></li>
              <li><a href="#contact">Get Leads</a></li>
            </ul>
          </div>
          
          <div className="footer-contact">
            <h4>Contact Info</h4>
            <p>SF-12, A-Square Commercial, Shilaj, Ahmedabad</p>
            <p>+91 93137 02720</p>
            <p>contact@internet-spark.com</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Internet Spark LLP. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
