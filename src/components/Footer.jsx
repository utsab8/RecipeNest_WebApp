import React from 'react';
import { Link } from 'react-router-dom';
import { ChefHat, Instagram, Facebook, Twitter, Youtube, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand">
            <div className="brand-logo">
              <ChefHat size={32} />
              <span>RecipeNest</span>
            </div>
            <p className="footer-desc">
              Connecting food lovers with world-class chefs. Discover, cook, and share the art of fine dining from the comfort of your home.
            </p>
            <div className="social-links">
              <a href="#" className="social-icon" aria-label="Instagram"><Instagram size={20} /></a>
              <a href="#" className="social-icon" aria-label="Facebook"><Facebook size={20} /></a>
              <a href="#" className="social-icon" aria-label="Twitter"><Twitter size={20} /></a>
              <a href="#" className="social-icon" aria-label="Youtube"><Youtube size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/chefs">Find Chefs</Link></li>
              <li><Link to="/recipes">Browse Recipes</Link></li>
              <li><Link to="/login">Chef Login</Link></li>
              <li><Link to="/register">Join as Chef</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="footer-links">
            <h3>Top Categories</h3>
            <ul>
              <li><Link to="/recipes?category=Main">Main Course</Link></li>
              <li><Link to="/recipes?category=Dessert">Desserts</Link></li>
              <li><Link to="/recipes?category=Italian">Italian Cuisine</Link></li>
              <li><Link to="/recipes?category=Vegan">Vegan & Healthy</Link></li>
              <li><Link to="/recipes?category=Breakfast">Breakfast Specials</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-contact">
            <h3>Contact Us</h3>
            <ul className="contact-list">
              <li>
                <MapPin size={18} className="contact-icon" />
                <span>123 Culinary Avenue,<br />Foodie City, FG 90210</span>
              </li>
              <li>
                <Phone size={18} className="contact-icon" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li>
                <Mail size={18} className="contact-icon" />
                <span>hello@recipenest.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <div className="bottom-content">
            <p>&copy; {new Date().getFullYear()} RecipeNest. All rights reserved.</p>
            <div className="legal-links">
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer-section {
          background: #1F1F1F;
          color: #E5E5E5;
          padding-top: var(--spacing-4xl);
          margin-top: auto;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.5fr;
          gap: var(--spacing-2xl);
          padding-bottom: var(--spacing-3xl);
        }

        .footer-brand {
          padding-right: var(--spacing-xl);
        }

        .brand-logo {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          font-family: var(--font-heading);
          font-size: 1.8rem;
          color: var(--color-white);
          margin-bottom: var(--spacing-md);
        }

        .footer-desc {
          font-size: 0.95rem;
          line-height: 1.6;
          color: #A3A3A3;
          margin-bottom: var(--spacing-xl);
        }

        .social-links {
          display: flex;
          gap: var(--spacing-md);
        }

        .social-icon {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 40px;
            height: 40px;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 50%;
            color: var(--color-white);
            transition: all var(--transition-fast);
        }

        .social-icon:hover {
            background: var(--color-primary);
            transform: translateY(-3px);
        }

        .footer-links h3,
        .footer-contact h3 {
          color: var(--color-white);
          font-family: var(--font-heading);
          font-size: 1.25rem;
          margin-bottom: var(--spacing-xl);
          position: relative;
        }

        .footer-links h3::after,
        .footer-contact h3::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -8px;
          width: 40px;
          height: 2px;
          background: var(--color-primary);
        }

        .footer-links ul {
          list-style: none;
          padding: 0;
        }

        .footer-links li {
          margin-bottom: var(--spacing-md);
        }

        .footer-links a {
          color: #A3A3A3;
          text-decoration: none;
          transition: all var(--transition-fast);
          display: inline-block;
        }

        .footer-links a:hover {
          color: var(--color-primary);
          padding-left: 5px;
        }

        .contact-list {
          list-style: none;
          padding: 0;
        }

        .contact-list li {
          display: flex;
          gap: var(--spacing-md);
          margin-bottom: var(--spacing-lg);
          color: #A3A3A3;
          line-height: 1.4;
        }

        .contact-icon {
          color: var(--color-primary);
          flex-shrink: 0;
          margin-top: 2px;
        }

        .footer-bottom {
          background: #171717;
          padding: var(--spacing-lg) 0;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
        }

        .bottom-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.875rem;
          color: #737373;
        }

        .legal-links {
          display: flex;
          gap: var(--spacing-lg);
        }

        .legal-links a {
          color: #737373;
          text-decoration: none;
          transition: color var(--transition-fast);
        }

        .legal-links a:hover {
          color: var(--color-white);
        }

        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 640px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }
          
          .bottom-content {
            flex-direction: column;
            gap: var(--spacing-md);
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
