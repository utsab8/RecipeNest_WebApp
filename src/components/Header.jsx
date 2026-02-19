import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChefHat, User, LogOut } from 'lucide-react';
import { useAuth } from '../context/authContext';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const location = useLocation();
    const { isAuthenticated, user, logout } = useAuth();

    const navLinks = [
        { path: '/', label: 'Home' },
        { path: '/chefs', label: 'Chefs' },
        { path: '/recipes', label: 'Recipes' },
    ];

    const isActive = (path) => location.pathname === path;

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const handleLogout = () => {
        logout();
        setIsMenuOpen(false);
    };

    return (
        <header className="header">
            <nav className="navbar">
                <div className="container">
                    <div className="nav-wrapper">
                        {/* Logo */}
                        <Link to="/" className="logo">
                            <ChefHat size={32} className="logo-icon" />
                            <span className="logo-text">RecipeNest</span>
                        </Link>

                        {/* Desktop Navigation */}
                        <div className="nav-links desktop-nav">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>

                        {/* Auth Buttons */}
                        <div className="nav-actions desktop-nav">
                            {isAuthenticated ? (
                                <div className="user-menu">
                                    <Link to="/dashboard" className="btn btn-outline btn-sm">
                                        <User size={18} />
                                        Dashboard
                                    </Link>
                                    <button onClick={handleLogout} className="btn btn-primary btn-sm">
                                        <LogOut size={18} />
                                        Logout
                                    </button>
                                </div>
                            ) : (
                                <Link to="/login" className="btn btn-primary btn-sm">
                                    Chef Login
                                </Link>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className="mobile-menu-btn"
                            onClick={toggleMenu}
                            aria-label="Toggle menu"
                        >
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>

                    {/* Mobile Navigation */}
                    <div className={`mobile-nav ${isMenuOpen ? 'open' : ''}`}>
                        <div className="mobile-nav-links">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`mobile-nav-link ${isActive(link.path) ? 'active' : ''}`}
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            ))}

                            {isAuthenticated ? (
                                <>
                                    <Link
                                        to="/dashboard"
                                        className="mobile-nav-link"
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        <User size={18} />
                                        Dashboard
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="mobile-nav-link logout-btn"
                                    >
                                        <LogOut size={18} />
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <Link
                                    to="/login"
                                    className="mobile-nav-link"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    Chef Login
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            <style jsx>{`
        .header {
          position: sticky;
          top: 0;
          z-index: var(--z-sticky);
          background: var(--color-white);
          box-shadow: var(--shadow-md);
        }

        .navbar {
          padding: var(--spacing-md) 0;
        }

        .nav-wrapper {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          font-family: var(--font-heading);
          font-size: var(--font-size-2xl);
          font-weight: 700;
          color: var(--color-primary);
          text-decoration: none;
          transition: transform var(--transition-fast);
        }

        .logo:hover {
          transform: scale(1.05);
        }

        .logo-icon {
          color: var(--color-accent);
        }

        .logo-text {
          background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: var(--spacing-xl);
        }

        .nav-link {
          font-weight: 500;
          color: var(--color-dark);
          text-decoration: none;
          padding: var(--spacing-sm) var(--spacing-md);
          border-radius: var(--radius-md);
          transition: all var(--transition-fast);
          position: relative;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 2px;
          background: var(--color-primary);
          transition: width var(--transition-fast);
        }

        .nav-link:hover::after,
        .nav-link.active::after {
          width: 80%;
        }

        .nav-link.active {
          color: var(--color-primary);
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
        }

        .user-menu {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
        }

        .btn-sm {
          padding: var(--spacing-sm) var(--spacing-lg);
          font-size: var(--font-size-sm);
        }

        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: var(--color-dark);
          cursor: pointer;
          padding: var(--spacing-sm);
          transition: color var(--transition-fast);
        }

        .mobile-menu-btn:hover {
          color: var(--color-primary);
        }

        .mobile-nav {
          display: none;
        }

        .desktop-nav {
          display: flex;
        }

        @media (max-width: 768px) {
          .desktop-nav {
            display: none;
          }

          .mobile-menu-btn {
            display: block;
          }

          .mobile-nav {
            display: block;
            max-height: 0;
            overflow: hidden;
            transition: max-height var(--transition-base);
          }

          .mobile-nav.open {
            max-height: 500px;
            margin-top: var(--spacing-md);
          }

          .mobile-nav-links {
            display: flex;
            flex-direction: column;
            gap: var(--spacing-sm);
            padding: var(--spacing-md);
            background: var(--color-light-gray);
            border-radius: var(--radius-lg);
          }

          .mobile-nav-link {
            display: flex;
            align-items: center;
            gap: var(--spacing-sm);
            padding: var(--spacing-md);
            color: var(--color-dark);
            text-decoration: none;
            border-radius: var(--radius-md);
            transition: all var(--transition-fast);
            font-weight: 500;
          }

          .mobile-nav-link:hover,
          .mobile-nav-link.active {
            background: var(--color-white);
            color: var(--color-primary);
          }

          .logout-btn {
            width: 100%;
            background: none;
            border: none;
            cursor: pointer;
            font-family: var(--font-body);
            font-size: var(--font-size-base);
            text-align: left;
          }
        }
      `}</style>
        </header>
    );
};

export default Header;
